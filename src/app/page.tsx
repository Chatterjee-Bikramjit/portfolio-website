import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ContactSection } from "@/components/contact/contact-section";
import { ExperienceSection } from "@/components/experience/experience-section";
import { Hero } from "@/components/home/hero";
import { About, Expertise, FeaturedWork, Highlights, Process, Tools } from "@/components/home/home-sections";
import { ProfileSidebar } from "@/components/home/profile-sidebar";
import { CategoryCarousel } from "@/components/portfolio/category-carousel";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/content/experience";
import { site } from "@/content/site";
import { getCategories } from "@/lib/portfolio";

function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: experience[0]?.role,
    worksFor: { "@type": "Organization", name: experience[0]?.company },
    url: site.url,
    image: `${site.url}${site.photo.src}`,
    email: `mailto:${site.contact.email}`,
    sameAs: Object.values(site.social).filter(Boolean),
    knowsAbout: ["UX Design", "UI Design", "Brand Strategy", "Executive Communications", "Motion Graphics", "Digital Marketing", "Design Thinking"],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function HomePage() {
  const categories = getCategories();

  return (
    <>
      <PersonJsonLd />
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 xl:grid xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-8">
        <ProfileSidebar />

        <div className="min-w-0 space-y-24 sm:space-y-28">
          {/* ---------- HOME ---------- */}
          <section id="home" aria-label="Home" className="space-y-20 sm:space-y-24">
            <Hero />
            <About />
            <Expertise />
            <Process />
            <Highlights />
            <Tools />
            <FeaturedWork />
          </section>

          {/* ---------- WORK EXPERIENCE ---------- */}
          <section id="experience" aria-labelledby="experience-title">
            <SectionHeading
              id="experience-title"
              eyebrow="Career journey"
              title="Work Experience"
              description="12+ years across healthcare, e-learning, FMCG and construction. Select a role to see responsibilities, initiatives and outcomes."
            />
            <ExperienceSection items={experience} />
          </section>

          {/* ---------- PORTFOLIO ---------- */}
          <section id="portfolio" aria-labelledby="portfolio-title">
            <SectionHeading
              id="portfolio-title"
              eyebrow="Selected creative work"
              title="My Portfolio"
              description="Fifteen disciplines, one design mindset. Browse a category to explore projects, process and outcomes."
            />
            <CategoryCarousel categories={categories} />
            <div className="mt-8 text-center">
              <Link href="/portfolio" className="inline-flex items-center gap-1 font-semibold text-accent-ink hover:underline">
                View all categories <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* ---------- CONTACT ---------- */}
          <section id="contact" aria-labelledby="contact-title" className="pb-10">
            <SectionHeading
              id="contact-title"
              eyebrow="Get in touch"
              title="Contact Me"
              description="Recruiters, hiring managers, creative leaders and collaborators — let's talk."
            />
            <ContactSection />
          </section>
        </div>
      </div>
    </>
  );
}
