import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value.startsWith("http") ? value : `https://${value}`);
    return !!url.hostname;
  } catch {
    return false;
  }
}

export function normalizeUrl(value: string): string {
  if (!value) return value;
  return value.startsWith("http") ? value : `https://${value}`;
}
