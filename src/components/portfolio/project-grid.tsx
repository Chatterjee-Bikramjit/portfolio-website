"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

/** Responsive project grid with filtering by project type and tool. */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const facets = Array.from(new Set(projects.flatMap((p) => [p.type, ...p.tools]))).filter(Boolean);
  const [filter, setFilter] = useState<string>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.type === filter || p.tools.includes(filter));

  return (
    <div>
      {facets.length > 1 && (
        <div className="mb-8">
          <p id="filter-label" className="mb-3 text-sm font-semibold text-heading">
            Filter projects
          </p>
          <div role="group" aria-labelledby="filter-label" className="flex flex-wrap gap-2">
            {["All", ...facets].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={cn(
                  "min-h-10 rounded-full border px-4 text-sm font-medium transition-colors",
                  filter === f ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-heading hover:border-accent hover:text-accent-ink",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} project{visible.length === 1 ? "" : "s"}
      </p>
      <motion.ul layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
