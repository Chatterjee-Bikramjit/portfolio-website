import type { MetadataRoute } from "next";
import { categories, getAllProjects } from "@/content/portfolio";
import { site } from "@/content/site";
import { projectHref } from "@/lib/portfolio";

export const dynamic = "force-static";

// Static exports use folder URLs ending in "/" (e.g. /portfolio/ux-designs/).
const slash = process.env.STATIC_EXPORT === "true" ? "/" : "";
const url = (path: string) => `${site.url}${path}${slash}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: url(""), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: url("/portfolio"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...categories.map((c) => ({ url: url(`/portfolio/${c.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...getAllProjects()
      .filter((p) => !p.isPlaceholder)
      .map((p) => ({ url: url(projectHref(p)), lastModified: now, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
