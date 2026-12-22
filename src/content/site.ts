/**
 * Site-wide settings: identity, links, contact and SEO.
 * Leave a value as "" to hide it on the site.
 */
export const site = {
  name: "Bikramjit Chatterjee",
  initials: "BC",
  designation: "Lead Designer · UX & Creative Strategist",
  shortTitle: "Lead Designer",
  /** Set NEXT_PUBLIC_SITE_URL to your custom domain. On Vercel it falls back to the production URL automatically. */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  seo: {
    title: "Bikramjit Chatterjee — Lead Designer | UX/UI, Brand & Creative Strategy",
    description:
      "Portfolio of Bikramjit Chatterjee, a Lead Designer with 12+ years of experience across UX/UI design, brand strategy, executive communications, digital marketing and motion graphics.",
    keywords: [
      "Bikramjit Chatterjee",
      "Lead Designer",
      "UX Designer",
      "Product Designer",
      "UI/UX Design",
      "Creative Lead",
      "Brand Strategy",
      "Executive Presentations",
      "Motion Graphics",
      "Design Portfolio",
    ],
  },

  /** Social sharing preview (1200×630) under /public. */
  ogImage: { src: "/images/og-image.png", alt: "Bikramjit Chatterjee — Lead Designer · UX & Creative Strategist" },

  /** Profile photo under /public. Replace the file or change the path. */
  photo: { src: "/images/profile.jpg", alt: "Portrait of Bikramjit Chatterjee" },

  /** Resume download. Replace the PDF in /public/resume and keep (or update) the path. */
  resume: { href: "/resume/Bikramjit_Chatterjee_Resume.pdf", fileName: "Bikramjit_Chatterjee_Resume.pdf" },

  location: "", // e.g. "Bengaluru, India"
  availability: "", // e.g. "Open to new opportunities"

  contact: {
    email: "bikramjit.chatterjee91@gmail.com",
    /** Phone is not shown publicly by default (privacy). */
    phone: "",
    /** Calendly or Microsoft Bookings URL. When empty, "Schedule a Call" falls back to email. */
    schedulingUrl: "",
    /**
     * Formspree form ID — the part after https://formspree.io/f/ (e.g. "xyzabcd").
     * Create a free form at https://formspree.io. This ID is public by design (it is not a secret).
     * When empty, the form asks visitors to email you directly instead of pretending to send.
     */
    formspreeId: "",
  },

  /** Only verified profile links. Empty links are hidden. */
  social: {
    linkedin: "https://www.linkedin.com/in/bikramjit-chatterjee-8832a9189/",
    adobePortfolio: "https://bikramjitc.myportfolio.com/",
    behance: "",
    dribbble: "",
  },
} as const;

export type SocialKey = keyof typeof site.social;

export const socialLabels: Record<SocialKey, string> = {
  linkedin: "LinkedIn",
  adobePortfolio: "Adobe Portfolio",
  behance: "Behance",
  dribbble: "Dribbble",
};
