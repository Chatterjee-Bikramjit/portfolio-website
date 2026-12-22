/**
 * Work history (newest first). Edit it in the admin panel (Pages CMS → "Work experience")
 * or directly in src/content/data/experience.json.
 */
import experienceJson from "./data/experience.json";
import { experienceSchema, parseContent } from "./schema";
import type { Experience } from "./types";

export const experience: Experience[] = parseContent(experienceSchema, experienceJson, "src/content/data/experience.json").items;
