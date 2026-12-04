import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { glossaryTerms } from "@/data/resources";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "SEO Glossary | Technical & Search Optimization Terms | Vimal Tech",
  description:
    "Clear definitions for essential SEO terms including Canonical URLs, Core Web Vitals, Crawlability, JSON-LD, SSR, and XML Sitemaps.",
  path: "/resources/glossary",
});

export default function GlossaryPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Resources", href: "/resources" },
              { label: "SEO Glossary" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Reference Guide
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              SEO Glossary
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Straightforward, technical definitions for the core concepts
              behind search engine crawling, indexing, and optimization.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Key Terminology"
            title="Essential Search Optimization Terms"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {glossaryTerms.map((item) => (
              <div
                key={item.term}
                className="rounded-lg border border-[var(--color-border)] bg-white p-6"
              >
                <span className="inline-block rounded bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-primary)] uppercase">
                  {item.category}
                </span>
                <h2 className="mt-3 text-lg font-bold text-[var(--color-text-main)]">
                  {item.term}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
