import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Breadcrumbs } from "@/components/portfolio/breadcrumbs";
import { ProjectGrid } from "@/components/portfolio/project-grid";
import { categories } from "@/content/portfolio";
import { getCategory, getProjectsByCategory } from "@/lib/portfolio";
import { defaultOgImages } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[category]">): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  return {
    title: `${cat.title} — Portfolio`,
    description: cat.description,
    alternates: { canonical: `/portfolio/${cat.slug}` },
    openGraph: { title: `${cat.title} — Portfolio`, description: cat.description, url: `/portfolio/${cat.slug}`, images: defaultOgImages },
  };
}

export default async function CategoryPage({ params }: PageProps<"/portfolio/[category]">) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();
  const projects = getProjectsByCategory(cat.slug);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "My Portfolio", href: "/portfolio" }, { label: cat.title }]} />

      <header className="mb-10 flex flex-col gap-6 rounded-[2rem] border border-line bg-surface p-7 shadow-card sm:flex-row sm:items-center sm:p-10">
        <span className="flex size-20 shrink-0 items-center justify-center rounded-3xl bg-accent text-on-accent">
          <Icon name={cat.icon} className="size-10" strokeWidth={1.5} />
        </span>
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-accent-ink uppercase">Portfolio category</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{cat.title}</h1>
          <p className="mt-3 max-w-2xl text-muted">{cat.description}</p>
          <p className="mt-2 text-sm font-medium text-heading">
            {cat.count > 0 ? `${cat.count} project${cat.count === 1 ? "" : "s"}` : "Sample placeholders shown — real projects coming soon."}
          </p>
        </div>
      </header>

      <ProjectGrid projects={projects} />

      <div className="mt-12">
        <Link href="/#portfolio" className="inline-flex items-center gap-2 font-semibold text-accent-ink hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to all categories
        </Link>
      </div>
    </div>
  );
}
