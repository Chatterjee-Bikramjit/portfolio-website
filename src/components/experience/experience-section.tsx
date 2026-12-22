"use client";

import { ArrowUpRight, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { categories } from "@/content/categories";
import type { Experience } from "@/content/types";
import { withBase } from "@/lib/utils";

function Monogram({ item, size = "md" }: { item: Experience; size?: "md" | "lg" }) {
  const cls = size === "lg" ? "size-16 text-xl rounded-2xl" : "size-14 text-lg rounded-2xl";
  if (item.logo)
    return (
      <span className={`relative shrink-0 overflow-hidden bg-white ${cls}`}>
        <Image src={withBase(item.logo)} alt={`${item.company} logo`} fill sizes="64px" className="object-contain p-2" />
      </span>
    );
  const initials = item.company
    .replace(/[^A-Za-z0-9 -]/g, "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <span aria-hidden="true" className={`flex shrink-0 items-center justify-center bg-accent-soft font-display font-bold text-accent-ink transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent ${cls}`}>
      {initials}
    </span>
  );
}

function DetailBlock({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <section className="mt-7">
      <h3 className="text-base font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((t) => (
          <li key={t} className="flex gap-2.5 text-sm leading-relaxed">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ExperienceSection({ items }: { items: Experience[] }) {
  // Keep the last selected item mounted while the dialog plays its close animation.
  const [selected, setSelected] = useState<{ slug: string; open: boolean } | null>(null);
  const current = items.find((e) => e.slug === selected?.slug);
  const setOpenSlug = (slug: string | null) => setSelected((s) => (slug ? { slug, open: true } : s && { ...s, open: false }));
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <ol className="relative grid gap-6 md:grid-cols-2">
        {items.map((item, i) => (
          <motion.li
            key={item.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={i === 0 ? "md:col-span-2" : undefined}
          >
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setOpenSlug(item.slug);
              }}
              aria-haspopup="dialog"
              className="group relative flex h-full w-full flex-col rounded-3xl border border-line bg-surface p-6 text-left shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-out-soft hover:-translate-y-1.5 hover:border-accent hover:shadow-lift focus-visible:-translate-y-1.5 focus-visible:shadow-lift sm:p-7"
            >
              <div className="flex items-start gap-4">
                <Monogram item={item} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold sm:text-xl">{item.role}</h3>
                  <p className="mt-0.5 font-medium text-accent-ink">{item.company}</p>
                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-4" aria-hidden="true" />
                      <time>{item.start}</time> – <time>{item.end}</time>
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-4" aria-hidden="true" />
                        {item.location}
                      </span>
                    )}
                  </p>
                </div>
                {i === 0 && <span className="hidden rounded-full bg-accent px-3 py-1 text-xs font-semibold text-on-accent sm:inline">Current</span>}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-fg sm:text-base">{item.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
                {item.tags.map((t) => (
                  <li key={t} className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-heading">
                    {t}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent-ink opacity-80 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                View details
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </button>
          </motion.li>
        ))}
      </ol>

      <Dialog open={Boolean(selected?.open)} onOpenChange={(o) => !o && setOpenSlug(null)}>
        {current && (
          <DialogContent
            closeLabel="Close experience details"
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              triggerRef.current?.focus();
            }}
          >
            <div className="overflow-y-auto p-6 sm:p-9">
              <div className="flex items-start gap-4 pr-12">
                <Monogram item={current} size="lg" />
                <div>
                  <DialogTitle className="font-display text-2xl font-bold text-heading">{current.role}</DialogTitle>
                  <p className="mt-1 font-semibold text-accent-ink">{current.company}</p>
                  <p className="mt-1 text-sm text-muted">
                    {current.start} – {current.end}
                    {current.location ? ` · ${current.location}` : ""}
                  </p>
                </div>
              </div>

              <section className="mt-7">
                <h3 className="text-base font-semibold">Role overview</h3>
                <DialogDescription className="mt-2 text-sm leading-relaxed text-fg">{current.overview}</DialogDescription>
              </section>

              {current.metrics?.length ? (
                <section className="mt-7">
                  <h3 className="text-base font-semibold">Measurable outcomes</h3>
                  <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {current.metrics.map((m) => (
                      <li key={m.label} className="rounded-2xl bg-accent-soft p-4">
                        <p className="font-display text-xl font-bold text-accent-ink">{m.value}</p>
                        <p className="mt-1 text-xs leading-snug text-heading">{m.label}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <DetailBlock title="Key responsibilities" items={current.responsibilities} />
              <DetailBlock title="Major projects & initiatives" items={current.initiatives} />
              <DetailBlock title="Key achievements" items={current.achievements} />

              <section className="mt-7">
                <h3 className="text-base font-semibold">Capabilities applied</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {current.capabilities.map((c) => (
                    <li key={c} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-heading">
                      {c}
                    </li>
                  ))}
                </ul>
              </section>

              {current.relatedCategories?.length ? (
                <section className="mt-7">
                  <h3 className="text-base font-semibold">Related portfolio work</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {current.relatedCategories.map((slug) => {
                      const cat = categories.find((c) => c.slug === slug);
                      if (!cat) return null;
                      return (
                        <li key={slug}>
                          <Link
                            href={`/portfolio/${slug}`}
                            className="inline-flex min-h-10 items-center gap-1 rounded-full bg-accent-soft px-4 text-sm font-medium text-accent-ink transition-colors hover:bg-accent hover:text-on-accent"
                          >
                            {cat.title} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ) : null}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
