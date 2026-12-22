import {
  Award, Bell, BookOpen, BrainCircuit, Building2, ChartColumn, Clapperboard, Compass, Eye, FileImage, FileText,
  Film, Gauge, GraduationCap, Layers, Lightbulb, Mails, Megaphone, MonitorSmartphone, MousePointerClick, Newspaper,
  Palette, PanelsTopLeft, PenTool, Presentation, Rocket, Share2, Sparkles, Target, TrendingUp, Users, Workflow,
  type LucideIcon, type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/types";

export const iconRegistry: Record<IconName, LucideIcon> = {
  Award, Bell, BookOpen, BrainCircuit, Building2, ChartColumn, Clapperboard, Compass, Eye, FileImage, FileText,
  Film, Gauge, GraduationCap, Layers, Lightbulb, Mails, Megaphone, MonitorSmartphone, MousePointerClick, Newspaper,
  Palette, PanelsTopLeft, PenTool, Presentation, Rocket, Share2, Sparkles, Target, TrendingUp, Users, Workflow,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = iconRegistry[name];
  return <Cmp aria-hidden="true" {...props} />;
}

type BrandProps = { className?: string };

export const LinkedInIcon = ({ className }: BrandProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

export const BehanceIcon = ({ className }: BrandProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
    <path d="M7.8 11.2c.9-.4 1.5-1.2 1.5-2.3C9.3 6.7 7.7 6 5.8 6H0v12h6c2.2 0 4-1 4-3.4 0-1.5-.8-2.9-2.2-3.4ZM2.7 8h2.6c1 0 1.7.3 1.7 1.3 0 .9-.7 1.3-1.6 1.3H2.7V8Zm2.8 8H2.7v-3.3h2.9c1.1 0 1.9.5 1.9 1.7 0 1.2-.9 1.6-2 1.6ZM21.7 13.4c0-2.8-1.6-5.1-4.6-5.1-2.9 0-4.8 2.2-4.8 5 0 3 1.8 5 4.8 5 2.2 0 3.7-1 4.4-3.2h-2.3c-.3.8-1.2 1.2-2 1.2-1.6 0-2.4-.9-2.4-2.5h6.9v-.4Zm-6.9-1.2c.1-1.3.9-2.2 2.2-2.2 1.4 0 2.1.8 2.2 2.2h-4.4ZM15 6.6h5.2V7.9H15V6.6Z" />
  </svg>
);

export const DribbbleIcon = ({ className }: BrandProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="10" />
    <path d="M8.6 2.6c3.6 4.4 5.7 9.9 6.8 18.6M2.2 10.6c6 .2 11.6-1 16.6-5.4M4.2 18.8c4.4-5 9.8-6.6 17.6-4.6" />
  </svg>
);
