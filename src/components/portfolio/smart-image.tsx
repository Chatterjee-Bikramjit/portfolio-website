import Image from "next/image";
import type { ImageMedia } from "@/content/types";
import { cn, isUnoptimizedImage, withBase } from "@/lib/utils";

/** next/image wrapper: fills its (aspect-ratio) parent, skips optimisation for SVG/GIF so animation and vectors are preserved. */
export function SmartImage({ image, sizes, className, priority }: { image: ImageMedia; sizes: string; className?: string; priority?: boolean }) {
  return (
    <Image
      src={withBase(image.src)}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={isUnoptimizedImage(image.src)}
      className={cn("object-cover", className)}
    />
  );
}
