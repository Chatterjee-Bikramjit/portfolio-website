import { Icon } from "@/components/icons";
import type { IconName } from "@/content/types";
import { cn } from "@/lib/utils";

/** Generated cover artwork used when a category has no cover image yet. Decorative only. */
export function PlaceholderArt({ icon, seed = 0, className }: { icon: IconName; seed?: number; className?: string }) {
  const variants = [
    "from-[#222831] via-[#2f353d] to-[#393E46]",
    "from-[#00ADB5] via-[#0b9aa1] to-[#007a80]",
    "from-[#393E46] via-[#30363e] to-[#222831]",
  ];
  return (
    <div aria-hidden="true" className={cn("absolute inset-0 overflow-hidden bg-gradient-to-br", variants[seed % variants.length], className)}>
      <div className="absolute -top-10 -right-10 size-40 rounded-full border-[18px] border-white/10" />
      <div className="absolute -bottom-12 -left-8 size-36 rounded-[2rem] bg-white/[0.06] rotate-12" />
      <div className="absolute top-6 left-6 grid grid-cols-3 gap-1.5 opacity-40">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className="size-1.5 rounded-full bg-white" />
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-20 items-center justify-center rounded-3xl bg-white/10 text-white ring-1 ring-white/20 backdrop-blur-sm transition-transform duration-500 ease-out-soft group-hover:scale-110 group-hover:rotate-6 group-focus-visible:scale-110">
          <Icon name={icon} className="size-9" strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
}
