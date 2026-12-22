import { Award, Download, GraduationCap } from "lucide-react";
import Image from "next/image";
import { SocialLinks } from "@/components/social-links";
import { buttonVariants } from "@/components/ui/button";
import { certifications, education, quickFacts, sidebarSkills } from "@/content/profile";
import { site } from "@/content/site";
import { cn, withBase } from "@/lib/utils";

/** Left profile panel (desktop ≥1280px), inspired by the reference layout. */
export function ProfileSidebar() {
  const facts = [
    ...quickFacts.slice(0, 2),
    ...(site.location ? [{ label: "Location", value: site.location }] : []),
    ...(site.availability ? [{ label: "Status", value: site.availability }] : []),
  ];

  return (
    <aside aria-label="Profile summary" className="hidden xl:block">
      <div className="no-scrollbar sticky top-6 max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-[2rem] border border-line bg-surface p-7 shadow-card">
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <div className="relative size-32 overflow-hidden rounded-full ring-4 ring-accent-soft">
              <Image src={withBase(site.photo.src)} alt={site.photo.alt} fill sizes="128px" className="scale-[1.04] object-cover" />
            </div>
            <span className="absolute right-2 bottom-2 size-4 rounded-full border-[3px] border-surface bg-accent" aria-hidden="true" />
          </div>
          <p className="mt-5 font-display text-xl font-semibold text-heading">{site.name}</p>
          <p className="mt-1 text-sm text-muted">{site.shortTitle}</p>
          <SocialLinks className="mt-5 justify-center" />
        </div>

        <dl className="mt-7 space-y-3 border-t border-line pt-6 text-sm">
          {facts.map((f) => (
            <div key={f.label} className="flex items-start justify-between gap-3">
              <dt className="shrink-0 rounded-md bg-accent px-2 py-0.5 text-xs font-semibold text-on-accent">{f.label}</dt>
              <dd className="text-right text-heading">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 border-t border-line pt-6">
          <h2 className="mb-3 text-sm font-semibold tracking-wide text-heading">Core Skills</h2>
          <ul className="flex flex-wrap gap-1.5">
            {sidebarSkills.map((s) => (
              <li key={s} className="rounded-full border border-line px-2.5 py-1 text-xs text-fg">
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
          <h2 className="text-sm font-semibold tracking-wide text-heading">Credentials</h2>
          <ul className="space-y-2">
            {certifications.map((c) => (
              <li key={c} className="flex gap-2">
                <Award className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
            {education.map((e) => (
              <li key={e} className="flex gap-2">
                <GraduationCap className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>

        <a href={withBase(site.resume.href)} download={site.resume.fileName} className={cn(buttonVariants({ size: "lg" }), "mt-7 w-full")}>
          <Download aria-hidden="true" /> Download CV
        </a>
      </div>
    </aside>
  );
}
