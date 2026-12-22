import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const isUnoptimizedImage = (src: string) => /\.(svg|gif)(\?.*)?$/i.test(src);

export const currentYear = () => new Date().getFullYear();
