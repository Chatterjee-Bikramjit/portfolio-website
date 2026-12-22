import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Sub-path the site is served from, e.g. "/portfolio-website" on GitHub Pages. Empty on a custom domain. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a /public file path (image, PDF, video) with the base path. External URLs are returned unchanged. */
export const withBase = (src: string) => (src.startsWith("/") && !src.startsWith("//") ? `${BASE_PATH}${src}` : src);

export const isUnoptimizedImage = (src: string) => /\.(svg|gif)(\?.*)?$/i.test(src);

export const currentYear = () => new Date().getFullYear();
