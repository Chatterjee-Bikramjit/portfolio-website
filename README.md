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
- **Admin panel** (Pages CMS) to edit every text, project and image in the browser — no code
- **Publishes automatically** to GitHub Pages as static HTML via GitHub Actions on every save

---

## 1. Edit content in the admin panel (no code)

The admin panel is **[Pages CMS](https://pagescms.org)** — a free, open-source editor that works directly on this GitHub repository.
There's no separate server or database: every **Save** is a commit to the repository, and the
**Deploy to GitHub Pages** workflow republishes the site 2–3 minutes later.

### One-time setup
1. Go to **https://app.pagescms.org** and click **Sign in with GitHub** (use the account that owns the repository).
2. When asked, **install the Pages CMS GitHub app** and give it access to **only** the `portfolio-website` repository.
3. Open the repository in Pages CMS. The menu shows the sections defined in `.pages.yml`.

### What you can edit

| Admin panel section | What it controls |
|---|---|
| **Portfolio projects** | Add, edit, duplicate or delete projects: title, category, summary, cover image, tools, overview, brief, approach, role, deliverables, outcomes, the 10 UX case-study sections, image gallery, videos, embeds (YouTube/Vimeo/Figma), PDFs and links |
| **Work experience** | Roles, dates, location, logo, summary, responsibilities, initiatives, achievements, stat chips, related portfolio categories |
| **Portfolio categories** | Category titles, descriptions, icons, cover images and order |
| **Home page & profile** | Hero text and badges, About, expertise, process steps, career highlights, tools, skills, credentials, section headings, contact panel text |
| **Site settings** | Name, designation, profile photo, resume PDF, email, scheduling link, Formspree ID, social links, SEO title/description, sharing image, sample placeholders on/off |

### Adding a portfolio project
1. **Portfolio projects → Add an entry.**
2. Fill in **Project title**, **URL slug** (e.g. `banking-app-redesign`), **Category** and **Card summary**.
3. Upload a **Cover image** and gallery images (drag & drop). Uploads are stored in `public/uploads/`. Prefer **WebP or JPG ≤ 2400 px wide** — images are published as-is.
4. Always fill in **Alt text** — describe what the image shows.
5. Optionally fill in the case-study sections (empty ones are hidden), videos, PDFs and links. Tick **Feature on home page** to show it under *Featured Case Studies*.
6. **Save.** The sample placeholders in that category disappear automatically.

### Checking that a change went live
Repository → **Actions** tab → **Deploy to GitHub Pages**. Green = live. If it's red, open the run: the
*Build static site* step names the file and field that need fixing (for example *"category does not exist"* or *"Project title is required"*), and the previous version of the site stays online until it's fixed.

> Adding or renaming a **category slug** also requires updating the category list in `.pages.yml` (search for `values:`), so it appears in the project and experience dropdowns.

---

## 2. Publishing on GitHub Pages

**One-time setup:** repository → **Settings → Pages** → *Build and deployment* → **Source: GitHub Actions**.
After that, every push to `main` (including admin-panel saves) runs `.github/workflows/deploy-pages.yml`, which lints, type-checks, builds the static site and deploys it to **https://chatterjee-bikramjit.github.io/portfolio-website/**. You can also run it manually from the Actions tab (*Run workflow*).

> **Private repositories:** GitHub Pages for a *private* repository requires a paid plan (GitHub Pro, Team or Enterprise). On the free plan the repository must be **public**. The published website itself is always public.

**Custom domain:** Settings → Pages → Custom domain → enter it and enable **Enforce HTTPS**; at your DNS provider add `A` records for the apex to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` and a `CNAME` for `www` → `chatterjee-bikramjit.github.io`. The workflow picks up the new address automatically (no code change).

---

## 3. Working locally (optional)

Requires **Node.js 20.9+** (tested with Node 24 LTS).

```bash
npm install
npm run dev                  # http://localhost:3000 — live preview while editing files
```

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run export:pages` | Generate the static site into `docs/` (what the workflow publishes; not committed) |
| `npm run preview:pages` | Serve `docs/` like GitHub Pages → http://localhost:4000/portfolio-website/ |
| `npm run lint` / `npm run typecheck` | Checks (also run by the workflow) |
| `npm run build` / `npm start` | Next.js server build (only for Vercel-style hosting) |

Content files edited by the admin panel (you can also edit them by hand — then commit and push):

| File | Contents |
|---|---|
| `src/content/data/settings.json` | Site settings |
| `src/content/data/profile.json` | Home page & profile text |
| `src/content/data/experience.json` | Work experience |
| `src/content/data/categories.json` | Portfolio categories |
| `src/content/projects/*.json` | One file per portfolio project |
| `public/uploads/` | Images, videos and PDFs uploaded through the panel |

All content is validated at build time by `src/content/schema.ts`; an invalid edit fails the build with a message naming the file and field.

**Sample placeholders:** categories without real projects show two clearly badged *Sample placeholder* cards; they disappear as soon as a real project exists in that category, or switch them off in **Site settings**. Placeholder pages are `noindex` and excluded from the sitemap.

> **Confidentiality:** for internal work (newsletters, executive decks, dashboards, campaigns), publish only approved or sanitised versions with confidential business information, employee data and proprietary content removed.

---

## 4. Contact form (Formspree)

The form validates input in the browser (Zod), blocks obvious bots (hidden honeypot field + minimum time on page) and posts directly to **Formspree**, which emails you. This works on GitHub Pages because no server is needed.

1. Sign up at [formspree.io](https://formspree.io), create a form and set its notification email to `bikramjit.chatterjee91@gmail.com`.
2. Copy the form ID (the part after `https://formspree.io/f/`) into the admin panel → **Site settings → Contact → Formspree form ID** and save.
3. Once the deploy is green, submit a test message; Formspree asks you to confirm the first one.
4. Recommended: in Formspree's form settings, restrict submissions to your site's domain and keep spam filtering on.

The form ID is public by design (it is not a secret). Until it is set, the form tells visitors to email you directly — it never pretends to send.

---

## 5. Alternative: deploy to Vercel

Vercel runs the regular Next.js build (`npm run build`). Admin-panel saves redeploy there too. Import the repository in Vercel (works with private repos on the free plan), set `NEXT_PUBLIC_SITE_URL` to your domain, and deploy. Add a custom domain in Vercel → Settings → Domains. Submit `/sitemap.xml` in Google Search Console either way.

---

## 6. Project structure

```
.pages.yml                  admin panel (Pages CMS) form definitions
.github/workflows/
  deploy-pages.yml          build + deploy to GitHub Pages on every push
scripts/
  export-pages.mjs          builds the static site into docs/ (generated, not committed)
  preview-pages.mjs         local preview of docs/
src/
  app/                      routes, metadata, sitemap, robots
  components/               home/ experience/ portfolio/ contact/ layout/ ui/
  content/
    data/*.json             ← settings, profile, experience, categories (edited by the admin panel)
    projects/*.json         ← one file per portfolio project (edited by the admin panel)
    schema.ts               validation of all content at build time
    site.ts profile.ts experience.ts categories.ts portfolio.ts   loaders used by the components
  lib/                      helpers (portfolio queries, contact schema, SEO, theme, base path)
public/
  uploads/                  files uploaded through the admin panel
  images/ resume/           profile photo, sharing image, resume PDF
  portfolio/_samples/       sample placeholder artwork
```

### Design tokens

Defined in `src/app/globals.css`. Brand palette — light: `#EEEEEE` / `#00ADB5` / `#393E46`; dark: `#222831` / `#00ADB5` / `#393E46`.
For WCAG AA, accent-coloured **text** uses an "accent-ink" tone (`#00777D` light, `#3FD0D7` dark), and buttons use `#222831` text on `#00ADB5` (5.4:1).
Typography: Poppins (headings) + Inter (body). Breakpoints: mobile < 768 px, tablet 768–1023 px, desktop ≥ 1024 px (profile sidebar ≥ 1280 px).

---

## 7. Still needed from you

- Real portfolio projects and media (currently sample placeholders)
- Optional: location, availability status, Behance/Dribbble links, Calendly/Bookings URL (admin panel → Site settings)
- Formspree form ID (admin panel → Site settings → Contact) and, optionally, a custom domain
- Optional: company logos for experience cards (`logo` field)
