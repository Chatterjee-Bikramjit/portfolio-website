"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useCallback, useSyncExternalStore, type KeyboardEvent } from "react";
import type { CategoryWithCount } from "@/lib/portfolio";
import { cn } from "@/lib/utils";
import { CategoryCard } from "./category-card";

export function CategoryCarousel({ categories }: { categories: CategoryWithCount[] }) {
  const reduced = useReducedMotion();
  const [viewportRef, embla] = useEmblaCarousel({
    align: "start",
    containScroll: "keepSnaps",
    skipSnaps: false,
    duration: reduced ? 10 : 28,
  });

  const subscribe = useCallback(
    (cb: () => void) => {
      if (!embla) return () => {};
      embla.on("select", cb).on("reInit", cb).on("settle", cb);
      return () => {
        embla.off("select", cb).off("reInit", cb).off("settle", cb);
      };
    },
    [embla],
  );
  const snapshot = useSyncExternalStore(
    subscribe,
    () => (embla ? `${embla.selectedScrollSnap()}|${+embla.canScrollPrev()}|${+embla.canScrollNext()}` : "0|0|1"),
    () => "0|0|1",
  );
  const [selected, canPrev, canNext] = snapshot.split("|").map(Number);

  const scrollTo = (i: number) => embla?.scrollTo(i);
  // Keyboard focus on an off-screen card makes the browser scroll the overflow-hidden viewport natively,
  // which fights Embla's transform. Undo that and let Embla bring the card into view.
  const onSlideFocus = (i: number) => {
    const root = embla?.rootNode();
    if (root) root.scrollLeft = 0;
    scrollTo(i);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      embla?.scrollNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      embla?.scrollPrev();
    }
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Portfolio categories" onKeyDown={onKeyDown}>
      {/* Category chips: quick jump + active-category highlight */}
      <div className="no-scrollbar -mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1">
        {categories.map((c, i) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => scrollTo(i)}
            aria-pressed={selected === i}
            className={cn(
              "min-h-10 shrink-0 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors duration-200",
              selected === i ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-heading hover:border-accent hover:text-accent-ink",
            )}
          >
            {c.title}
          </button>
        ))}
      </div>

      <div className="relative">
        <div ref={viewportRef} className="overflow-hidden px-1 py-4 -my-4">
          <ul className="flex touch-pan-y gap-5">
            {categories.map((c, i) => (
              <li
                key={c.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${categories.length}: ${c.title}`}
                className="min-w-0 shrink-0 grow-0 basis-[82%] xs:basis-[60%] md:basis-[42%] xl:basis-[30%] 2xl:basis-[23%]"
                onFocusCapture={() => onSlideFocus(i)}
              >
                <CategoryCard category={c} index={i} active={selected === i} />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-sm text-muted" aria-live="polite">
            <span className="font-semibold text-heading">{String(selected + 1).padStart(2, "0")}</span> / {String(categories.length).padStart(2, "0")}
            <span className="sr-only"> — {categories[selected]?.title}</span>
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              disabled={!canPrev}
              aria-label="Previous category"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-heading transition-all hover:border-accent hover:bg-accent hover:text-on-accent disabled:opacity-40 disabled:hover:border-line disabled:hover:bg-surface disabled:hover:text-heading"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              disabled={!canNext}
              aria-label="Next category"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-heading transition-all hover:border-accent hover:bg-accent hover:text-on-accent disabled:opacity-40 disabled:hover:border-line disabled:hover:bg-surface disabled:hover:text-heading"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
