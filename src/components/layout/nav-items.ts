import { BriefcaseBusiness, House, LayoutGrid, Mail, type LucideIcon } from "lucide-react";

export type NavItem = { id: "home" | "experience" | "portfolio" | "contact"; label: string; href: string; icon: LucideIcon };

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "/#home", icon: House },
  { id: "experience", label: "Work Experience", href: "/#experience", icon: BriefcaseBusiness },
  { id: "portfolio", label: "My Portfolio", href: "/#portfolio", icon: LayoutGrid },
  { id: "contact", label: "Contact Me", href: "/#contact", icon: Mail },
];
