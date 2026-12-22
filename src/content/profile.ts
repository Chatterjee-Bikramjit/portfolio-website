/**
 * Home page content. Edit it in the admin panel (Pages CMS → "Home page & profile")
 * or directly in src/content/data/profile.json. Only use statements and numbers you can verify.
 */
import profileJson from "./data/profile.json";
import { parseContent, profileSchema } from "./schema";

const profile = parseContent(profileSchema, profileJson, "src/content/data/profile.json");

export const { hero, quickFacts, about, expertise, process, highlights, tools, sidebarSkills, certifications, education, sections } = profile;
