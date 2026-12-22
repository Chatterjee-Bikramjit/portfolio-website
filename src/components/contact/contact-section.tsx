import { CalendarClock, Mail, MapPin } from "lucide-react";
import { activeSocials } from "@/components/social-links";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  const scheduling = site.contact.schedulingUrl;
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#222831] p-7 text-[#EEEEEE] shadow-card sm:p-10 dark:bg-surface">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-20 size-72 rounded-full bg-[radial-gradient(circle,rgb(0_173_181/0.35),transparent_65%)]" />
        <h3 className="font-display text-2xl font-semibold text-white">Let&apos;s build something meaningful</h3>
        <p className="mt-3 leading-relaxed text-[#D5D9DE]">
          Whether you&apos;re hiring, building a product, or need a creative partner for a brand or communication challenge — I&apos;d love to hear from you.
        </p>

        <ul className="mt-8 space-y-4">
          <li>
            <a href={`mailto:${site.contact.email}`} className="group flex items-center gap-4 rounded-2xl">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#00ADB5] text-[#222831]">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs tracking-wider text-[#C3C8CF] uppercase">Email</span>
                <span className="block text-sm font-medium [overflow-wrap:anywhere] text-white group-hover:text-[#3FD0D7] group-hover:underline sm:text-base">{site.contact.email}</span>
              </span>
            </a>
          </li>
          {activeSocials().map(({ key, href, label, Icon }) => (
            <li key={key}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white transition-colors group-hover:bg-[#00ADB5] group-hover:text-[#222831]">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs tracking-wider text-[#C3C8CF] uppercase">{label}</span>
                  <span className="block truncate font-medium text-white group-hover:text-[#3FD0D7] group-hover:underline">
                    {href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
          {site.location && (
            <li className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs tracking-wider text-[#C3C8CF] uppercase">Location</span>
                <span className="block font-medium text-white">{site.location}</span>
              </span>
            </li>
          )}
        </ul>

        <a
          href={scheduling || `mailto:${site.contact.email}?subject=${encodeURIComponent("Let's schedule a call")}`}
          {...(scheduling ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={cn(buttonVariants({ size: "lg" }), "relative mt-10")}
        >
          <CalendarClock aria-hidden="true" /> Schedule a Call
          {scheduling && <span className="sr-only">(opens in a new tab)</span>}
        </a>
      </div>

      <div className="rounded-[2rem] border border-line bg-surface p-7 shadow-card sm:p-10">
        <h3 className="font-display text-2xl font-semibold">Send a message</h3>
        <p className="mt-2 mb-6 text-muted">I usually respond within a couple of business days.</p>
        <ContactForm />
      </div>
    </div>
  );
}
