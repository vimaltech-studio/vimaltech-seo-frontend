import { cn } from "@/lib/cn";

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isValidWebsiteUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      parsed.hostname.includes(".")
    );
  } catch {
    return false;
  }
}

export function getFieldClassName(hasError: boolean): string {
  return cn(
    "mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[var(--color-text-main)] placeholder:text-slate-400 transition-colors focus:outline-none focus-visible:ring-2",
    hasError
      ? "border-red-500 focus:border-red-600 focus-visible:ring-red-200"
      : "border-[var(--color-border)] focus:border-[var(--color-primary)] focus-visible:ring-blue-100"
  );
}
