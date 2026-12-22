/**
 * Content types used by the components. Editable content lives in JSON under src/content/data and
 * src/content/projects (managed by the Pages CMS admin panel) and is validated into these shapes by
 * src/content/schema.ts. Icons are referenced by name (see src/components/icons.tsx → iconRegistry).
 */

/** Keep in sync with the icon options in .pages.yml. */
export const ICON_NAMES = [
  "BookOpen", "Mails", "Presentation", "ChartColumn", "Bell", "MonitorSmartphone",
  "Clapperboard", "FileText", "Newspaper", "PanelsTopLeft", "Megaphone", "FileImage",
  "Palette", "Share2", "Film", "PenTool", "BrainCircuit", "Layers", "Compass",
  "Lightbulb", "Users", "TrendingUp", "Target", "Workflow", "Sparkles", "Eye",
  "Gauge", "Rocket", "Award", "GraduationCap", "Building2", "MousePointerClick",
] as const;

export type IconName = (typeof ICON_NAMES)[number];

/* ---------- Media ---------- */

export type ImageMedia = {
  type: "image";
  /** Path under /public (e.g. "/portfolio/ux-designs/app-01.webp") or an allowed remote URL. JPG, PNG, WebP, SVG and GIF supported. */
  src: string;
  /** Describe what the image shows. Use "" only for purely decorative images. */
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
};

export type VideoMedia = {
  type: "video";
  /** Self-hosted video file under /public (MP4/WebM). */
  src: string;
  /** Accessible title for the video. */
  title: string;
  poster?: string;
  captions?: { src: string; srclang: string; label: string; default?: boolean }[];
  transcript?: string;
  caption?: string;
};

export type EmbedMedia = {
  type: "embed";
  /** Embeddable URL, e.g. https://www.youtube-nocookie.com/embed/<id>, https://player.vimeo.com/video/<id>, or a Figma embed URL. */
  url: string;
  title: string;
  transcript?: string;
  caption?: string;
};

export type PdfMedia = {
  type: "pdf";
  src: string;
  title: string;
  caption?: string;
};

export type Media = ImageMedia | VideoMedia | EmbedMedia | PdfMedia;

/* ---------- Portfolio ---------- */

export type PortfolioCategory = {
  slug: string;
  title: string;
  description: string;
  icon: IconName;
  /** Optional cover image for the category card. Falls back to generated artwork. */
  cover?: ImageMedia;
};

export type CaseStudySection = {
  text?: string;
  bullets?: string[];
  media?: Media[];
};

export type CaseStudy = Partial<
  Record<
    | "problem" | "research" | "personas" | "journey" | "wireframes"
    | "designSystem" | "hiFi" | "prototype" | "solution" | "results",
    CaseStudySection
  >
>;

export type Project = {
  slug: string;
  title: string;
  /** Must match a PortfolioCategory slug. */
  category: string;
  /** e.g. "Mobile App", "Executive Deck", "Campaign" */
  type: string;
  year?: string;
  tools: string[];
  /** One or two sentences shown on cards. */
  summary: string;
  thumbnail?: ImageMedia;
  featured?: boolean;
  /** Position among featured projects on the home page (1 = first). Real projects always come before samples. */
  featuredOrder?: number;
  /** Marks sample content. Placeholder projects show a badge and are excluded from the sitemap. */
  isPlaceholder?: boolean;
  overview?: string;
  brief?: string;
  role?: string[];
  approach?: string;
  deliverables?: string[];
  outcomes?: string[];
  caseStudy?: CaseStudy;
  /** Final design showcase. Shown in a grid with a full-screen lightbox. */
  gallery?: Media[];
  links?: { label: string; href: string }[];
};

/* ---------- Experience ---------- */

export type Experience = {
  slug: string;
  company: string;
  role: string;
  start: string;
  end: string;
  location?: string;
  /** Optional logo under /public. Falls back to a monogram. */
  logo?: string;
  summary: string;
  tags: string[];
  overview: string;
  responsibilities: string[];
  initiatives?: string[];
  capabilities: string[];
  achievements?: string[];
  /** Quantified outcomes, shown as stat chips. Only use real, verifiable numbers. */
  metrics?: { value: string; label: string }[];
  /** Portfolio category slugs related to this role. */
  relatedCategories?: string[];
};
