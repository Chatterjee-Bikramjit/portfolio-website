import { site } from "@/content/site";

/** Absolute URL so previews work on GitHub Pages sub-paths and custom domains alike. */
export const absoluteUrl = (path: string) => `${site.url}${path}`;

export const defaultOgImages = [{ url: absoluteUrl(site.ogImage.src), width: 1200, height: 630, alt: site.ogImage.alt }];
