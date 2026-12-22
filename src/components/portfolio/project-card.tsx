import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/content/types";
import { categories } from "@/content/portfolio";
import { projectHref } from "@/lib/portfolio";
import { PlaceholderArt } from "./placeholder-art";
import { SmartImage } from "./smart-image";

export function PlaceholderBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-current px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase">
      Sample placeholder
    </span>
  );
}

export function ProjectCard({ project, headingLevel: H = "h2" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const category = categories.find((c) => c.slug === project.category);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card transition-[transform,box-shadow] duration-300 ease-out-soft focus-within:-translate-y-1.5 focus-within:shadow-lift hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        {project.thumbnail ? (
          <SmartImage
            image={project.thumbnail}
            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="transition-transform duration-500 ease-out-soft group-hover:scale-105"
          />
        ) : (
          category && <PlaceholderArt icon={category.icon} />
        )}
        {project.isPlaceholder && (
          <span className="absolute top-3 left-3 rounded-full bg-[#222831]/85 text-white">
            <PlaceholderBadge />
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold tracking-wider text-accent-ink uppercase">
          {project.type}
          {project.year ? ` · ${project.year}` : ""}
        </p>
        <H className="mt-2 text-lg font-semibold">
          <Link href={projectHref(project)} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {project.title}
          </Link>
        </H>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{project.summary}</p>
        {project.tools.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools">
            {project.tools.slice(0, 4).map((t) => (
              <li key={t} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs text-heading">
                {t}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-accent-ink" aria-hidden="true">
          View project <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </article>
  );
}
