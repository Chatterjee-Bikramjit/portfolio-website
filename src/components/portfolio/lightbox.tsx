"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, Minimize2, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Media } from "@/content/types";
import { cn, isUnoptimizedImage, withBase } from "@/lib/utils";

const ZOOM_LEVELS = [1, 1.5, 2, 3];

export const mediaLabel = (m: Media) => (m.type === "image" ? m.alt || "Image" : m.title);

function Slide({ media, zoom }: { media: Media; zoom: number }) {
  switch (media.type) {
    case "image":
      return (
        <div className={cn("h-full w-full", zoom > 1 ? "overflow-auto" : "overflow-hidden")}>
          <div className="relative transition-[width,height] duration-200" style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}>
            <Image src={withBase(media.src)} alt={media.alt} fill sizes="100vw" quality={90} unoptimized={isUnoptimizedImage(media.src)} className="object-contain" />
          </div>
        </div>
      );
    case "video":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3">
          <video controls playsInline preload="metadata" poster={media.poster && withBase(media.poster)} className="max-h-[75dvh] w-full max-w-5xl rounded-xl bg-black" aria-label={media.title}>
            <source src={withBase(media.src)} />
            {media.captions?.map((c) => (
              <track key={c.src} kind="captions" src={withBase(c.src)} srcLang={c.srclang} label={c.label} default={c.default} />
            ))}
            Your browser does not support embedded video.
          </video>
          {media.transcript && <Transcript text={media.transcript} />}
        </div>
      );
    case "embed":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3">
          <div className="aspect-video w-full max-w-5xl overflow-hidden rounded-xl bg-black">
            <iframe
              src={media.url}
              title={media.title}
              className="size-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          {media.transcript && <Transcript text={media.transcript} />}
        </div>
      );
    case "pdf":
      return (
        <div className="flex h-full w-full flex-col items-center gap-3">
          <iframe src={withBase(media.src)} title={media.title} className="h-full w-full max-w-5xl flex-1 rounded-xl bg-white" />
          <a href={withBase(media.src)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline">
            Open PDF in a new tab <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      );
  }
}

function Transcript({ text }: { text: string }) {
  return (
    <details className="w-full max-w-5xl rounded-xl bg-white/10 p-3 text-sm text-white">
      <summary className="cursor-pointer font-semibold">Transcript</summary>
      <p className="mt-2 whitespace-pre-line text-white/90">{text}</p>
    </details>
  );
}

/** Full-screen media viewer: keyboard (←/→, +/−, Esc), swipe, zoom, browser fullscreen, video & PDF support. */
export function Lightbox({
  items,
  index,
  onIndexChange,
  returnFocusTo,
}: {
  items: Media[];
  index: number | null;
  onIndexChange: (i: number | null) => void;
  /** Element to focus when the viewer closes (the thumbnail that opened it). */
  returnFocusTo?: () => HTMLElement | null | undefined;
}) {
  const [zoomIdx, setZoomIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const open = index !== null;
  const current = open ? items[index] : null;
  const zoom = ZOOM_LEVELS[zoomIdx];
  const canZoom = current?.type === "image";

  const go = (delta: number) => {
    if (index === null || items.length < 2) return;
    setZoomIdx(0);
    onIndexChange((index + delta + items.length) % items.length);
  };
  const zoomBy = (d: number) => setZoomIdx((z) => Math.min(ZOOM_LEVELS.length - 1, Math.max(0, z + d)));
  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else contentRef.current?.requestFullscreen?.();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (canZoom && (e.key === "+" || e.key === "=")) zoomBy(1);
    else if (canZoom && e.key === "-") zoomBy(-1);
  };
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null || zoom > 1) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  const ctrl =
    "inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors hover:bg-[#00ADB5] hover:text-[#222831] disabled:opacity-40 disabled:hover:bg-white/10 disabled:hover:text-white focus-visible:outline-[#3FD0D7]";

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(o) => {
        if (!o) {
          setZoomIdx(0);
          if (document.fullscreenElement) document.exitFullscreen();
          onIndexChange(null);
        }
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#151a20]/95 data-[state=closed]:animate-overlay-out data-[state=open]:animate-overlay-in" />
        <DialogPrimitive.Content
          ref={contentRef}
          onKeyDown={onKeyDown}
          onCloseAutoFocus={(e) => {
            const el = returnFocusTo?.();
            if (el) {
              e.preventDefault();
              el.focus();
            }
          }}
          aria-describedby={undefined}
          className="fixed inset-0 z-50 flex flex-col bg-[#151a20] text-white outline-none data-[state=open]:animate-overlay-in"
        >
          {current && index !== null && (
            <>
              <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
                <DialogPrimitive.Title className="min-w-0 truncate text-sm font-medium text-white/90">
                  <span className="mr-2 font-semibold text-[#3FD0D7]">
                    {index + 1} / {items.length}
                  </span>
                  {mediaLabel(current)}
                </DialogPrimitive.Title>
                <div className="flex shrink-0 items-center gap-2">
                  {canZoom && (
                    <>
                      <button type="button" className={ctrl} onClick={() => zoomBy(-1)} disabled={zoomIdx === 0} aria-label="Zoom out">
                        <ZoomOut className="size-5" aria-hidden="true" />
                      </button>
                      <span className="hidden w-12 text-center text-sm tabular-nums sm:inline" aria-live="polite">
                        {Math.round(zoom * 100)}%
                      </span>
                      <button type="button" className={ctrl} onClick={() => zoomBy(1)} disabled={zoomIdx === ZOOM_LEVELS.length - 1} aria-label="Zoom in">
                        <ZoomIn className="size-5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                  <button type="button" className={cn(ctrl, "hidden sm:inline-flex")} onClick={toggleFullscreen} aria-label={isFullscreen ? "Exit full screen" : "Enter full screen"}>
                    {isFullscreen ? <Minimize2 className="size-5" aria-hidden="true" /> : <Maximize2 className="size-5" aria-hidden="true" />}
                  </button>
                  <DialogPrimitive.Close className={ctrl} aria-label="Close viewer">
                    <X className="size-5" aria-hidden="true" />
                  </DialogPrimitive.Close>
                </div>
              </div>

              <div className="relative min-h-0 flex-1 px-2 pb-2 sm:px-20" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onDoubleClick={() => canZoom && setZoomIdx((z) => (z === 0 ? 2 : 0))}>
                <Slide media={current} zoom={zoom} />
                {items.length > 1 && (
                  <>
                    <button type="button" onClick={() => go(-1)} aria-label="Previous item" className={cn(ctrl, "absolute top-1/2 left-2 -translate-y-1/2 sm:left-5")}>
                      <ChevronLeft className="size-6" aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => go(1)} aria-label="Next item" className={cn(ctrl, "absolute top-1/2 right-2 -translate-y-1/2 sm:right-5")}>
                      <ChevronRight className="size-6" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {"caption" in current && current.caption && <p className="px-6 pb-4 text-center text-sm text-white/80">{current.caption}</p>}
              <p className="sr-only">Use left and right arrow keys to navigate, plus and minus to zoom, and Escape to close.</p>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
