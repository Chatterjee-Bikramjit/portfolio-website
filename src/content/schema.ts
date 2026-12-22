/**
 * Validation for the JSON content edited through the admin panel (Pages CMS) or by hand.
 * Empty values written by the CMS (null, "") are normalised, and anything invalid fails the build
 * with a readable message instead of producing a broken page.
 */
import { z } from "zod";
import { ICON_NAMES, type CaseStudy, type ImageMedia, type Media, type Project } from "./types";

const str = z.string().nullish().transform((v) => (v ?? "").trim());
const optStr = z.string().nullish().transform((v) => (v?.trim() ? v.trim() : undefined));
const strList = z
  .array(z.string().nullish())
  .nullish()
  .transform((v) => (v ?? []).map((s) => (s ?? "").trim()).filter(Boolean));
const list = <T extends z.ZodType>(item: T) =>
  z
    .array(item)
    .nullish()
    .transform((v) => (v ?? []) as z.output<T>[]);
const bool = z.boolean().nullish().transform(Boolean);
const icon = z.enum(ICON_NAMES);

/** { src, alt } → ImageMedia, or undefined when no file is chosen. */
const imageRef = z
  .object({ src: str, alt: str, caption: optStr })
  .nullish()
  .transform((v): ImageMedia | undefined => (v?.src ? { type: "image", src: v.src, alt: v.alt, caption: v.caption } : undefined));

const required = (label: string) => z.string({ error: `${label} is required` }).trim().min(1, { error: `${label} is required` });

/* ---------- Site settings ---------- */

