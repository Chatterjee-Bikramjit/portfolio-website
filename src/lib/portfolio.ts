import { categories, getAllProjects } from "@/content/portfolio";

export function getCategories() {
  const all = getAllProjects();
  return categories.map((c) => {
    const items = all.filter((p) => p.category === c.slug);
    return { ...c, count: items.filter((p) => !p.isPlaceholder).length, hasSamplesOnly: items.every((p) => p.isPlaceholder) };
  });
}

export type CategoryWithCount = ReturnType<typeof getCategories>[number];

export const getCategory = (slug: string) => getCategories().find((c) => c.slug === slug);

export const getProjectsByCategory = (slug: string) => getAllProjects().filter((p) => p.category === slug);

export const getProject = (category: string, slug: string) =>
  getAllProjects().find((p) => p.category === category && p.slug === slug);

export const getFeaturedProjects = (limit = 3) => {
  const all = getAllProjects();
  const featured = all.filter((p) => p.featured && !p.isPlaceholder);
  const fill = all.filter((p) => !featured.includes(p) && (p.featured || !p.isPlaceholder));
  const placeholders = all.filter((p) => p.isPlaceholder && !fill.includes(p));
  return [...featured, ...fill, ...placeholders].slice(0, limit);
};

export const projectHref = (p: { category: string; slug: string }) => `/portfolio/${p.category}/${p.slug}`;
