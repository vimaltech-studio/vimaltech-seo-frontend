import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { industriesList } from "@/data/industries";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries We Serve | Healthcare, Restaurants, Retail, Fitness & E-commerce SEO",
  description:
    "Industry-focused SEO solutions by Vimal Tech for healthcare clinics, restaurants, retail stores, fitness clubs, e-commerce catalogs, and professional services.",
  path: "/industries",
});

export default function IndustriesOverviewPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[{ label: "Home", href: "/" }, { label: "Industries" }]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Industries Served
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              SEO Solutions Tailored to Your Business Model
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Different industries face distinct technical and search challenges—from
              PDF menus and local clinic visibility to e-commerce faceted
              navigation and service-area architecture.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industry Directory"
            title="Explore Industry-Specific SEO Strategies"
            description="Review the technical challenges, search opportunities, and recommended optimization areas for each sector."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industriesList.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-white p-7 transition-colors hover:border-[var(--color-primary)]"
              >
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[var(--color-primary)] uppercase">
                    {industry.name}
                  </span>
                  <h2 className="mt-3 text-xl font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-primary)]">
                    {industry.h1}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {industry.heroSummary}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 border-t border-[var(--color-border)] pt-4 text-sm font-semibold text-[var(--color-primary)]">
                  <span>Explore {industry.name} SEO</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}

            <div className="flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-white p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--color-primary)] uppercase">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>B2B &amp; Consulting</span>
                </span>
                <h2 className="mt-3 text-xl font-bold text-[var(--color-text-main)]">
                  Professional Services &amp; Startups
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  We also partner with startups, software companies, and
                  professional service providers to build clean service-page
                  architecture, technical SEO foundations, and international
                  search visibility.
                </p>
              </div>
              <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
                >
                  <span>Discuss Your Industry</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
