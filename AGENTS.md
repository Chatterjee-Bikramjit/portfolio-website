# Project notes for coding agents

- Stack: Next.js 16.5 (App Router, Turbopack), React 19, TypeScript 6, Tailwind CSS 4, Motion, Radix Dialog, Embla, React Hook Form + Zod 4.
- Node is installed user-locally at `~/.local/node/bin` on this machine (prepend it to PATH).
- Commands: `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm start`. Run lint + typecheck + build before declaring work done.
- Publishing: GitHub Pages serves the static export in `docs/` (base path `/portfolio-website`). After any change run `npm run export:pages` and commit `docs/`; check with `npm run preview:pages` (http://localhost:4000/portfolio-website/). Never hand-edit `docs/`.
- Static-export rules: no Route Handlers with POST/Request, no `headers()`, no image optimisation. Prefix every `/public` path used in `src`/`href` with `withBase()` from `src/lib/utils.ts` (Next does not add basePath to `next/image` src or plain `<a>`). Use absolute URLs (`src/lib/seo.ts`) for OG images.
- Contact form posts directly to Formspree (`site.contact.formspreeId`); there is no server API.
- All editable content lives in `src/content/` (site, profile, experience, portfolio). Never invent employers, metrics or projects — content must come from the resume or the owner.
- Lint uses the React Compiler rules (`react-hooks/refs`, `react-hooks/purity`, `set-state-in-effect`): no ref reads or impure calls during render; prefer `useSyncExternalStore` over setState-in-effect.
- Colour tokens are in `src/app/globals.css`; use `text-accent-ink` (not `text-accent`) for accent-coloured text to keep WCAG AA contrast.
