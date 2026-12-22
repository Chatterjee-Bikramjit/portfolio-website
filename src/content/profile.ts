import type { IconName } from "./types";

/**
 * Home page content. All statements and numbers are taken from the resume.
 * Do not add metrics here unless they can be verified.
 */
export const hero = {
  greeting: "Hi, I'm",
  headline: ["Designing Experiences.", "Building Brands.", "Creating Impact."],
  intro:
    "Lead Designer with 12+ years of experience turning complex business ideas into intuitive digital experiences, compelling brand stories and executive communications — across healthcare, e-learning, FMCG and construction.",
  ctas: {
    work: "Explore My Work",
    resume: "Download Resume",
    connect: "Let's Connect",
  },
};

export const quickFacts: { label: string; value: string }[] = [
  { label: "Experience", value: "12+ years" },
  { label: "Current role", value: "Creative/UX Lead" },
  { label: "Company", value: "Carelon Global Solutions" },
  { label: "Industries", value: "Healthcare · E-learning · FMCG · Construction" },
];

export const about = {
  title: "About Me",
  paragraphs: [
    "I'm a results-driven Lead Designer who connects design, technology and business. My work spans UX/UI design, brand strategy, executive communications, digital marketing and visual storytelling.",
    "Today I serve as the single point of contact for Global CIO creative communications at Carelon Global Solutions, while leading UX strategy for enterprise initiatives — including AI-powered experiences such as predictive interfaces, conversational experiences and intelligent workflows.",
    "My background in visual design, motion and marketing lets me design the complete experience: from the first campaign touchpoint to the product interface, with user-centred, accessible and business-aligned outcomes.",
  ],
};

export const expertise: { title: string; description: string; icon: IconName }[] = [
  {
    title: "UX/UI Design & Digital Experiences",
    description: "Research, journey mapping, wireframing, prototyping and usability best practices for enterprise and consumer products.",
    icon: "MonitorSmartphone",
  },
  {
    title: "AI-Driven & Intelligent Experiences",
    description: "Predictive interfaces, conversational experiences, intelligent workflows and automation-driven solutions.",
    icon: "BrainCircuit",
  },
  {
    title: "Brand Transformation & Visual Identity",
    description: "Enterprise-wide brand consistency through design standards, reusable templates and governance frameworks.",
    icon: "PenTool",
  },
  {
    title: "Executive Communications & Presentations",
    description: "Executive presentations, capability decks, playbooks and dashboards for senior leadership.",
    icon: "Presentation",
  },
  {
    title: "Digital Marketing & Campaign Design",
    description: "Brand campaigns, social media growth and A/B-tested content that improve engagement and click-through.",
    icon: "Megaphone",
  },
  {
    title: "Creative Direction & Visual Storytelling",
    description: "Compelling narratives, infographics and data visualisation that support business transformation.",
    icon: "Compass",
  },
  {
    title: "Motion Graphics & Multimedia",
    description: "Motion graphics, instructional videos and multimedia learning assets that simplify complex ideas.",
    icon: "Clapperboard",
  },
];

/** How I work — a UX-led process that ties research to outcomes. */
export const process: { step: string; title: string; description: string; icon: IconName }[] = [
  { step: "01", title: "Discover", description: "Understand users and business goals through research, analytics and stakeholder conversations.", icon: "Eye" },
  { step: "02", title: "Define", description: "Map journeys, frame the problem and form hypotheses that can be validated.", icon: "Target" },
  { step: "03", title: "Design", description: "Wireframe, prototype and craft visual and motion design within consistent design systems.", icon: "Layers" },
  { step: "04", title: "Validate & Deliver", description: "Test with users, A/B test and measure performance to continuously optimise.", icon: "TrendingUp" },
];

/** Career highlights — verified numbers from the resume. */
export const highlights: { value: string; label: string; context: string }[] = [
  { value: "17% → 42%", label: "Customer engagement", context: "Digital learning experiences · e-GMAT" },
  { value: "2.2% → 5.2%", label: "Content CTR via A/B testing", context: "e-GMAT" },
  { value: "+35%", label: "Click-through rate in six months", context: "Brand campaigns · ApnaKlub" },
  { value: "+40%", label: "Web traffic", context: "Research-led website revamp · e-GMAT" },
  { value: "700%+", label: "Social media engagement", context: "Growth initiatives · ApnaKlub" },
  { value: "15+ cities", label: "Product launches", context: "Creative execution · ApnaKlub" },
];

export const tools: { group: string; items: string[] }[] = [
  { group: "Design & Prototyping", items: ["Figma", "Framer", "Miro"] },
  { group: "Visual & Motion", items: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Adobe Premiere Pro", "Camtasia", "Canva"] },
  { group: "AI & Productivity", items: ["Microsoft Copilot", "Devin", "Microsoft PowerPoint", "Microsoft Office"] },
];

export const sidebarSkills = [
  "UX/UI Design",
  "Design Thinking",
  "Design Systems",
  "Wireframing & Prototyping",
  "Brand Strategy",
  "Executive Communications",
  "Data Visualization",
  "Motion Graphics",
  "Digital Marketing",
  "Creative Leadership",
];

export const certifications = ["Google UX Certification", "Design Thinking & Innovation — IIT Delhi"];

export const education = ["B.Sc. in Graphic Design & Animation"];
