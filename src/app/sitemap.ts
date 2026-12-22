import type { MetadataRoute } from "next";
import { categories, getAllProjects } from "@/content/portfolio";
import { site } from "@/content/site";
import { projectHref } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/portfolio`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...categories.map((c) => ({ url: `${site.url}/portfolio/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...getAllProjects()
      .filter((p) => !p.isPlaceholder)
      .map((p) => ({ url: `${site.url}${projectHref(p)}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
