"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";
import { useActiveSection } from "@/lib/use-active-section";
import { cn, withBase } from "@/lib/utils";
import { navItems } from "./nav-items";

/** Mobile & tablet navigation (<1024px): sticky top bar + accessible slide-in menu (focus trap, Escape to close). */
export function MobileHeader() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/#home" className="flex items-center gap-3 rounded-xl" aria-label={`${site.name} — home`}>
          <span className="flex size-10 items-center justify-center rounded-xl bg-heading font-display font-bold text-bg">{site.initials}</span>
          <span className="font-display text-base font-semibold text-heading">{site.name}</span>
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
            <DialogPrimitive.Trigger
              className="inline-flex size-11 items-center justify-center rounded-full text-heading hover:bg-accent-soft"
              aria-label="Open menu"
            >
              <Menu className="size-6" aria-hidden="true" />
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
              <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#222831]/60 backdrop-blur-sm data-[state=closed]:animate-overlay-out data-[state=open]:animate-overlay-in" />
              <DialogPrimitive.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,88vw)] flex-col bg-surface p-6 shadow-2xl outline-none data-[state=closed]:animate-drawer-out data-[state=open]:animate-drawer-in"
              >
                <div className="mb-8 flex items-center justify-between">
                  <DialogPrimitive.Title className="font-display text-lg font-semibold text-heading">Menu</DialogPrimitive.Title>
                  <DialogPrimitive.Close
                    className="inline-flex size-11 items-center justify-center rounded-full border border-line text-heading hover:border-accent hover:text-accent-ink"
                    aria-label="Close menu"
                  >
                    <X className="size-5" aria-hidden="true" />
                  </DialogPrimitive.Close>
                </div>
                <nav aria-label="Primary">
                  <ul className="flex flex-col gap-1">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = active === item.id;
                      return (
                        <li key={item.id}>
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "flex min-h-12 items-center gap-3 rounded-2xl px-4 text-base font-medium transition-colors",
                              isActive ? "bg-accent text-on-accent" : "text-heading hover:bg-accent-soft hover:text-accent-ink",
                            )}
                          >
                            <Icon className="size-5" aria-hidden="true" />
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
                <div className="mt-auto flex flex-col gap-3">
                  <ThemeToggle showLabel className="justify-start px-4" />
                  <a href={withBase(site.resume.href)} download={site.resume.fileName} className={cn(buttonVariants({ size: "lg" }), "w-full")}>
                    <Download aria-hidden="true" /> Download Resume
                  </a>
                </div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        </div>
      </div>
    </header>
  );
}
