# Project notes for coding agents

- Stack: Next.js 16.5 (App Router, Turbopack), React 19, TypeScript 6, Tailwind CSS 4, Motion, Radix Dialog, Embla, React Hook Form + Zod 4.
- Node is installed user-locally at `~/.local/node/bin` on this machine (prepend it to PATH).
- Commands: `npm run dev`, `npm run lint`, `npm run typecheck` (runs `next typegen` first), `npm run export:pages`, `npm run preview:pages`. Run lint + typecheck + export before declaring work done.
- Content lives in JSON edited by the Pages CMS admin panel: `src/content/data/*.json` and `src/content/projects/*.json` (one file per project), uploads in `public/uploads/`. `.pages.yml` defines the admin forms; `src/content/schema.ts` validates/normalises the JSON at build time. When adding a content field, update all three (JSON, schema, `.pages.yml`) — the CMS may drop keys that aren't in `.pages.yml`.
- `src/content/portfolio.ts` and `src/lib/portfolio.ts` read files with `node:fs` → server-only. Client components must use `@/content/categories` and `@/lib/routes`.
- Never invent employers, metrics or projects — content must come from the resume or the owner.
- Publishing: `.github/workflows/deploy-pages.yml` builds the static export (`docs/`, not committed) and deploys to GitHub Pages on every push to main. Pages source must be "GitHub Actions".
- Static-export rules: no Route Handlers with POST/Request, no `headers()`, no image optimisation. Prefix every `/public` path used in `src`/`href` with `withBase()` from `src/lib/utils.ts`. Use absolute URLs (`src/lib/seo.ts`) for OG images. Contact form posts directly to Formspree (`site.contact.formspreeId`).
- Lint uses the React Compiler rules (`react-hooks/refs`, `react-hooks/purity`, `set-state-in-effect`): no ref reads or impure calls during render; prefer `useSyncExternalStore` over setState-in-effect.
- Colour tokens are in `src/app/globals.css`; use `text-accent-ink` (not `text-accent`) for accent-coloured text to keep WCAG AA contrast.
