import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  dark?: boolean;
}

export function Breadcrumb({ items, dark = false }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className={
                    dark ? "h-3.5 w-3.5 text-slate-500" : "h-3.5 w-3.5 text-slate-400"
                  }
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={
                    dark
                      ? "text-slate-300 transition-colors hover:text-white"
                      : "text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    dark ? "text-[var(--color-accent)]" : "text-[var(--color-text-main)]"
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
