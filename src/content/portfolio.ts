import type { PortfolioCategory, Project } from "./types";

/**
 * PORTFOLIO CONTENT
 * -----------------
 * 1. Categories: add, remove or reorder entries in `categories`. The slug becomes the URL: /portfolio/<slug>
 * 2. Projects: add entries to `projects`. Put media files in /public/portfolio/<category-slug>/ and reference them
 *    with paths like "/portfolio/ux-designs/my-app-01.webp". Every image needs `alt` text.
 * 3. Sample placeholders: while a category has no real projects, sample cards are shown (clearly badged).
 *    They disappear automatically as soon as you add a real project to that category.
 *    Set SHOW_SAMPLE_PLACEHOLDERS to false to hide all samples.
 *
 * Before publishing internal work (newsletters, decks, dashboards), use approved or sanitised versions with
 * confidential business information, employee data and proprietary content removed.
 */
export const SHOW_SAMPLE_PLACEHOLDERS = true;

export const categories: PortfolioCategory[] = [
  { slug: "newsletters-playbooks", title: "Newsletters / Playbooks", description: "Editorial newsletters and playbooks that turn strategy into clear, scannable stories.", icon: "BookOpen" },
  { slug: "email-templates", title: "Email Templates", description: "Responsive, on-brand email templates designed for readability and engagement.", icon: "Mails" },
  { slug: "executive-decks", title: "Executive Decks / Presentations", description: "Executive presentations and capability decks with a strong narrative and visual hierarchy.", icon: "Presentation" },
  { slug: "infographics-dashboards", title: "Infographics & Dashboards", description: "Data visualisation and dashboards that make complex information easy to act on.", icon: "ChartColumn" },
  { slug: "push-notifications", title: "Push Notifications", description: "Concise, visual notification creatives designed to drive action.", icon: "Bell" },
  { slug: "ux-designs", title: "UX Designs", description: "User-centred product design — from research and journeys to wireframes, prototypes and UI.", icon: "MonitorSmartphone" },
  { slug: "motion-graphics", title: "Motion Graphics", description: "Motion design that explains ideas, guides attention and brings brands to life.", icon: "Clapperboard" },
  { slug: "leaflet-designs", title: "Leaflet Designs", description: "Print leaflets and brochures with clear information hierarchy.", icon: "FileText" },
  { slug: "article-collaterals", title: "Article Collaterals", description: "Visual assets that accompany articles and internal communications.", icon: "Newspaper" },
  { slug: "application-banners", title: "Application Banners", description: "In-app and web banners designed for clarity and conversion.", icon: "PanelsTopLeft" },
  { slug: "advertisement-campaigns", title: "Advertisement Campaigns", description: "Integrated campaign creative across digital and print touchpoints.", icon: "Megaphone" },
  { slug: "thumbnails", title: "Thumbnails", description: "Thumbnails designed and tested to improve click-through.", icon: "FileImage" },
  { slug: "digital-artwork", title: "Digital Artwork", description: "Digital painting, illustration and 3D visualisation.", icon: "Palette" },
  { slug: "social-media-posts", title: "Social Media Posts", description: "Platform-native social content that grows engagement.", icon: "Share2" },
  { slug: "video-editing", title: "Video Editing", description: "Edited video content — from instructional videos to brand stories.", icon: "Film" },
];

const sampleImage = (n: number, label: string) => ({
  type: "image" as const,
  src: `/portfolio/_samples/sample-${n}.svg`,
  alt: `Sample placeholder image ${n} for ${label} — replace with an actual project visual`,
  width: 1600,
  height: 1000,
});

/** Your real projects go here. */
export const projects: Project[] = [
  // Example structure for a real project (uncomment and edit):
  // {
  //   slug: "benefits-app-redesign",
  //   title: "Benefits App Redesign",
  //   category: "ux-designs",
  //   type: "Mobile App",
  //   year: "2025",
  //   tools: ["Figma", "Miro"],
  //   summary: "One or two sentences about the problem and the outcome.",
  //   thumbnail: { type: "image", src: "/portfolio/ux-designs/benefits-cover.webp", alt: "Benefits app home screen on a phone" },
  //   featured: true,
  //   overview: "...",
  //   role: ["UX research", "Interaction design"],
  //   caseStudy: { problem: { text: "..." }, results: { bullets: ["..."] } },
  //   gallery: [{ type: "image", src: "/portfolio/ux-designs/benefits-01.webp", alt: "..." }],
  //   links: [{ label: "View prototype", href: "https://www.figma.com/proto/..." }],
  // },

  {
    slug: "sample-ux-case-study",
    title: "Sample UX Case Study",
    category: "ux-designs",
    type: "Case Study Template",
    tools: ["Figma", "Miro", "FigJam"],
    summary: "Sample placeholder showing the case-study layout. Replace with a real project from your portfolio.",
    thumbnail: sampleImage(1, "UX Designs"),
    featured: true,
    isPlaceholder: true,
    overview: "Sample placeholder. Summarise the product, the users and the context of the project in two or three sentences.",
    brief: "Sample placeholder. Describe the business objective or creative brief.",
    role: ["Sample placeholder — e.g. UX research", "Interaction design", "Prototyping"],
    approach: "Sample placeholder. Explain how you approached the problem and why.",
    deliverables: ["Sample placeholder — journey map", "Wireframes", "High-fidelity UI", "Prototype"],
    outcomes: ["Sample placeholder — add a verified outcome, e.g. task completion or adoption change."],
    caseStudy: {
      problem: { text: "Sample placeholder. What problem were users facing, and why did it matter to the business?" },
      research: { text: "Sample placeholder. Methods used and the key insights they revealed.", bullets: ["Insight 1", "Insight 2"] },
      personas: { text: "Sample placeholder. Who are the primary users?" },
      journey: { text: "Sample placeholder. Key moments, pain points and opportunities.", media: [sampleImage(2, "User journey")] },
      wireframes: { media: [sampleImage(3, "Wireframes")] },
      designSystem: { text: "Sample placeholder. Components, tokens and accessibility decisions." },
      hiFi: { media: [sampleImage(4, "High-fidelity UI")] },
      prototype: { text: "Sample placeholder. Link an interactive prototype below." },
      solution: { text: "Sample placeholder. Describe the final solution." },
      results: { text: "Sample placeholder. Measured results and what you learned." },
    },
    gallery: [sampleImage(1, "UX Designs"), sampleImage(2, "UX Designs"), sampleImage(3, "UX Designs"), sampleImage(4, "UX Designs")],
  },
];

/** Generates two clearly labelled sample cards for any category without real projects. */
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
    overview: "This is a sample placeholder. Add your project details in src/content/portfolio.ts.",
    gallery: [sampleImage(((n + category.slug.length) % 4) + 1, category.title), sampleImage(((n + category.slug.length + 1) % 4) + 1, category.title)],
  }));
}

export function getAllProjects(): Project[] {
  if (!SHOW_SAMPLE_PLACEHOLDERS) return projects.filter((p) => !p.isPlaceholder);
  const real = projects.filter((p) => !p.isPlaceholder);
  const samples = categories.flatMap((c) => {
    if (real.some((p) => p.category === c.slug)) return [];
    const explicit = projects.filter((p) => p.isPlaceholder && p.category === c.slug);
    return explicit.length ? explicit : samplesFor(c);
  });
  return [...real, ...samples];
}
