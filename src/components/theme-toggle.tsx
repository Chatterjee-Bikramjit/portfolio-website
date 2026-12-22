"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore, type MouseEvent } from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { cn } from "@/lib/utils";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => false;

function applyTheme(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
}

export function ThemeToggle({ className, showLabel = false }: { className?: string; showLabel?: boolean }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Follow system changes until the visitor picks a theme manually.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) applyTheme(e.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = !isDark;
    localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduce && typeof document.startViewTransition === "function") {
      const x = event.clientX || window.innerWidth / 2;
      const y = event.clientY || window.innerHeight / 2;
      const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const transition = document.startViewTransition(() => applyTheme(next));
      transition.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      });
      return;
    }

    const root = document.documentElement;
    root.classList.add("theme-transition");
    applyTheme(next);
    window.setTimeout(() => root.classList.remove("theme-transition"), 400);
  };

  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "group inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full text-heading transition-colors hover:bg-accent-soft hover:text-accent-ink",
        className,
      )}
    >
      <span className="relative inline-flex size-5 items-center justify-center">
        <Sun className={cn("absolute size-5 transition-all duration-300", isDark ? "scale-0 -rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100")} aria-hidden="true" />
        <Moon className={cn("absolute size-5 transition-all duration-300", isDark ? "scale-100 rotate-0 opacity-100" : "scale-0 rotate-90 opacity-0")} aria-hidden="true" />
      </span>
      {showLabel && <span className="text-sm font-medium">{isDark ? "Light mode" : "Dark mode"}</span>}
    </button>
  );
}
