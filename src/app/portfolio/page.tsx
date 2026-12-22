import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/portfolio/breadcrumbs";
import { CategoryCard } from "@/components/portfolio/category-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getCategories } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Design portfolio across UX designs, executive presentations, dashboards, campaigns, motion graphics and more.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioIndexPage() {
  const categories = getCategories();
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "My Portfolio" }]} />
      <SectionHeading as="h1" eyebrow="Selected creative work" title="My Portfolio" description="Explore work across fifteen design disciplines." align="left" />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <li key={c.slug}>
            <Reveal delay={(i % 3) * 0.05} className="h-full">
              <CategoryCard category={c} index={i} headingLevel="h2" />
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
