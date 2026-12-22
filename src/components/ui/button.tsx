import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[transform,background-color,box-shadow,color,border-color] duration-250 ease-out-soft disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-accent text-on-accent shadow-[0_6px_20px_-6px_rgb(0_173_181/0.6)] hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_24px_-6px_rgb(0_173_181/0.7)]",
        outline: "border border-line bg-surface text-heading hover:-translate-y-0.5 hover:border-accent hover:text-accent-ink",
        ghost: "text-heading hover:bg-accent-soft hover:text-accent-ink",
        subtle: "bg-accent-soft text-accent-ink hover:bg-accent hover:text-on-accent",
      },
      size: {
        sm: "min-h-9 px-4 text-sm",
        md: "px-6 text-sm",
        lg: "px-7 text-base",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
