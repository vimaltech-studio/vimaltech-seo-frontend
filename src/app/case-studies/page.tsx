import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSearch, Info } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { demoCaseStudies } from "@/data/case-studies";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Case Studies & SEO Demonstrations | Vimal Tech SEO Services",
  description:
    "Explore Vimal Tech SEO demonstration projects across restaurant, healthcare, fitness, Vue.js, and modern JavaScript web builds.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Practical Analysis &amp; Demonstrations
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technical SEO Demonstrations &amp; Architecture Reviews
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Explore how Vimal Tech evaluates crawlability, rendering,
              structured data, and industry-specific SEO architecture across
              our demonstration web projects.
            </p>
            <div className="mt-6">
              <Link
                href="/case-studies/demo-audits"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                <FileSearch className="h-4 w-4" />
                <span>View Detailed Demo Audits</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clear Demonstration Notice */}
      <section className="border-b border-[var(--color-border)] bg-blue-50/70 py-5">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 sm:px-6 lg:px-8">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
          <p className="text-sm leading-relaxed text-[var(--color-text-main)]">
            <strong>Transparency Note:</strong> The projects below are Vimal
            Tech demonstration projects used to illustrate technical SEO
            methodology, rendering considerations, and structural analysis—not
            fabricated client success stories or invented ranking claims.
          </p>
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Demonstration Portfolio"
            title="SEO Architecture Across Demonstration Builds"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {demoCaseStudies.map((demo) => (
              <article
                key={demo.id}
                className="flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-white p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded border border-[var(--color-border)] bg-[var(--color-bg-light)] px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)] uppercase">
                      {demo.label}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-text-secondary)]">
                      {demo.stackContext}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-bold text-[var(--color-text-main)]">
                    {demo.projectName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">
                    {demo.topic}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {demo.summary}
                  </p>

                  <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                    <h3 className="text-xs font-semibold tracking-wider text-[var(--color-text-main)] uppercase">
                      Inspection Scope
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {demo.inspectionScope.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                  <Link
                    href={demo.relatedServiceHref}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)] hover:underline"
                  >
                    <span>{demo.relatedServiceLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/case-studies/demo-audits"
                    className="text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)]"
                  >
                    Read Audit Notes
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
