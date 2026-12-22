/**
 * Site-wide settings. Edit them in the admin panel (Pages CMS → "Site settings")
 * or directly in src/content/data/settings.json. Leave a value empty to hide it on the site.
 */
import settingsJson from "./data/settings.json";
import { parseContent, settingsSchema } from "./schema";

const settings = parseContent(settingsSchema, settingsJson, "src/content/data/settings.json");

export const site = {
  ...settings,
  /** Set NEXT_PUBLIC_SITE_URL to your custom domain. On Vercel it falls back to the production URL automatically. */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  resume: { href: settings.resume.src, fileName: settings.resume.fileName || "Resume.pdf" },
};

export type SocialKey = keyof typeof site.social;

export const socialLabels: Record<SocialKey, string> = {
  linkedin: "LinkedIn",
  adobePortfolio: "Adobe Portfolio",
  behance: "Behance",
  dribbble: "Dribbble",
};
