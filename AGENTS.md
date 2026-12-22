# Project notes for coding agents

- Stack: Next.js 16.5 (App Router, Turbopack), React 19, TypeScript 6, Tailwind CSS 4, Motion, Radix Dialog, Embla, React Hook Form + Zod 4.
- Node is installed user-locally at `~/.local/node/bin` on this machine (prepend it to PATH).
- Commands: `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm start`. Run lint + typecheck + build before declaring work done.
- All editable content lives in `src/content/` (site, profile, experience, portfolio). Never invent employers, metrics or projects — content must come from the resume or the owner.
- Lint uses the React Compiler rules (`react-hooks/refs`, `react-hooks/purity`, `set-state-in-effect`): no ref reads or impure calls during render; prefer `useSyncExternalStore` over setState-in-effect.
- Colour tokens are in `src/app/globals.css`; use `text-accent-ink` (not `text-accent`) for accent-coloured text to keep WCAG AA contrast.
