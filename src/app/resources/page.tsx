import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckSquare, FileText } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { blogArticles } from "@/data/resources";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "SEO Resources, Blog, Glossary & Checklists | Vimal Tech",
  description:
    "Explore practical SEO articles, technical SEO glossary definitions, and actionable website optimization checklists from Vimal Tech.",
  path: "/resources",
});

const resourceSections = [
  {
    title: "SEO Knowledge Blog",
    description:
      "In-depth guides covering Technical SEO, On-Page SEO, Local SEO, E-commerce SEO, Keyword Research, and SEO Tools & Reporting.",
    href: "/resources/blog",
    cta: "Browse All Articles",
    icon: FileText,
  },
  {
    title: "SEO Glossary",
    description:
      "Clear, engineering-accurate definitions for canonical URLs, crawlability, Core Web Vitals, JSON-LD, SSR, and XML sitemaps.",
    href: "/resources/glossary",
    cta: "View SEO Glossary",
    icon: BookOpen,
  },
  {
    title: "SEO Checklists",
    description:
      "Structured checklists for technical foundations, on-page semantics, local readiness, and e-commerce stores.",
    href: "/resources/checklists",
    cta: "Open SEO Checklists",
    icon: CheckSquare,
  },
];

export default function ResourcesHubPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[{ label: "Home", href: "/" }, { label: "Resources" }]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Knowledge Hub
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              SEO Resources, Guides &amp; Technical References
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Educational resources designed to help business owners, marketers,
              and developers understand how search engines evaluate websites.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {resourceSections.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-white p-7 transition-colors hover:border-[var(--color-primary)]"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-bg-light)] text-[var(--color-primary)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-5 text-xl font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-primary)]">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)]">
                    <span>{item.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-border)] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Guides"
            title="Recent Articles From the Knowledge Hub"
          />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogArticles.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                href={`/resources/blog/${article.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-6 transition-colors hover:border-[var(--color-primary)] hover:bg-white"
              >
                <div>
                  <span className="inline-block rounded bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                    {article.category}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-primary)]">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {article.excerpt}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)]">
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
