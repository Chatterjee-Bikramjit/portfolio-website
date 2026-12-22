# Bikramjit Chatterjee — Portfolio Website

Personal portfolio for a Lead Designer (UX/UI, brand, executive communications, motion). Built with
**Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Radix (shadcn/ui pattern) · Embla Carousel · React Hook Form + Zod · Lucide**.

- Four sections: **Home · Work Experience · My Portfolio · Contact Me**
- Light/dark theme (system default, manual toggle, remembered, animated circular reveal)
- Interactive experience cards with an accessible detail modal (keyboard, Esc, focus return)
- Portfolio: 15-category carousel (arrows, swipe, keyboard) → category galleries with filters → project pages with case-study sections, full-screen lightbox (zoom, prev/next, swipe, fullscreen, video, embeds, PDF)
- Contact form with validation and spam protection, delivered by Formspree (works on static hosting)
- SEO: metadata, Open Graph image, sitemap, robots.txt, JSON-LD (Person + breadcrumbs)
- WCAG 2.2 AA colour contrast, semantic landmarks, skip link, visible focus, reduced-motion support
- **Publishes as plain static HTML** to GitHub Pages from the `docs/` folder

---

## 1. Run locally

Requires **Node.js 20.9+** (tested with Node 24 LTS).

```bash
npm install
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run dev` | Development server (edit and see changes live) |
| `npm run export:pages` | **Generate the static HTML site into `docs/`** for GitHub Pages |
| `npm run preview:pages` | Preview `docs/` exactly as GitHub Pages serves it → http://localhost:4000/portfolio-website/ |
| `npm run build` / `npm start` | Next.js server build (only for Vercel-style hosting) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

---

## 1a. Publish on GitHub Pages (static HTML)

The `docs/` folder contains the complete website as plain HTML, CSS, JavaScript, images and the resume PDF — no server needed.
`src/` is the editable source; `docs/` is generated from it.

**Every time you change content:**

```bash
npm run export:pages        # regenerates docs/
npm run preview:pages       # optional: check it at http://localhost:4000/portfolio-website/
git add -A
git commit -m "Update portfolio"
git push
```

**One-time GitHub setup:** repository → **Settings → Pages** → *Build and deployment* → Source: **Deploy from a branch** → Branch: **main**, folder: **/docs** → Save.
The site goes live at **https://chatterjee-bikramjit.github.io/portfolio-website/** (first deploy takes a minute or two).

> **Private repositories:** GitHub Pages for a *private* repository requires a paid plan (GitHub Pro, Team or Enterprise). On the free plan the repository must be **public** to use Pages. Either way, the published website itself is public.

**Custom domain** (e.g. `bikramjitchatterjee.com`):

```bash
npm run export:pages -- --base-path= --site-url=https://bikramjitchatterjee.com --cname=bikramjitchatterjee.com
```

