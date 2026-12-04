import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Compass, Cpu, FileSearch, Globe } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { buildPageMetadata, PARENT_SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Vimal Tech SEO Services | Engineering-Led Search Optimization",
  description:
    "Learn about Vimal Tech SEO Services, our software engineering background, technical SEO positioning, and structured optimization methodology.",
  path: "/about",
});

const methodologyPillars = [
  {
    title: "Engineering-First Diagnostics",
    description:
      "We inspect HTML output, rendering behavior, server headers, canonicals, and site architecture before recommending content or link changes.",
    icon: Cpu,
  },
  {
    title: "Structured Prioritization",
    description:
      "Recommendations are organized by technical impact and business relevance so teams know what to address first.",
    icon: FileSearch,
  },
  {
    title: "Sustainable, Ethical Practices",
    description:
      "We follow search engine guidelines strictly—never relying on fabricated reviews, manipulative shortcuts, or vanity reporting.",
    icon: Compass,
  },
  {
    title: "International Readiness",
    description:
      "We support businesses operating across India, the United States, the United Kingdom, Canada, Australia, and other global markets.",
    icon: Globe,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              About Vimal Tech SEO Services
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technology-Driven SEO Grounded in Software Engineering
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Vimal Tech SEO Services is the specialized search optimization
              division of{" "}
              <a
                href={PARENT_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-accent)] underline underline-offset-4 hover:text-white"
              >
                Vimal Tech
              </a>
              , helping businesses improve organic visibility through technical
              excellence and structured website improvements.
            </p>
          </div>
        </div>
      </section>

      {/* Vimal Tech & Founder Introduction */}
      <section className="border-b border-[var(--color-border)] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <SectionHeading
                eyebrow="Our Background"
                title="Why Vimal Tech Focuses on Technical SEO"
              />
              <p className="text-base leading-relaxed text-[var(--color-text-secondary)]">
                Many businesses invest in websites that look polished to human
                visitors yet remain difficult for search engines to crawl,
                render, or interpret. Missing canonicals, broken heading
                hierarchies, slow assets, and client-side rendering gaps quietly
                hold back organic growth.
              </p>
              <p className="text-base leading-relaxed text-[var(--color-text-secondary)]">
                With a background rooted in software engineering and modern web
                development, Vimal Tech approaches SEO from the inside out. Rather
                than acting as a generic digital marketing agency, we focus on
                the technical architecture, semantic structure, and search
                clarity that make websites dependable over the long term.
              </p>
            </div>

            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-7 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--color-navy)] text-[var(--color-accent)]">
                  <Code2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[var(--color-primary)] uppercase">
                    Founder &amp; Practice Lead
                  </p>
                  <h2 className="text-lg font-bold text-[var(--color-text-main)]">
                    Vimal Tech Engineering Practice
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Founded within Vimal Tech, our SEO practice bridges the gap
                between web engineering and search strategy. Having built and
                analyzed web applications across React, Next.js, Vue.js, and
                full-stack architectures, we translate search engine
                requirements directly into clean, maintainable technical
                improvements.
              </p>
              <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline"
                >
                  <span>Connect With Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Approach & Methodology */}
      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Methodology"
            title="How We Approach Every SEO Engagement"
            description="A disciplined, transparent process built around real technical diagnostics and clear communication."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {methodologyPillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-[var(--color-border)] bg-white p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[var(--color-navy)] text-[var(--color-accent)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[var(--color-text-main)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want to Discuss Your Website's Technical SEO?"
        description="Reach out via our Contact page or request a preliminary Free SEO Audit to review optimization opportunities."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Request Free SEO Audit"
        secondaryHref="/free-seo-audit"
      />
    </>
  );
}
