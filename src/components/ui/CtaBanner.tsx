import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  title = "Ready to Improve Your Website's Search Visibility?",
  description = "Let's understand your website, identify optimization opportunities and develop an SEO strategy aligned with your business goals.",
  primaryLabel = "Request Your SEO Audit",
  primaryHref = "/free-seo-audit",
  secondaryLabel = "Get a Quote",
  secondaryHref = "/get-a-quote",
}: CtaBannerProps) {
  return (
    <section className="bg-[var(--color-navy)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-800 bg-[var(--color-navy-elevated)] px-6 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Vimal Tech SEO Services
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {description}
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center rounded-md border border-slate-600 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800/60"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