Then in GitHub → Settings → Pages → Custom domain, enter the domain and enable **Enforce HTTPS**. At your DNS provider add `A` records for the apex to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` and a `CNAME` for `www` → `chatterjee-bikramjit.github.io`.

**If you rename the repository**, pass the new path: `npm run export:pages -- --base-path=/new-name`.

Notes for the static version: images are served as-is (not auto-resized), so export portfolio images at sensible sizes (≤ 2400 px wide, WebP preferred). `docs/.nojekyll` must stay — it lets GitHub Pages serve the `_next/` asset folder.

---

## 2. Updating content (no component changes needed)

All content lives in **`src/content/`**. Media files live in **`public/`**.

| I want to… | Edit |
|---|---|
| Replace my photo | Overwrite `public/images/profile.jpg` (square, ≥ 800 px) or change `photo` in `src/content/site.ts` |
| Replace my resume | Overwrite `public/resume/Bikramjit_Chatterjee_Resume.pdf` (keep the name, or update `resume` in `site.ts`) |
| Update name, designation, SEO text | `src/content/site.ts` |
| Update email, location, scheduling link | `site.ts` → `contact`, `location`, `contact.schedulingUrl` (Calendly / Microsoft Bookings) |
| Update social links (LinkedIn, Behance, Dribbble…) | `site.ts` → `social` (leave `""` to hide) |
| Update hero, About, expertise, highlights, tools, credentials | `src/content/profile.ts` |
| Add or edit work experience | `src/content/experience.ts` (newest first). Add `location` or `logo` when available |
| Add, remove or rename portfolio categories | `src/content/portfolio.ts` → `categories` |
| Add portfolio projects | `src/content/portfolio.ts` → `projects` (see below) |

### Adding a portfolio project

1. Put files in `public/portfolio/<category-slug>/` (e.g. `public/portfolio/ux-designs/benefits-01.webp`).
   Prefer **WebP** for images (JPG/PNG/SVG/GIF also work). Keep images ≤ 2400 px wide.
2. Add an entry to `projects` in `src/content/portfolio.ts`:

```ts
{
  slug: "benefits-app-redesign",          // URL: /portfolio/ux-designs/benefits-app-redesign
  title: "Benefits App Redesign",
  category: "ux-designs",                 // must match a category slug
  type: "Mobile App",
  year: "2025",
  tools: ["Figma", "Miro"],
  summary: "Short card description — problem and outcome.",
  featured: true,                         // shows in "Featured Case Studies" on the home page
  thumbnail: { type: "image", src: "/portfolio/ux-designs/benefits-cover.webp", alt: "Benefits app home screen" },
  overview: "…", brief: "…", approach: "…",
  role: ["UX research", "Interaction design"],
  deliverables: ["Journey map", "Prototype"],
  outcomes: ["Only verified outcomes"],
  caseStudy: {                            // every section is optional — only filled ones are shown
    problem: { text: "…" },
    research: { text: "…", bullets: ["Insight 1"] },
    wireframes: { media: [{ type: "image", src: "/portfolio/ux-designs/wire-01.webp", alt: "Low-fidelity wireframes of the claim flow" }] },
    results: { text: "…" },
  },
  gallery: [
    { type: "image", src: "/portfolio/ux-designs/benefits-01.webp", alt: "Describe what the image shows", caption: "Optional caption" },
    { type: "video", src: "/portfolio/ux-designs/walkthrough.mp4", title: "Prototype walkthrough", poster: "/portfolio/ux-designs/poster.webp",
      captions: [{ src: "/portfolio/ux-designs/walkthrough.vtt", srclang: "en", label: "English", default: true }], transcript: "…" },
    { type: "embed", url: "https://www.youtube-nocookie.com/embed/VIDEO_ID", title: "Campaign film" },
    { type: "pdf", src: "/portfolio/newsletters-playbooks/playbook.pdf", title: "Sanitised playbook" },
  ],
  links: [{ label: "View prototype", href: "https://www.figma.com/proto/…" }],
}
```

**Alt text:** every image needs `alt` describing what it shows (what a recruiter would need to know). Use `alt: ""` only for purely decorative images. Videos support captions (`.vtt`) and transcripts.

**Sample placeholders:** categories without real projects show two clearly badged *Sample placeholder* cards. They disappear automatically once you add a real project to that category. Set `SHOW_SAMPLE_PLACEHOLDERS = false` to hide all samples. Placeholder pages are `noindex` and excluded from the sitemap.

**Category cover images:** add `cover: { type: "image", src: "...", alt: "..." }` to a category; otherwise generated artwork is used.

**Remote images** (e.g. hosted on Behance's CDN): add the host to `images.remotePatterns` in `next.config.ts`.

> **Confidentiality:** for internal work (newsletters, executive decks, dashboards, campaigns), publish only approved or sanitised versions with confidential business information, employee data and proprietary content removed.

---

## 3. Contact form (Formspree)

The form validates input in the browser (Zod), blocks obvious bots (hidden honeypot field + minimum time on page) and posts directly to **Formspree**, which emails you. This works on GitHub Pages because no server is needed.

1. Sign up at [formspree.io](https://formspree.io), create a form and set its notification email to `bikramjit.chatterjee91@gmail.com`.
2. Copy the form ID (the part after `https://formspree.io/f/`) into `src/content/site.ts` → `contact.formspreeId`.
3. Run `npm run export:pages`, commit and push. Submit a test message; Formspree asks you to confirm the first one.
4. Recommended: in Formspree's form settings, restrict submissions to your site's domain and keep spam filtering on.

The form ID is public by design (it is not a secret). Until it is set, the form tells visitors to email you directly — it never pretends to send.

---

## 4. Alternative: deploy to Vercel

Vercel runs the regular Next.js build (`npm run build`) — no `docs/` folder needed. Import the repository in Vercel (works with private repos on the free plan), set `NEXT_PUBLIC_SITE_URL` to your domain, and deploy. Add a custom domain in Vercel → Settings → Domains. Submit `/sitemap.xml` in Google Search Console either way.

---

## 5. Project structure

```
docs/                       ← GENERATED static HTML site published by GitHub Pages (don't edit by hand)
scripts/
  export-pages.mjs          builds src/ into docs/
  preview-pages.mjs         local preview of docs/
src/
  app/                      routes, metadata, sitemap, robots
    page.tsx                home (Home · Experience · Portfolio · Contact)
    portfolio/              /portfolio, /portfolio/[category], /portfolio/[category]/[project]
  components/
    home/  experience/  portfolio/  contact/  layout/  ui/
  content/                  ← all editable content (site, profile, experience, portfolio, types)
  lib/                      helpers (portfolio queries, contact schema, SEO, theme, base path)
public/
  images/                   profile photo, social sharing image
  resume/                   downloadable resume PDF
  portfolio/                project media (one folder per category)
```

### Design tokens

Defined in `src/app/globals.css`. Brand palette — light: `#EEEEEE` / `#00ADB5` / `#393E46`; dark: `#222831` / `#00ADB5` / `#393E46`.
For WCAG AA, accent-coloured **text** uses an "accent-ink" tone (`#00777D` light, `#3FD0D7` dark), and buttons use `#222831` text on `#00ADB5` (5.4:1).
Typography: Poppins (headings) + Inter (body). Breakpoints: mobile < 768 px, tablet 768–1023 px, desktop ≥ 1024 px (profile sidebar ≥ 1280 px).

---

## 6. Still needed from you

- Real portfolio projects and media (currently sample placeholders)
- Optional: location, availability status, Behance/Dribbble links, Calendly/Bookings URL (`site.ts`)
- Formspree form ID (`site.ts` → `contact.formspreeId`) and, optionally, a custom domain
- Optional: company logos for experience cards (`logo` field)
