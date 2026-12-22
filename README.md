# Bikramjit Chatterjee — Portfolio Website

Personal portfolio for a Lead Designer (UX/UI, brand, executive communications, motion). Built with
**Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Radix (shadcn/ui pattern) · Embla Carousel · React Hook Form + Zod · Lucide**.

- Four sections: **Home · Work Experience · My Portfolio · Contact Me**
- Light/dark theme (system default, manual toggle, remembered, animated circular reveal)
- Interactive experience cards with an accessible detail modal (keyboard, Esc, focus return)
- Portfolio: 15-category carousel (arrows, swipe, keyboard) → category galleries with filters → project pages with case-study sections, full-screen lightbox (zoom, prev/next, swipe, fullscreen, video, embeds, PDF)
- Contact form with validation, spam protection and server-side email delivery (Resend or Formspree)
- SEO: metadata, Open Graph image, sitemap, robots.txt, JSON-LD (Person + breadcrumbs)
- WCAG 2.2 AA colour contrast, semantic landmarks, skip link, visible focus, reduced-motion support

---

## 1. Run locally

Requires **Node.js 20.9+** (tested with Node 24 LTS).

```bash
npm install
cp .env.example .env.local   # optional — only needed for the contact form
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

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

## 3. Contact form & environment variables

The form posts to `src/app/api/contact/route.ts`, which validates input (same Zod schema as the browser), applies spam protection (honeypot field, minimum time-on-page, per-IP rate limiting) and sends email **server-side** — API keys never reach the browser.

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Your public URL, e.g. `https://bikramjitchatterjee.com` (SEO, sitemap, OG). Falls back to the Vercel production URL. |
| `RESEND_API_KEY` | Option A | API key from [resend.com](https://resend.com) |
| `CONTACT_TO_EMAIL` | With Resend | Where messages are delivered (e.g. your Gmail) |
| `CONTACT_FROM_EMAIL` | With Resend | Sender on a **domain verified in Resend**, e.g. `Portfolio <hello@yourdomain.com>`. `onboarding@resend.dev` works for testing only. |
| `FORMSPREE_FORM_ID` | Option B | Form ID from [formspree.io](https://formspree.io) (used only if `RESEND_API_KEY` is empty) |

Without a provider the form shows a friendly "email me directly" message (HTTP 503) — it never pretends to send.

---

## 4. Deploy to Vercel

1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket) — or deploy directly with `npx vercel`.
2. In Vercel: **Add New → Project → Import** the repository. Framework preset: **Next.js** (auto-detected). No build settings to change.
3. **Settings → Environment Variables**: add the variables from section 3 (Production + Preview).
4. Deploy. Every push to the main branch redeploys automatically.

### Custom domain

1. Vercel → Project → **Settings → Domains → Add** `yourdomain.com` (and `www.yourdomain.com`).
2. At your registrar, add the DNS records Vercel shows (typically an `A` record `76.76.21.21` for the apex and a `CNAME` `cname.vercel-dns.com` for `www`). HTTPS is issued automatically.
3. Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` and redeploy.
4. If using Resend, verify the same domain in Resend (DNS records) and set `CONTACT_FROM_EMAIL` to an address on it.
5. Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

---

## 5. Project structure

```
src/
  app/                      routes, metadata, sitemap, robots, OG image, API route
    page.tsx                home (Home · Experience · Portfolio · Contact)
    portfolio/              /portfolio, /portfolio/[category], /portfolio/[category]/[project]
    api/contact/route.ts    secure email delivery
  components/
    home/  experience/  portfolio/  contact/  layout/  ui/
  content/                  ← all editable content (site, profile, experience, portfolio, types)
  lib/                      helpers (portfolio queries, contact schema, theme, active section)
public/
  images/profile.jpg        profile photo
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
- Email provider credentials (Resend or Formspree) and your domain
- Optional: company logos for experience cards (`logo` field)
