import Link from "next/link";
import { site } from "@/content/site";
import { currentYear } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6 lg:px-10">
        <p>
          © {currentYear()} {site.name}. All rights reserved.
        </p>
        <p className="flex gap-4">
          <Link href="/#home" className="hover:text-accent-ink">Back to top</Link>
          <a href={`mailto:${site.contact.email}`} className="hover:text-accent-ink">{site.contact.email}</a>
        </p>
      </div>
    </footer>
  );
}
