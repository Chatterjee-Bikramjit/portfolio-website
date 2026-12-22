/** Client-safe route helpers. */
export const projectHref = (p: { category: string; slug: string }) => `/portfolio/${p.category}/${p.slug}`;
