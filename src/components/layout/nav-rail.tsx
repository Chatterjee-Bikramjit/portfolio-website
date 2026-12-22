"use client";

import { Download } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/content/site";
import { useActiveSection } from "@/lib/use-active-section";
import { cn, withBase } from "@/lib/utils";
import { navItems } from "./nav-items";

/** Desktop navigation (≥1024px): fixed vertical rail on the right with labels, active indicator, theme toggle and resume download. */
export function NavRail() {
  const active = useActiveSection();

  return (
    <header className="fixed inset-y-0 right-0 z-40 hidden w-24 lg:block">
      <nav aria-label="Primary" className="flex h-full flex-col items-center justify-between border-l border-line bg-surface py-6">
        <Link
          href="/#home"
          className="flex size-12 items-center justify-center rounded-2xl bg-heading font-display text-lg font-bold text-bg transition-transform hover:scale-105"
          aria-label={`${site.name} — home`}
        >
          {site.initials}
        </Link>

        <ul className="flex flex-col items-center gap-2">
          {navItems.map((item) => {
            const isActive = active === item.id;
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative flex w-20 flex-col items-center gap-1 rounded-2xl px-1 py-2.5 text-center text-[11px] leading-tight font-medium transition-colors",
                    isActive ? "text-heading" : "text-muted hover:text-accent-ink",
                  )}
                >
                  <span className="relative flex size-11 items-center justify-center rounded-full">
                    {isActive && (
                      <motion.span
                        layoutId="rail-active"
                        className="absolute inset-0 rounded-full bg-accent shadow-[0_6px_18px_-4px_rgb(0_173_181/0.7)]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span
                      className={cn(
                        "absolute inset-0 rounded-full bg-accent-soft opacity-0 transition-opacity group-hover:opacity-100",
                        isActive && "hidden",
                      )}
                    />
                    <Icon className={cn("relative size-5", isActive && "text-on-accent")} aria-hidden="true" />
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col items-center gap-3">
          <ThemeToggle />
          <a
            href={withBase(site.resume.href)}
            download={site.resume.fileName}
            className="flex w-20 flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-medium text-muted transition-colors hover:text-accent-ink"
          >
            <span className="flex size-11 items-center justify-center rounded-full border border-line">
              <Download className="size-5" aria-hidden="true" />
            </span>
            Resume
            <span className="sr-only">(PDF download)</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
