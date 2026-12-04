import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Info } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { FreeSeoAuditForm } from "@/components/forms/FreeSeoAuditForm";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Request a Free SEO Audit | Preliminary Website Review | Vimal Tech",
  description:
    "Request a preliminary SEO audit from Vimal Tech covering website accessibility, page metadata, heading structure, indexing, broken links, performance, mobile usability, and structured data.",
  path: "/free-seo-audit",
});

const reviewAreas = [
  {
    title: "Website Accessibility",
    detail: "HTTP status codes, robots.txt rules, and basic crawl access.",
  },
  {
    title: "Page Metadata",
    detail: "Title tags, meta descriptions, and canonical URL presence.",
  },
  {
    title: "Heading Structure",
    detail: "H1 usage and logical H2–H3 semantic hierarchy.",
  },
  {
    title: "Indexing Observations",
    detail: "XML sitemap availability and potential indexation blockers.",
  },
  {
    title: "Broken Links",
    detail: "404 navigation links and obvious redirect chain issues.",
  },
  {
    title: "Performance Observations",
    detail: "Initial load and Core Web Vitals surface observations.",
  },
  {
    title: "Mobile Usability",
    detail: "Responsive layout behavior across mobile viewports.",
  },
  {
    title: "Structured Data Observations",
    detail: "Presence and validity of Schema.org JSON-LD markup.",
  },
];

export default function FreeSeoAuditPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Request Free SEO Audit" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Preliminary Website Review
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Discover Opportunities to Improve Your Website&apos;s SEO.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Submit your website details to request a manual, preliminary SEO
              review focused on technical accessibility, on-page structure, and
              search readiness.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Potential Review Areas */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-[var(--color-border)] bg-white p-7">
                <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                  Potential Review Areas
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  Our preliminary review inspects foundational technical and
                  on-page signals on your key landing pages:
                </p>

                <ul className="mt-6 space-y-4">
                  {reviewAreas.map((area) => (
                    <li key={area.title} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-text-main)]">
                          {area.title}
                        </p>
                        <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                          {area.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-5">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                  <p className="text-xs leading-relaxed text-[var(--color-text-main)]">
                    <strong>Preliminary Review Notice:</strong> This is a
                    preliminary review request reviewed by our team—not an
                    instant automated scanner dump. Full multi-page diagnostics
                    are covered under our{" "}
                    <Link
                      href="/services/seo-audit"
                      className="font-semibold text-[var(--color-primary)] underline"
                    >
                      SEO Audit &amp; Consulting
                    </Link>{" "}
                    service.
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Audit Request Form */}
            <div className="rounded-lg border border-[var(--color-border)] bg-white p-7 sm:p-8 lg:col-span-7">
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                Audit Request Details
              </h2>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                Provide your website URL and target market so we can focus our
                preliminary observations.
              </p>
              <FreeSeoAuditForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
