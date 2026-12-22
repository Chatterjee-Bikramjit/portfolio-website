"use client";

import { FileText, Maximize2, Play } from "lucide-react";
import { useRef, useState } from "react";
import type { Media } from "@/content/types";
import { cn } from "@/lib/utils";
import { Lightbox, mediaLabel } from "./lightbox";
import { SmartImage } from "./smart-image";

function Thumb({ media }: { media: Media }) {
  if (media.type === "image") return <SmartImage image={{ ...media, alt: "" }} sizes="(min-width: 1024px) 40vw, 100vw" className="transition-transform duration-500 ease-out-soft group-hover:scale-105" />;
  if (media.type === "video" && media.poster)
    return <SmartImage image={{ type: "image", src: media.poster, alt: "" }} sizes="(min-width: 1024px) 40vw, 100vw" className="transition-transform duration-500 group-hover:scale-105" />;
  const Icon = media.type === "pdf" ? FileText : Play;
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#222831] to-[#393E46] text-white">
      <Icon className="size-10" aria-hidden="true" />
    </div>
  );
}

/** Grid of media thumbnails that open in the full-screen lightbox. */
export function MediaGallery({ items, columns = 2, className }: { items: Media[]; columns?: 1 | 2 | 3; className?: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  if (!items.length) return null;

  return (
    <>
      <ul className={cn("grid gap-4", columns === 2 && "sm:grid-cols-2", columns === 3 && "sm:grid-cols-2 lg:grid-cols-3", className)}>
        {items.map((m, i) => {
          const kind = m.type === "image" ? "image" : m.type === "pdf" ? "PDF" : "video";
          return (
            <li key={`${m.type}-${i}`}>
              <figure>
                <button
                  type="button"
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setIndex(i);
                  }}
                  className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-card transition-shadow hover:shadow-lift"
                  aria-label={`Open ${kind} ${i + 1} of ${items.length}: ${mediaLabel(m)}`}
                >
                  <Thumb media={m} />
                  {m.type !== "image" && (
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#222831]/85 px-3 py-1 text-xs font-semibold text-white uppercase">{kind}</span>
                  )}
                  <span className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-[#222831]/80 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="size-4" aria-hidden="true" />
                  </span>
                </button>
                {"caption" in m && m.caption && <figcaption className="mt-2 text-sm text-muted">{m.caption}</figcaption>}
              </figure>
            </li>
          );
        })}
      </ul>
      <Lightbox items={items} index={index} onIndexChange={setIndex} returnFocusTo={() => opener.current} />
    </>
  );
}
