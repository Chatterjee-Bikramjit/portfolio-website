import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/portfolio/breadcrumbs";
import { MediaGallery } from "@/components/portfolio/media-gallery";
import { PlaceholderArt } from "@/components/portfolio/placeholder-art";
import { PlaceholderBadge } from "@/components/portfolio/project-card";
import { SmartImage } from "@/components/portfolio/smart-image";
import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { getAllProjects } from "@/content/portfolio";
import type { CaseStudy, CaseStudySection } from "@/content/types";
import { getCategory, getProject, getProjectsByCategory, projectHref } from "@/lib/portfolio";
import { absoluteUrl, defaultOgImages } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ category: p.category, project: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[category]/[project]">): Promise<Metadata> {
  const { category, project } = await params;
  const p = getProject(category, project);
  if (!p) return {};
  const image =
    p.thumbnail && !p.thumbnail.src.endsWith(".svg")
      ? [{ url: p.thumbnail.src.startsWith("/") ? absoluteUrl(p.thumbnail.src) : p.thumbnail.src, alt: p.thumbnail.alt }]
      : defaultOgImages;
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: projectHref(p) },
    openGraph: { title: p.title, description: p.summary, url: projectHref(p), images: image },
    robots: p.isPlaceholder ? { index: false, follow: true } : undefined,
  };
}

const caseStudyOrder: { key: keyof CaseStudy; label: string }[] = [
  { key: "problem", label: "Problem Statement" },
  { key: "research", label: "Research & Discovery" },
  { key: "personas", label: "User Personas" },
  { key: "journey", label: "User Journey" },
  { key: "wireframes", label: "Wireframes" },
  { key: "designSystem", label: "Design System" },
  { key: "hiFi", label: "High-Fidelity UI" },
  { key: "prototype", label: "Prototype" },
  { key: "solution", label: "Final Solution" },
  { key: "results", label: "Results & Learnings" },
];

