import { Globe, Mail } from "lucide-react";
import type { ComponentType } from "react";
import { BehanceIcon, DribbbleIcon, LinkedInIcon } from "@/components/icons";
import { site, socialLabels, type SocialKey } from "@/content/site";
import { cn } from "@/lib/utils";

const socialIcons: Record<SocialKey, ComponentType<{ className?: string }>> = {
  linkedin: LinkedInIcon,
  adobePortfolio: Globe,
  behance: BehanceIcon,
  dribbble: DribbbleIcon,
};

export const activeSocials = () =>
  (Object.keys(site.social) as SocialKey[])
    .filter((k) => site.social[k])
    .map((k) => ({ key: k, href: site.social[k] as string, label: socialLabels[k], Icon: socialIcons[k] }));

export function SocialLinks({ className, includeEmail = true }: { className?: string; includeEmail?: boolean }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {activeSocials().map(({ key, href, label, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            title={label}
            className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-ink transition-all duration-250 hover:-translate-y-0.5 hover:bg-accent hover:text-on-accent"
          >
            <Icon className="size-[18px]" />
          </a>
        </li>
      ))}
      {includeEmail && (
        <li>
          <a
            href={`mailto:${site.contact.email}`}
            aria-label={`Email ${site.contact.email}`}
            title="Email"
            className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-ink transition-all duration-250 hover:-translate-y-0.5 hover:bg-accent hover:text-on-accent"
          >
            <Mail className="size-[18px]" aria-hidden="true" />
          </a>
        </li>
      )}
    </ul>
  );
}
