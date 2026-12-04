import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { demoCaseStudies } from "@/data/case-studies";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Demonstration SEO Audits | Vimal Tech SEO Services",
  description:
    "Detailed technical observations and recommended SEO actions across Vimal Tech demonstration projects including Alex Food Corner, ClinoraCare, Fitness Freak, Sports Club, and Foodaholic Bistro.",
  path: "/case-studies/demo-audits",
});

export default function DemoAuditsPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Case Studies", href: "/case-studies" },
              { label: "Demo Audits" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Demonstration Audit Breakdown
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technical SEO Demo Audits &amp; Framework Observations
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              A closer look at how our engineering-led audit process evaluates
              restaurant, healthcare, fitness, Vue.js, and JavaScript/Flutter
              web demonstrations.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--color-border)] bg-blue-50/70 py-5">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 sm:px-6 lg:px-8">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
          <p className="text-sm leading-relaxed text-[var(--color-text-main)]">
            <strong>Demonstration Label:</strong> All audits on this page are
            structured technical demonstrations conducted on internal Vimal Tech
            reference projects. No traffic, ranking, or revenue claims are
            represented.
          </p>
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Audit Walkthroughs"
            title="Observations & Recommended Actions"
          />

          <div className="mt-10 space-y-8">
            {demoCaseStudies.map((demo, index) => (
              <article
                key={demo.id}
                className="rounded-lg border border-[var(--color-border)] bg-white p-7 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-4">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[var(--color-primary)]">
                      DEMO AUDIT {String(index + 1).padStart(2, "0")} •{" "}
                      {demo.label.toUpperCase()}
                    </span>
                    <h2 className="mt-1 text-2xl font-bold text-[var(--color-text-main)]">
                      {demo.projectName} — {demo.topic}
                    </h2>
                  </div>
                  <span className="rounded border border-[var(--color-border)] bg-[var(--color-bg-light)] px-3 py-1 font-mono text-xs text-[var(--color-text-secondary)]">
                    {demo.stackContext}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {demo.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-light)] p-5">
                    <h3 className="text-xs font-semibold tracking-wider text-[var(--color-text-main)] uppercase">
                      Technical Observations
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {demo.technicalObservations.map((obs) => (
                        <li
                          key={obs}
                          className="text-sm leading-relaxed text-[var(--color-text-secondary)]"
                        >
                          • {obs}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-light)] p-5">
                    <h3 className="text-xs font-semibold tracking-wider text-[var(--color-text-main)] uppercase">
                      Recommended Implementation Actions
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {demo.recommendedActions.map((action) => (
                        <li
                          key={action}
                          className="flex items-start gap-2 text-sm leading-relaxed text-[var(--color-text-main)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <Link
                    href={demo.relatedServiceHref}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline"
                  >
                    <span>Explore {demo.relatedServiceLabel}</span>
                    <ArrowRight className="h-4 w-4" />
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
