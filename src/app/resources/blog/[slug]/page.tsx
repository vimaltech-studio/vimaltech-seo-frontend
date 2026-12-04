import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { blogArticles } from "@/data/resources";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested SEO article could not be found.",
      path: "/resources/blog",
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/resources/blog/${article.slug}`,
    type: "article",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = blogArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Blog", path: "/resources/blog" },
          { name: article.title, path: `/resources/blog/${article.slug}` },
        ])}
      />

      {/* Article Header */}
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Resources", href: "/resources" },
              { label: "Blog", href: "/resources/blog" },
              { label: article.category },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-block rounded border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-[var(--color-accent)] uppercase">
              {article.category}
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:leading-[1.2]">
              {article.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {article.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-800 pt-5 text-xs text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-[var(--color-accent)]" />
                <span>
                  {article.author} ({article.authorRole})
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[var(--color-accent)]" />
                <span>{article.publishedDate}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[var(--color-accent)]" />
                <span>{article.readingTime}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Body + Table of Contents + Related Service CTA */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Table of Contents & Service CTA */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-6">
                <h2 className="text-xs font-semibold tracking-wider text-[var(--color-text-main)] uppercase">
                  Table of Contents
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {article.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                      >
                        {idx + 1}. {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[var(--color-primary)] bg-[var(--color-navy)] p-6 text-white">
                <p className="text-xs font-semibold tracking-wider text-[var(--color-accent)] uppercase">
                  Related Service
                </p>
                <h2 className="mt-2 text-lg font-bold text-white">
                  Need Help With {article.category}?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  See how Vimal Tech applies these principles across technical
                  audits and optimization engagements.
                </p>
                <Link
                  href={article.relatedServiceHref}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] hover:text-white"
                >
                  <span>{article.relatedServiceLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>

            {/* Article Content */}
            <article className="space-y-10 lg:col-span-8">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id}>
                  <h2 className="text-2xl font-bold text-[var(--color-text-main)]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-light)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--color-text-main)]">
            Related Articles
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/resources/blog/${rel.slug}`}
                className="group rounded-lg border border-[var(--color-border)] bg-white p-6 transition-colors hover:border-[var(--color-primary)]"
              >
                <span className="inline-block rounded bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                  {rel.category}
                </span>
                <h3 className="mt-3 text-base font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-primary)]">
                  {rel.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)]">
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
