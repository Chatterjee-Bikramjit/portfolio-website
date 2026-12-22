"use client";

import { ArrowRight, Download, MessageCircle } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import { buttonVariants } from "@/components/ui/button";
import { hero } from "@/content/profile";
import { site } from "@/content/site";
import { cn, withBase } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

type Shape = { kind: "circle" | "square" | "triangle"; className: string; depth: number };
const shapes: Shape[] = [
  { kind: "circle", className: "top-[3%] left-[2%] size-4 border-2 border-accent", depth: 18 },
  { kind: "square", className: "top-[7%] left-[60%] size-3.5 border-2 border-accent-ink rotate-12", depth: -24 },
  { kind: "circle", className: "bottom-[4%] left-[2.5%] size-3 border-2 border-accent-ink", depth: -14 },
  { kind: "triangle", className: "right-[3%] bottom-[6%] text-accent", depth: 22 },
  { kind: "square", className: "top-[32%] right-[3%] size-3 border-2 border-accent rotate-45", depth: 12 },
  { kind: "circle", className: "top-[12%] right-[24%] size-5 bg-accent-soft", depth: -20 },
];

function FloatingShape({ shape, mx, my, index }: { shape: Shape; mx: MotionValue<number>; my: MotionValue<number>; index: number }) {
  const x = useTransform(mx, (v) => v * shape.depth);
  const y = useTransform(my, (v) => v * shape.depth);
  return (
    <motion.span
      aria-hidden="true"
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 + index * 0.08, duration: 0.6, ease }}
      className={cn("pointer-events-none absolute", shape.kind !== "triangle" && (shape.kind === "circle" ? "rounded-full" : "rounded-[3px]"), shape.className)}
    >
      {shape.kind === "triangle" && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 2 14 14H2Z" strokeLinejoin="round" />
        </svg>
      )}
    </motion.span>
  );
}

export function Hero() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 80, damping: 20 });
  const my = useSpring(rawY, { stiffness: 80, damping: 20 });

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };
  const [firstName, ...rest] = site.name.split(" ");
  const [badgeA, badgeB] = hero.badges.filter((b) => b.value);

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      className="relative overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card"
    >
      {shapes.map((s, i) => (
        <FloatingShape key={i} shape={s} mx={mx} my={my} index={i} />
      ))}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(0_173_181/0.22),transparent_65%)]"
      />

      <div className="relative grid items-center gap-10 px-6 pt-10 pb-0 sm:px-10 md:grid-cols-[1.15fr_0.85fr] md:pt-14 lg:px-14">
        <div className="pb-4 md:pb-14">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="text-base font-medium text-muted">
            {hero.greeting}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease }}
            className="mt-2 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl xl:text-6xl"
          >
            {firstName} <span className="text-accent-ink">{rest.join(" ")}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease }}
            className="mt-3 font-display text-lg font-medium text-heading sm:text-xl"
          >
            {site.designation}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease }}
            className="mt-6 flex flex-wrap gap-x-2 font-display text-xl font-semibold text-heading sm:text-2xl"
          >
            {hero.headline.map((line, i) => (
              <span key={line} className={i === 1 ? "text-accent-ink" : undefined}>
                {line}
              </span>
            ))}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease }}
            className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {hero.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link href="/#portfolio" className={buttonVariants({ size: "lg" })}>
              {hero.ctas.work} <ArrowRight aria-hidden="true" />
            </Link>
            <a href={withBase(site.resume.href)} download={site.resume.fileName} className={buttonVariants({ variant: "outline", size: "lg" })}>
              <Download aria-hidden="true" /> {hero.ctas.resume}
            </a>
            <Link href="/#contact" className={buttonVariants({ variant: "ghost", size: "lg" })}>
              <MessageCircle aria-hidden="true" /> {hero.ctas.connect}
            </Link>
          </motion.div>
        </div>

        <div className="relative mx-auto flex w-full max-w-sm items-end justify-center self-end md:max-w-none">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, rotate: -40, scale: 0.9 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 1.1, ease }}
            className="absolute bottom-6 left-1/2 aspect-square w-[88%] -translate-x-1/2 rounded-full border-2 border-dashed border-accent/60"
          />
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="absolute bottom-10 left-1/2 aspect-square w-[76%] -translate-x-1/2 rounded-full bg-accent"
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="relative mb-10 aspect-square w-[72%] overflow-hidden rounded-full border-[6px] border-surface shadow-xl"
          >
            <Image src={withBase(site.photo.src)} alt={site.photo.alt} fill priority sizes="(min-width: 768px) 320px, 70vw" className="scale-[1.04] object-cover" />
          </motion.div>

          {badgeA && (
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease }}
              className="absolute top-[18%] left-0 rounded-2xl border border-line bg-surface px-4 py-3 shadow-card sm:-left-2"
            >
              <p className="font-display text-2xl font-bold text-heading">{badgeA.value}</p>
              <p className="text-xs text-muted">{badgeA.label}</p>
            </motion.div>
          )}
          {badgeB && (
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.85, ease }}
              className="absolute right-0 bottom-16 rounded-2xl border border-line bg-surface px-4 py-3 shadow-card"
            >
              <p className="text-xs text-muted">{badgeB.label}</p>
              <p className="text-sm font-semibold text-heading">{badgeB.value}</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
