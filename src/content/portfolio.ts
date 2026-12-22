/**
 * PORTFOLIO PROJECTS (server-only — reads files at build time; don't import from client components)
 * ------------------------------------------------------------------------------------------------
 * Each project is one JSON file in src/content/projects/. Add, edit or delete them in the admin panel
 * (Pages CMS → "Portfolio projects") or by hand. Media uploaded through the panel goes to public/uploads/.
 *
 * Sample placeholders: while a category has no real projects, two clearly badged sample cards are shown.
 * They disappear automatically once a real project exists in that category. Turn them off entirely with
 * "Show sample placeholders" in Site settings.
 *
 * Before publishing internal work (newsletters, decks, dashboards), use approved or sanitised versions with
 * confidential business information, employee data and proprietary content removed.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { categories } from "./categories";
import { parseContent, projectFileSchema } from "./schema";
import { site } from "./site";
import type { PortfolioCategory, Project } from "./types";

export { categories };

const PROJECTS_DIR = join(process.cwd(), "src/content/projects");

function loadProjects(): Project[] {
  const files = readdirSync(PROJECTS_DIR).filter((f) => f.endsWith(".json"));
  const slugs = new Set<string>();
  return files.map((file) => {
    const rel = `src/content/projects/${file}`;
    let raw: unknown;
    try {
      raw = JSON.parse(readFileSync(join(PROJECTS_DIR, file), "utf8"));
    } catch (e) {
      throw new Error(`Invalid JSON in ${rel}: ${e instanceof Error ? e.message : e}`);
    }
    const { slug, project } = parseContent(projectFileSchema, raw, rel);
    const finalSlug = (slug || file.replace(/\.json$/, "")).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
    if (!categories.some((c) => c.slug === project.category)) {
      throw new Error(`${rel}: category "${project.category}" does not exist. Use one of: ${categories.map((c) => c.slug).join(", ")}`);
    }
    const key = `${project.category}/${finalSlug}`;
    if (slugs.has(key)) throw new Error(`${rel}: another project in "${project.category}" already uses the slug "${finalSlug}"`);
    slugs.add(key);
    return { ...project, slug: finalSlug };
  });
}

export const projects: Project[] = loadProjects();

const sampleImage = (n: number, label: string) => ({
  type: "image" as const,
  src: `/portfolio/_samples/sample-${n}.svg`,
  alt: `Sample placeholder image ${n} for ${label} — replace with an actual project visual`,
});

/** Generates two clearly labelled sample cards for a category without real projects. */
function samplesFor(category: PortfolioCategory): Project[] {
  return [1, 2].map((n) => ({
    slug: `sample-${n}`,
    title: `${category.title} — Sample ${n}`,
    category: category.slug,
    type: "Sample placeholder",
    tools: [],
    summary: "Sample placeholder — replace with an actual project.",
    thumbnail: sampleImage(((n + category.slug.length) % 4) + 1, category.title),
    isPlaceholder: true,
    overview: "This is a sample placeholder. Add a real project in the admin panel to replace it.",
    gallery: [sampleImage(((n + category.slug.length) % 4) + 1, category.title), sampleImage(((n + category.slug.length + 1) % 4) + 1, category.title)],
  }));
}

export function getAllProjects(): Project[] {
  const real = projects.filter((p) => !p.isPlaceholder);
  if (!site.showSamplePlaceholders) return real;
  const samples = categories.flatMap((c) => {
    if (real.some((p) => p.category === c.slug)) return [];
    const explicit = projects.filter((p) => p.isPlaceholder && p.category === c.slug);
    return explicit.length ? explicit : samplesFor(c);
  });
  return [...real, ...samples];
}
