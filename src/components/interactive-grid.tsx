"use client";

import { useEffect, useRef } from "react";

/**
 * Animated "design canvas" background: a fine dot grid that reacts to the cursor (dots glow teal and lift),
 * sends a ripple on click/tap, and has a slow ambient glow drifting across it.
 * - Decorative only (aria-hidden, pointer-events: none); content stays fully readable.
 * - Static grid for prefers-reduced-motion; pauses when the tab is hidden; ~30 fps when idle.
 * - Colours follow the light/dark theme tokens.
 */

const SPACING = 28; // px between dots
const CURSOR_RADIUS = 150;
const AMBIENT_RADIUS = 240;
const RIPPLE_SPEED = 0.55; // px per ms
const RIPPLE_WIDTH = 34;
const RIPPLE_LIFE = 1600; // ms

type Rgb = [number, number, number];

function parseColor(value: string): Rgb {
  const v = value.trim();
  if (v.startsWith("#")) {
    const hex = v.length === 4 ? v.replace(/^#(.)(.)(.)$/, "#$1$1$2$2$3$3") : v;
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
  }
  const m = v.match(/\d+(\.\d+)?/g);
  return m ? (m.slice(0, 3).map(Number) as Rgb) : [57, 62, 70];
}

export function InteractiveGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: Float32Array = new Float32Array(0); // x, y pairs
    let fg: Rgb = [57, 62, 70];
    let accent: Rgb = [0, 173, 181];
    let isDark = false;

    const pointer = { x: -9999, y: -9999, sx: -9999, sy: -9999, active: false, lastMove: 0 };
    const ripples: { x: number; y: number; t: number }[] = [];
    let raf = 0;
    let lastFrame = 0;
    const start = performance.now();

    const readTheme = () => {
      const styles = getComputedStyle(document.documentElement);
      fg = parseColor(styles.getPropertyValue("--fg") || "#393e46");
      accent = parseColor(styles.getPropertyValue("--accent") || "#00adb5");
      isDark = document.documentElement.classList.contains("dark");
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const spacing = width < 640 ? SPACING + 4 : SPACING;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offX = (width - (cols - 1) * spacing) / 2;
      const offY = (height - (rows - 1) * spacing) / 2;
      dots = new Float32Array(cols * rows * 2);
      let i = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots[i++] = offX + c * spacing;
          dots[i++] = offY + r * spacing;
        }
      }
    };

    const draw = (now: number, animated: boolean) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const baseAlpha = isDark ? 0.32 : 0.3;
      const t = (now - start) / 1000;

      // Ambient glow wandering on a slow Lissajous path.
      const ax = width * (0.5 + 0.38 * Math.sin(t * 0.11));
      const ay = height * (0.5 + 0.34 * Math.sin(t * 0.07 + 1.3));

      // Smooth the cursor position for a soft, trailing feel.
      pointer.sx += (pointer.x - pointer.sx) * 0.18;
      pointer.sy += (pointer.y - pointer.sy) * 0.18;

      // Soft spotlight under the cursor.
      if (animated && pointer.active) {
        const g = ctx.createRadialGradient(pointer.sx, pointer.sy, 0, pointer.sx, pointer.sy, CURSOR_RADIUS * 1.6);
        g.addColorStop(0, `rgba(${accent[0]},${accent[1]},${accent[2]},${isDark ? 0.1 : 0.08})`);
        g.addColorStop(1, `rgba(${accent[0]},${accent[1]},${accent[2]},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(pointer.sx - CURSOR_RADIUS * 1.6, pointer.sy - CURSOR_RADIUS * 1.6, CURSOR_RADIUS * 3.2, CURSOR_RADIUS * 3.2);
      }

      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t > RIPPLE_LIFE) ripples.splice(i, 1);

      // Base dots are batched into one path; highlighted dots are drawn individually.
      ctx.beginPath();
      ctx.fillStyle = `rgba(${fg[0]},${fg[1]},${fg[2]},${baseAlpha})`;
      const highlighted: number[] = [];
      for (let i = 0; i < dots.length; i += 2) {
        const x = dots[i];
        const y = dots[i + 1];
        let intensity = 0;
        let ox = 0;
        let oy = 0;

        if (animated) {
          // Cursor: glow + gentle push away ("lift").
          if (pointer.active) {
            const dx = x - pointer.sx;
            const dy = y - pointer.sy;
            const d = Math.hypot(dx, dy);
            if (d < CURSOR_RADIUS) {
              const k = (1 - d / CURSOR_RADIUS) ** 2;
              intensity += k;
              if (d > 0.01) {
                ox += (dx / d) * k * 6;
                oy += (dy / d) * k * 6;
              }
            }
          }
          // Ambient glow.
          const ad = Math.hypot(x - ax, y - ay);
          if (ad < AMBIENT_RADIUS) intensity += (1 - ad / AMBIENT_RADIUS) ** 2 * 0.45;
          // Ripples.
          for (const r of ripples) {
            const age = now - r.t;
            const radius = age * RIPPLE_SPEED;
            const dx = x - r.x;
            const dy = y - r.y;
            const d = Math.hypot(dx, dy);
            const band = Math.exp(-((d - radius) ** 2) / (2 * RIPPLE_WIDTH * RIPPLE_WIDTH)) * (1 - age / RIPPLE_LIFE);
            if (band > 0.02) {
              intensity += band * 0.65;
              if (d > 0.01) {
                ox += (dx / d) * band * 5;
                oy += (dy / d) * band * 5;
              }
            }
          }
        }

        if (intensity < 0.03) {
          ctx.moveTo(x + 1.1, y);
          ctx.arc(x, y, 1.1, 0, Math.PI * 2);
        } else {
          highlighted.push(x + ox, y + oy, Math.min(intensity, 1));
        }
      }
      ctx.fill();

      for (let i = 0; i < highlighted.length; i += 3) {
        const k = highlighted[i + 2];
        ctx.beginPath();
        ctx.fillStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},${0.25 + 0.7 * k})`;
        ctx.arc(highlighted[i], highlighted[i + 1], 1.1 + 2.1 * k, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const busy = (pointer.active && now - pointer.lastMove < 1500) || ripples.length > 0;
      // 60 fps while interacting, ~30 fps for the ambient drift.
      if (!busy && now - lastFrame < 33) return;
      lastFrame = now;
      draw(now, true);
    };

    const startAnimation = () => {
      cancelAnimationFrame(raf);
      if (reduceMotion.matches || document.hidden) draw(performance.now(), false);
      else raf = requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!pointer.active) {
        pointer.sx = e.clientX;
        pointer.sy = e.clientY;
      }
      pointer.active = true;
      pointer.lastMove = performance.now();
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (ripples.length > 4) ripples.shift();
      ripples.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    };
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        startAnimation();
      }, 120);
    };

    readTheme();
    resize();
    startAnimation();

    const themeObserver = new MutationObserver(() => {
      readTheme();
      if (reduceMotion.matches) draw(performance.now(), false);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", startAnimation);
    reduceMotion.addEventListener("change", startAnimation);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", startAnimation);
      reduceMotion.removeEventListener("change", startAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 print:hidden" />;
}
