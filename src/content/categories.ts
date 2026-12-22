/**
 * Portfolio categories. Edit them in the admin panel (Pages CMS → "Portfolio categories")
 * or directly in src/content/data/categories.json. The slug becomes the URL: /portfolio/<slug>/
 * Safe to import from client components.
 */
import categoriesJson from "./data/categories.json";
import { categoriesSchema, parseContent } from "./schema";
import type { PortfolioCategory } from "./types";

export const categories: PortfolioCategory[] = parseContent(categoriesSchema, categoriesJson, "src/content/data/categories.json").items;