function SectionBody({ section }: { section: CaseStudySection }) {
  return (
    <>
      {section.text && <p className="leading-relaxed text-fg">{section.text}</p>}
      {section.bullets?.length ? (
        <ul className="mt-3 space-y-2">
          {section.bullets.map((b) => (
            <li key={b} className="flex gap-2.5">
              <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
      ) : null}
      {section.media?.length ? <MediaGallery items={section.media} columns={section.media.length > 1 ? 2 : 1} className="mt-5" /> : null}
    </>
  );
}

function ListBlock({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-wider text-muted uppercase">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex gap-2.5 text-heading">
            <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/portfolio/[category]/[project]">) {
  const { category, project } = await params;
  const cat = getCategory(category);
  const p = getProject(category, project);
  if (!cat || !p) notFound();

  const siblings = getProjectsByCategory(cat.slug);
  const idx = siblings.findIndex((s) => s.slug === p.slug);
  const prev = siblings.length > 1 ? siblings[(idx - 1 + siblings.length) % siblings.length] : null;
  const next = siblings.length > 1 ? siblings[(idx + 1) % siblings.length] : null;
  const caseSections = caseStudyOrder.filter(({ key }) => {
    const s = p.caseStudy?.[key];
    return s && (s.text || s.bullets?.length || s.media?.length);
  });

  const narrative = [
    { title: "Project Overview", text: p.overview },
    { title: "Business Objective / Brief", text: p.brief },
    { title: "Design Approach", text: p.approach },
  ].filter((n) => n.text);

  return (
    <article className="mx-auto max-w-[1180px] px-4 py-10 sm:px-6 lg:px-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "My Portfolio", href: "/portfolio" },
          { label: cat.title, href: `/portfolio/${cat.slug}` },
          { label: p.title },
        ]}
      />

      <header className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card">
        <div className="relative aspect-[16/7] bg-surface-2">
          {p.thumbnail ? (
            <SmartImage image={p.thumbnail} sizes="(min-width: 1180px) 1100px, 100vw" priority />
          ) : (
            <PlaceholderArt icon={cat.icon} />
          )}
        </div>
        <div className="p-7 sm:p-10">
          {p.isPlaceholder && (
            <p className="mb-4 text-accent-ink">
              <PlaceholderBadge />
            </p>
          )}
          <p className="text-sm font-semibold tracking-[0.18em] text-accent-ink uppercase">{p.type}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{p.summary}</p>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            <div>
              <dt className="text-muted">Category</dt>
              <dd className="font-semibold text-heading">{cat.title}</dd>
            </div>
            {p.year && (
              <div>
                <dt className="text-muted">Year</dt>
                <dd className="font-semibold text-heading">{p.year}</dd>
              </div>
            )}
            {p.tools.length > 0 && (
              <div>
                <dt className="text-muted">Tools & skills</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {p.tools.map((t) => (
                    <span key={t} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-heading">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
          {p.links?.length ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "primary" })}>
                  {l.label} <ExternalLink aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-12">
          {narrative.map((n) => (
            <Reveal key={n.title}>
              <section>
                <h2 className="text-2xl font-semibold">{n.title}</h2>
                <p className="mt-3 leading-relaxed text-fg">{n.text}</p>
              </section>
            </Reveal>
          ))}

          {caseSections.length > 0 && (
            <section aria-labelledby="case-study-title" className="space-y-10">
              <h2 id="case-study-title" className="text-2xl font-semibold">
                Case Study
              </h2>
              {caseSections.map(({ key, label }, i) => (
                <Reveal key={key}>
                  <section aria-labelledby={`cs-${key}`} className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8">
                    <p className="font-display text-sm font-semibold text-accent-ink" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 id={`cs-${key}`} className="mt-1 mb-4 text-xl font-semibold">
                      {label}
                    </h3>
                    <SectionBody section={p.caseStudy![key]!} />
                  </section>
                </Reveal>
              ))}
            </section>
          )}

          {p.gallery?.length ? (
            <section aria-labelledby="showcase-title">
              <h2 id="showcase-title" className="mb-5 text-2xl font-semibold">
                Final Design Showcase
              </h2>
              <MediaGallery items={p.gallery} columns={2} />
            </section>
          ) : null}
        </div>

        <aside className="space-y-8 lg:sticky lg:top-6 lg:self-start" aria-label="Project details">
          <div className="space-y-7 rounded-3xl border border-line bg-surface p-6 shadow-card">
            <ListBlock title="My role" items={p.role} />
            <ListBlock title="Deliverables" items={p.deliverables} />
            <ListBlock title="Outcomes & impact" items={p.outcomes} />
            {!p.role?.length && !p.deliverables?.length && !p.outcomes?.length && <p className="text-sm text-muted">Project details coming soon.</p>}
          </div>
        </aside>
      </div>

      <nav aria-label="Project navigation" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-3">
        <div>
          {prev && (
            <Link href={projectHref(prev)} className="group flex flex-col gap-1 rounded-2xl p-3 hover:bg-surface">
              <span className="inline-flex items-center gap-1 text-sm text-muted">
                <ArrowLeft className="size-4" aria-hidden="true" /> Previous project
              </span>
              <span className="font-semibold text-heading group-hover:text-accent-ink">{prev.title}</span>
            </Link>
          )}
        </div>
        <div className="flex items-center sm:justify-center">
          <Link href={`/portfolio/${cat.slug}`} className={cn(buttonVariants({ variant: "outline" }))}>
            Back to {cat.title}
          </Link>
        </div>
        <div className="sm:text-right">
          {next && (
            <Link href={projectHref(next)} className="group flex flex-col gap-1 rounded-2xl p-3 hover:bg-surface sm:items-end">
              <span className="inline-flex items-center gap-1 text-sm text-muted">
                Next project <ArrowRight className="size-4" aria-hidden="true" />
              </span>
              <span className="font-semibold text-heading group-hover:text-accent-ink">{next.title}</span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
