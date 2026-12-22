import type { Experience } from "./types";

/**
 * Work history in reverse chronological order. Content is taken from the resume.
 * Add `location` or `logo` (path under /public) when available.
 */
export const experience: Experience[] = [
  {
    slug: "carelon-global-solutions",
    company: "Carelon Global Solutions",
    role: "Creative/UX Lead",
    start: "Apr 2023",
    end: "Present",
    summary:
      "Single point of contact for Global CIO creative communications, leading UX strategy and design for enterprise initiatives and AI-powered experiences.",
    tags: ["UX Strategy", "AI Experiences", "Executive Communications", "Design Systems", "Accessibility"],
    overview:
      "Leads the design and delivery of executive presentations, videos, infographics, dashboards, playbooks and strategic communication assets for the Global CIO organisation, while leading UX strategy for enterprise initiatives.",
    responsibilities: [
      "Serve as the single point of contact (SPOC) for Global CIO creative communications, leading the design and delivery of executive presentations, videos, infographics, dashboards, playbooks and strategic communication assets.",
      "Lead UX strategy and design for enterprise initiatives, creating intuitive, user-centered experiences through research, journey mapping, wireframing, prototyping and usability best practices.",
      "Leverage AI-driven research, analytics and user insights to identify behavioral patterns, validate design hypotheses and inform experience design decisions.",
      "Apply data-driven design methodologies by incorporating analytics, user feedback, A/B testing and performance metrics to continuously optimize digital experiences.",
      "Partner with senior leaders, product teams and stakeholders to develop compelling narratives and seamless digital experiences that support business transformation.",
      "Manage multiple high-priority projects while maintaining exceptional quality, consistency and adherence to timelines.",
      "Mentor designers and cultivate a culture of innovation, UX excellence, continuous learning and design best practices.",
    ],
    initiatives: [
      "AI-powered experiences — predictive user interfaces, conversational experiences, intelligent workflows and automation-driven solutions.",
      "Enterprise brand consistency — design standards, reusable templates, governance frameworks and visual communication guidelines.",
      "Executive dashboards, digital products, capability decks and data visualizations that improve stakeholder engagement, accessibility and decision-making.",
      "Inclusive and ethical design — accessibility compliance, privacy-conscious experiences and equitable user journeys.",
      "Design thinking workshops and creative ideation sessions for enterprise campaigns, communication programs and employee engagement.",
    ],
    capabilities: ["User Research", "Journey Mapping", "Wireframing", "Prototyping", "A/B Testing", "Data Visualization", "Videos & Infographics", "Design Thinking Workshops"],
    relatedCategories: ["executive-decks", "infographics-dashboards", "newsletters-playbooks", "ux-designs", "motion-graphics"],
  },
  {
    slug: "apnaklub",
    company: "ApnaKlub",
    role: "Senior UX & Graphic Designer",
    start: "Feb 2022",
    end: "Mar 2023",
    summary:
      "Led a team of five designers delivering digital and print design, brand campaigns and product-launch creative across 15+ cities.",
    tags: ["Team Leadership", "Brand Campaigns", "UI & Customer Journeys", "Social Media", "Product Launches"],
    overview:
      "Led a multidisciplinary design team delivering high-quality digital and print solutions, brand campaigns and marketing initiatives, while improving user interfaces and customer journeys.",
    responsibilities: [
      "Led a multidisciplinary team of five designers to deliver high-quality digital and print design solutions.",
      "Improved user interfaces and customer journeys to enhance engagement and user adoption.",
      "Managed creative execution for product launches across 15+ cities.",
      "Established team development programs and upskilling initiatives to improve overall design capabilities.",
    ],
    achievements: [
      "Developed brand campaigns and marketing initiatives that improved click-through rates by 35% within six months.",
      "Executed strategic creative projects that contributed to a 12.5% increase in revenue.",
      "Spearheaded social media growth initiatives, increasing engagement by over 700%.",
    ],
    metrics: [
      { value: "+35%", label: "Click-through rate in 6 months" },
      { value: "+12.5%", label: "Revenue contribution" },
      { value: "700%+", label: "Social engagement" },
      { value: "15+", label: "Cities — product launches" },
    ],
    capabilities: ["Digital & Print Design", "Brand Campaigns", "UI & Customer Journeys", "Social Media", "Team Leadership"],
    relatedCategories: ["advertisement-campaigns", "social-media-posts", "application-banners", "push-notifications", "leaflet-designs"],
  },
  {
    slug: "e-gmat",
    company: "e-GMAT",
    role: "Senior Graphic Designer",
    start: "Feb 2020",
    end: "Jan 2022",
    summary:
      "Designed and optimised digital learning experiences using usability studies, A/B testing and motion graphics.",
    tags: ["Learning Experience", "A/B Testing", "Usability Testing", "Motion Graphics", "Responsive Web"],
    overview:
      "Designed and optimised digital learning experiences and marketing content, partnering with research teams on usability studies and using experimentation to improve performance.",
    responsibilities: [
      "Designed and optimized digital learning experiences.",
      "Collaborated with research teams to conduct usability studies and user testing for continuous product improvement.",
      "Implemented A/B testing strategies for content.",
      "Developed motion graphics and video content.",
      "Revamped website user experience by applying user research and responsive design principles.",
    ],
    achievements: [
      "Increased customer engagement from 17% to 42% through optimised digital learning experiences.",
      "Improved content CTR from 2.2% to 5.2% through A/B testing.",
      "Increased organic viewership by 60% with motion graphics and video content.",
      "Helped drive subscriber growth from 638 to 1,325 within one month through content optimization.",
      "Delivered a 40% increase in web traffic through a research-led website revamp.",
    ],
    metrics: [
      { value: "17% → 42%", label: "Customer engagement" },
      { value: "2.2% → 5.2%", label: "Content CTR" },
      { value: "+60%", label: "Organic viewership" },
      { value: "+40%", label: "Web traffic" },
    ],
    capabilities: ["User Research", "Usability Testing", "A/B Testing", "Motion Graphics", "Video Content", "Responsive Design"],
    relatedCategories: ["ux-designs", "motion-graphics", "thumbnails", "video-editing", "email-templates"],
  },
  {
    slug: "gmatwhiz",
    company: "GMATWhiz",
    role: "E-Learning Executive & Graphic Design",
    start: "Jul 2019",
    end: "Dec 2019",
    summary:
      "Created multimedia learning assets and instructional videos using the ADDIE instructional design framework.",
    tags: ["Instructional Design", "ADDIE", "Multimedia", "Process Design"],
    overview:
      "Created engaging multimedia learning assets, instructional videos and visual content, and improved team workflows and customer feedback processes.",
    responsibilities: [
      "Created engaging multimedia learning assets, instructional videos and visual content following the ADDIE instructional design framework.",
      "Developed data-driven presentations and communication frameworks to improve customer collaboration and reduce revision cycles.",
    ],
    achievements: [
      "Established design workflows and processes that improved team efficiency by 40%.",
      "Implemented customer feedback measurement systems that achieved a 90% satisfaction rate.",
    ],
    metrics: [
      { value: "+40%", label: "Team efficiency" },
      { value: "90%", label: "Customer satisfaction" },
    ],
    capabilities: ["ADDIE Framework", "Instructional Videos", "Multimedia Design", "Presentations", "Feedback Systems"],
    relatedCategories: ["motion-graphics", "video-editing", "executive-decks"],
  },
  {
    slug: "srastha-construction",
    company: "Srastha Construction Pvt. Ltd.",
    role: "3D Artist & Graphic Designer",
    start: "Jan 2014",
    end: "May 2018",
    summary:
      "Owned brand collaterals across print and digital and created 3D exterior and interior visualisations for customers.",
    tags: ["3D Visualization", "Brand Collateral", "Service Design", "Print & Digital"],
    overview:
      "Responsible for the company's brand collaterals and 3D visualisation, and introduced a customer process that made home customisation easier.",
    responsibilities: [
      "Formulated a system where customers could have 1:1 discussions with workers to facilitate customization.",
      "Owned the company's brand collaterals across print and digital.",
      "Designed 3D exterior and interior views for customers.",
    ],
    capabilities: ["3D Visualization", "Print Design", "Digital Collateral", "Customer Process Design"],
    relatedCategories: ["digital-artwork", "leaflet-designs"],
  },
];
