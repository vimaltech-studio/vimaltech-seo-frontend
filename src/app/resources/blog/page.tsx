import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { blogArticles, blogCategories } from "@/data/resources";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "SEO Blog & Knowledge Articles | Vimal Tech SEO Services",
  description:
    "Read technical SEO, on-page SEO, local SEO, e-commerce SEO, keyword research, and reporting articles from Vimal Tech.",
  path: "/resources/blog",
});

export default function BlogIndexPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Resources", href: "/resources" },
              { label: "Blog" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Editorial Knowledge Hub
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              SEO Insights &amp; Technical Guides
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Clear, practical guidance on search architecture, crawling,
              content structure, and organic growth.
            </p>
          </div>
        </div>
      </section>

      {/* Static Category Overview */}
      <section className="border-b border-[var(--color-border)] bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 sm:px-6 lg:px-8">
          <span className="mr-2 text-xs font-semibold tracking-wider text-[var(--color-text-secondary)] uppercase">
            Categories:
          </span>
          {blogCategories.map((category) => (
            <span
              key={category}
              className="rounded border border-[var(--color-border)] bg-[var(--color-bg-light)] px-3 py-1 text-xs font-medium text-[var(--color-text-main)]"
            >
              {category}
            </span>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="All Articles"
            title="Latest Guides Across All Six SEO Categories"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogArticles.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-white p-6"
              >
                <div>
                  <span className="inline-block rounded bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                    {article.category}
                  </span>
                  <h2 className="mt-4 text-lg font-bold text-[var(--color-text-main)]">
                    <Link
                      href={`/resources/blog/${article.slug}`}
                      className="hover:text-[var(--color-primary)]"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-secondary)]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{article.publishedDate}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{article.readingTime}</span>
                    </span>
                  </div>
                  <Link
                    href={`/resources/blog/${article.slug}`}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)] hover:underline"
                  >
                    <span>Read Full Article</span>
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
