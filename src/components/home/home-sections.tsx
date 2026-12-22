import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { ProjectCard } from "@/components/portfolio/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { about, expertise, highlights, process, quickFacts, tools } from "@/content/profile";
import { site } from "@/content/site";
import { getFeaturedProjects } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export function About() {
  const facts = [...quickFacts, ...(site.location ? [{ label: "Location", value: site.location }] : [])];
  return (
    <section aria-labelledby="about-title" className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <Reveal className="rounded-[2rem] border border-line bg-surface p-7 shadow-card sm:p-10">
        <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-accent-ink uppercase">Who I am</p>
        <h2 id="about-title" className="text-3xl font-bold tracking-tight">{about.title}</h2>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-fg">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.08} className="flex flex-col justify-between gap-6 rounded-[2rem] border border-line bg-surface p-7 shadow-card sm:p-10">
        <dl className="grid gap-5">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs font-semibold tracking-wider text-muted uppercase">{f.label}</dt>
              <dd className="mt-1 font-display text-lg font-semibold text-heading">{f.value}</dd>
            </div>
          ))}
        </dl>
        <SocialLinks />
      </Reveal>
    </section>
  );
}

export function Expertise() {
  return (
    <section aria-labelledby="expertise-title">
      <SectionHeading
        id="expertise-title"
        eyebrow="What I do"
        title="Areas of Expertise"
        description="A design practice that connects user experience, brand, communication and technology."
      />
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {expertise.map((item, i) => (
          <li key={item.title} className={i === 0 ? "sm:col-span-2" : undefined}>
            <Reveal delay={(i % 4) * 0.06} className="h-full">
              <div
                className={cn(
                  "group h-full rounded-3xl border border-line bg-surface p-7 shadow-card transition-[transform,box-shadow] duration-300 ease-out-soft hover:-translate-y-1.5 hover:shadow-lift",
                  i === 0 ? "flex flex-col gap-5 text-left sm:flex-row sm:items-center" : "text-center",
                )}
              >
                <span
                  className={cn(
                    "flex size-16 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300",
                    i === 0 ? "bg-accent text-on-accent" : "mx-auto bg-accent-soft text-accent-ink group-hover:bg-accent group-hover:text-on-accent",
                  )}
                >
                  <Icon name={item.icon} className="size-8" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className={cn("text-lg font-semibold", i !== 0 && "mt-5")}>{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Process() {
  return (
    <section aria-labelledby="process-title" className="rounded-[2rem] border border-line bg-surface p-7 shadow-card sm:p-10">
      <SectionHeading
        id="process-title"
        eyebrow="How I think"
        title="Core Design Capabilities"
        description="Every project starts with the user and ends with measurable impact."
      />
      <ol className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {process.map((p, i) => (
          <li key={p.step}>
            <Reveal delay={i * 0.08} className="relative h-full rounded-3xl bg-surface-2 p-6">
              <span className="font-display text-4xl font-bold text-accent-ink/30" aria-hidden="true">{p.step}</span>
              <span className="absolute top-6 right-6 flex size-11 items-center justify-center rounded-full bg-accent text-on-accent">
                <Icon name={p.icon} className="size-5" />
              </span>
              <h3 className="mt-3 text-lg font-semibold">
                <span className="sr-only">Step {p.step}: </span>
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Highlights() {
  return (
    <section aria-labelledby="highlights-title">
      <SectionHeading
        id="highlights-title"
        eyebrow="Impact"
        title="Key Career Highlights"
        description="Measured outcomes from product, learning and marketing work."
      />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {highlights.map((h, i) => (
          <li key={h.label}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <div className="h-full rounded-3xl border border-line bg-surface p-6 shadow-card">
                <p className="font-display text-3xl font-bold text-accent-ink sm:text-4xl">{h.value}</p>
                <p className="mt-2 font-semibold text-heading">{h.label}</p>
                <p className="mt-1 text-sm text-muted">{h.context}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Tools() {
  return (
    <section aria-labelledby="tools-title" className="rounded-[2rem] border border-line bg-surface p-7 shadow-card sm:p-10">
      <SectionHeading id="tools-title" eyebrow="Toolkit" title="Tools & Technologies" />
      <div className="grid gap-8 md:grid-cols-3">
        {tools.map((g) => (
          <div key={g.group}>
            <h3 className="mb-4 text-base font-semibold">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-sm text-heading transition-colors duration-200 hover:border-accent hover:text-accent-ink"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FeaturedWork() {
  const featured = getFeaturedProjects(3);
  return (
    <section aria-labelledby="featured-title">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          id="featured-title"
          eyebrow="Selected work"
          title="Featured Case Studies"
          description="Problems solved, the design approach, and the outcomes."
          align="left"
        />
        <Link href="/portfolio" className="mb-10 inline-flex items-center gap-1 font-semibold text-accent-ink hover:underline">
          View all work <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {featured.map((p, i) => (
          <li key={`${p.category}/${p.slug}`}>
            <Reveal delay={i * 0.06} className="h-full">
              <ProjectCard project={p} headingLevel="h3" />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