export const settingsSchema = z.object({
  name: required("Name"),
  initials: required("Initials"),
  designation: str,
  shortTitle: str,
  location: str,
  availability: str,
  photo: z.object({ src: required("Profile photo"), alt: str }),
  resume: z.object({ src: str, fileName: str }),
  ogImage: z.object({ src: str, alt: str }),
  contact: z.object({
    email: required("Email"),
    phone: str,
    schedulingUrl: str,
    // Accept either the ID ("xqpbgapn") or the full endpoint URL ("https://formspree.io/f/xqpbgapn").
    formspreeId: str.transform((v) => v.replace(/^.*\/f\//, "").replace(/[/?#].*$/, "")),
  }),
  social: z.object({ linkedin: str, adobePortfolio: str, behance: str, dribbble: str }),
  seo: z.object({ title: required("SEO title"), description: str, keywords: strList }),
  showSamplePlaceholders: bool,
  samplesPerCategory: z
    .union([z.number(), z.string()])
    .nullish()
    .transform((v) => {
      const n = Math.round(Number(v));
      return v === "" || v == null || !Number.isFinite(n) ? 6 : Math.min(12, Math.max(1, n));
    }),
});

/* ---------- Home page / profile ---------- */

const labelValue = z.object({ label: str, value: str });

export const profileSchema = z.object({
  hero: z.object({
    greeting: str,
    headline: strList,
    intro: str,
    ctas: z.object({ work: str, resume: str, connect: str }),
    badges: list(labelValue),
  }),
  quickFacts: list(labelValue),
  about: z.object({ title: str, paragraphs: strList }),
  expertise: list(z.object({ title: str, description: str, icon })),
  process: list(z.object({ step: str, title: str, description: str, icon })),
  highlights: list(z.object({ value: str, label: str, context: str })),
  tools: list(z.object({ group: str, items: strList })),
  sidebarSkills: strList,
  certifications: strList,
  education: strList,
  sections: z.object({
    experience: z.object({ eyebrow: str, title: str, description: str }),
    portfolio: z.object({ eyebrow: str, title: str, description: str }),
    contact: z.object({ eyebrow: str, title: str, description: str, panelTitle: str, panelText: str, formTitle: str, formText: str }),
  }),
});

/* ---------- Experience ---------- */

export const experienceSchema = z.object({
  items: list(
    z.object({
      slug: required("Experience slug"),
      company: required("Company"),
      role: required("Role"),
      start: str,
      end: str,
      location: optStr,
      logo: optStr,
      summary: str,
      tags: strList,
      overview: str,
      responsibilities: strList,
      initiatives: strList,
      capabilities: strList,
      achievements: strList,
      metrics: list(labelValue.transform(({ label, value }) => ({ label, value }))),
      relatedCategories: strList,
    }),
  ),
});

/* ---------- Portfolio categories ---------- */

export const categoriesSchema = z.object({
  items: list(
    z.object({
      slug: required("Category slug").regex(/^[a-z0-9-]+$/, { error: "Category slug may only contain lowercase letters, numbers and dashes" }),
      title: required("Category title"),
      description: str,
      icon,
      cover: imageRef,
    }),
  ),
});

/* ---------- Projects (one JSON file each in src/content/projects) ---------- */

const section = z
  .object({ text: optStr, bullets: strList, images: list(imageRef) })
  .nullish()
  .transform((s) => (s ? { text: s.text, bullets: s.bullets, media: s.images.filter(Boolean) as ImageMedia[] } : undefined));

const CASE_STUDY_KEYS = ["problem", "research", "personas", "journey", "wireframes", "designSystem", "hiFi", "prototype", "solution", "results"] as const;

export const projectFileSchema = z
  .object({
    slug: optStr,
    title: required("Project title"),
    category: required("Project category"),
    type: str,
    year: optStr,
    featured: bool,
    featuredOrder: z
      .union([z.number(), z.string()])
      .nullish()
      .transform((v) => (v === "" || v == null || Number.isNaN(Number(v)) ? undefined : Number(v))),
    isPlaceholder: bool,
    summary: str,
    thumbnail: imageRef,
    tools: strList,
    overview: optStr,
    brief: optStr,
    approach: optStr,
    role: strList,
    deliverables: strList,
    outcomes: strList,
    caseStudy: z.object(Object.fromEntries(CASE_STUDY_KEYS.map((k) => [k, section]))).partial().nullish(),
    gallery: list(imageRef),
    videos: list(z.object({ src: str, title: str, poster: optStr, captionsFile: optStr, transcript: optStr, caption: optStr })),
    embeds: list(z.object({ url: str, title: str, transcript: optStr, caption: optStr })),
    pdfs: list(z.object({ src: str, title: str, caption: optStr })),
    links: list(z.object({ label: str, href: str })),
  })
  .transform((p) => {
    const gallery: Media[] = [
      ...(p.gallery.filter(Boolean) as ImageMedia[]),
      ...p.videos
        .filter((v) => v.src)
        .map((v): Media => ({
          type: "video",
          src: v.src,
          title: v.title || "Video",
          poster: v.poster,
          transcript: v.transcript,
          caption: v.caption,
          captions: v.captionsFile ? [{ src: v.captionsFile, srclang: "en", label: "English", default: true }] : undefined,
        })),
      ...p.embeds.filter((e) => e.url).map((e): Media => ({ type: "embed", url: e.url, title: e.title || "Embedded media", transcript: e.transcript, caption: e.caption })),
      ...p.pdfs.filter((d) => d.src).map((d): Media => ({ type: "pdf", src: d.src, title: d.title || "PDF document", caption: d.caption })),
    ];
    const caseStudy = Object.fromEntries(Object.entries(p.caseStudy ?? {}).filter(([, s]) => s)) as CaseStudy;
    return {
      slug: p.slug,
      project: {
        slug: p.slug ?? "",
        title: p.title,
        category: p.category,
        type: p.type || "Project",
        year: p.year,
        tools: p.tools,
        summary: p.summary,
        thumbnail: p.thumbnail,
        featured: p.featured,
        featuredOrder: p.featuredOrder,
        isPlaceholder: p.isPlaceholder,
        overview: p.overview,
        brief: p.brief,
        role: p.role,
        approach: p.approach,
        deliverables: p.deliverables,
        outcomes: p.outcomes,
        caseStudy,
        gallery,
        links: p.links.filter((l) => l.href),
      } satisfies Project,
    };
  });

/** Parse content and throw a readable error that names the file. */
export function parseContent<T extends z.ZodType>(schema: T, data: unknown, file: string): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) throw new Error(`Invalid content in ${file}:\n${z.prettifyError(result.error)}`);
  return result.data;
}
