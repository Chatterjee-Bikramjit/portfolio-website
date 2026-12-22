import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "center",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
  align?: "center" | "left";
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={cn("mb-10 max-w-2xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      {eyebrow && <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-accent-ink uppercase">{eyebrow}</p>}
      <Tag id={id} className="text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </Tag>
      {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
      <span aria-hidden="true" className={cn("mt-5 block h-1 w-14 rounded-full bg-accent", align === "center" && "mx-auto")} />
    </div>
  );
}
