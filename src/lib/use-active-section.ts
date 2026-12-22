"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/components/layout/nav-items";

const SECTION_IDS: NavItem["id"][] = ["home", "experience", "portfolio", "contact"];

/** Returns the nav id that should be highlighted: scroll position on the home page, route elsewhere. */
export function useActiveSection(): NavItem["id"] | null {
  const pathname = usePathname();
  const [active, setActive] = useState<NavItem["id"]>("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) return setActive("contact");
        const best = SECTION_IDS.filter((id) => (visible.get(id) ?? 0) > 0)[0];
        if (best) setActive(best);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.01, 0.5, 1] },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname.startsWith("/portfolio")) return "portfolio";
  if (pathname !== "/") return null;
  return active;
}
