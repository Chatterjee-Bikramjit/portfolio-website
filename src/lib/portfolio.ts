// Server-only: depends on build-time file reads in @/content/portfolio. Client code should use @/lib/routes.
import { categories, getAllProjects } from "@/content/portfolio";

/** Category plus project counts. Defined explicitly so client components can import the type only. */
export type CategoryWithCount = import("@/content/types").PortfolioCategory & { count: number; hasSamplesOnly: boolean };

export function getCategories(): CategoryWithCount[] {
  const all = getAllProjects();
  return categories.map((c) => {
    const items = all.filter((p) => p.category === c.slug);
    return { ...c, count: items.filter((p) => !p.isPlaceholder).length, hasSamplesOnly: items.every((p) => p.isPlaceholder) };
  });
}

export const getCategory = (slug: string) => getCategories().find((c) => c.slug === slug);

/** Projects in a category: real before samples, then by Featured position, then title. */
export const getProjectsByCategory = (slug: string) =>
  getAllProjects()
    .filter((p) => p.category === slug)
    .sort(
      (a, b) =>
        Number(Boolean(a.isPlaceholder)) - Number(Boolean(b.isPlaceholder)) ||
        (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER) ||
        a.title.localeCompare(b.title),
    );

export const getProject = (category: string, slug: string) =>
  getAllProjects().find((p) => p.category === category && p.slug === slug);

/**
 * Home page "Featured Case Studies": featured projects ordered by Featured position (real projects before
 * samples), then other real projects, then any remaining samples to fill the slots.
 */
export const getFeaturedProjects = (limit = 3) => {
  const all = getAllProjects();
  const position = (p: (typeof all)[number]) => p.featuredOrder ?? Number.MAX_SAFE_INTEGER;
  const featured = all
    .filter((p) => p.featured)
    .sort((a, b) => Number(Boolean(a.isPlaceholder)) - Number(Boolean(b.isPlaceholder)) || position(a) - position(b));
  const otherReal = all.filter((p) => !p.featured && !p.isPlaceholder);
  const otherSamples = all.filter((p) => !p.featured && p.isPlaceholder);
  return [...featured, ...otherReal, ...otherSamples].slice(0, limit);
};

export { projectHref } from "./routes";
