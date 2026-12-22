import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CategoryWithCount } from "@/lib/portfolio";
import { cn } from "@/lib/utils";
import { PlaceholderArt } from "./placeholder-art";
import { SmartImage } from "./smart-image";

export function CategoryCard({
  category,
  index,
  active = false,
  headingLevel: H = "h3",
}: {
  category: CategoryWithCount;
  index: number;
  active?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const countLabel = category.count > 0 ? `${category.count} project${category.count === 1 ? "" : "s"}` : "Samples · coming soon";
  return (
    <Link
      href={`/portfolio/${category.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-surface shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-out-soft [perspective:800px] hover:-translate-y-2 hover:shadow-lift focus-visible:-translate-y-2 focus-visible:shadow-lift",
        active ? "border-accent" : "border-line",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {category.cover ? (
          <SmartImage image={category.cover} sizes="(min-width: 1024px) 25vw, 80vw" className="transition-transform duration-500 ease-out-soft group-hover:scale-110" />
        ) : (
          <PlaceholderArt icon={category.icon} seed={index} />
        )}
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#222831]/90 via-[#222831]/30 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="translate-y-3 font-display text-lg font-semibold text-white transition-transform duration-300 ease-out-soft group-hover:translate-y-0 group-focus-visible:translate-y-0">
            {category.title}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <H className="text-base font-semibold">{category.title}</H>
        </div>
        <p className="mt-1 text-xs font-medium text-accent-ink">{countLabel}</p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{category.description}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-heading transition-colors group-hover:text-accent-ink">
          Explore Projects
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
