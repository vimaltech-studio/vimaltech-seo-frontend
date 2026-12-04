import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle, Compass } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { type IndustryDetail } from "@/data/industries";
import { servicesData } from "@/data/services";
import { buildBreadcrumbSchema } from "@/lib/seo";

interface IndustryPageTemplateProps {
  industry: IndustryDetail;
}

export function IndustryPageTemplate({ industry }: IndustryPageTemplateProps) {
  const path = `/industries/${industry.slug}`;
  const relevantServices = industry.relevantServiceSlugs
    .map((slug) => servicesData[slug])
    .filter(Boolean);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.name, path },
        ])}
      />

      {/* Industry Hero */}
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Industries", href: "/industries" },
              { label: industry.name },
            ]}
          />
          <div className="max-w-3xl">
            <p className="inline-flex items-center rounded border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              {industry.eyebrow}
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              {industry.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {industry.heroSummary}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/free-seo-audit"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                <span>Request Free SEO Audit</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800/60"
              >
                Discuss Your Website
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industry-Specific Context */}
      <section className="border-b border-[var(--color-border)] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow={`${industry.name} Search Landscape`}
              title={industry.industryContext.heading}
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {industry.industryContext.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Challenges & Opportunities */}
      <section className="bg-[var(--color-bg-light)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Industry Challenges"
                title={`Common ${industry.name} SEO Bottlenecks`}
              />
              <div className="mt-8 space-y-4">
                {industry.challenges.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-[var(--color-border)] bg-white p-6"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                      <div>
                        <h3 className="text-base font-bold text-[var(--color-text-main)]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="SEO Opportunities"
                title={`Where ${industry.name} Websites Can Grow`}
              />
              <div className="mt-8 space-y-4">
                {industry.opportunities.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-[var(--color-border)] bg-white p-6"
                  >
                    <div className="flex items-start gap-3">
                      <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                      <div>
                        <h3 className="text-base font-bold text-[var(--color-text-main)]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Optimization Areas */}
      <section className="border-y border-[var(--color-border)] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Focus Areas"
            title={`Recommended Optimization Areas for ${industry.name}`}
          />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industry.optimizationAreas.map((area) => (
              <div
                key={area}
                className="flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                <span className="text-sm font-medium text-[var(--color-text-main)]">
                  {area}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Services */}
      <section className="bg-[var(--color-bg-light)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Recommended Services"
            title={`SEO Services for ${industry.name} Businesses`}
          />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relevantServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-lg border border-[var(--color-border)] bg-white p-6 transition-colors hover:border-[var(--color-primary)]"
              >
                <h3 className="text-lg font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-primary)]">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {service.heroSummary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)]">
                  <span>View Service Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        title={`Ready to Strengthen Your ${industry.name} Website's Search Visibility?`}
        description="Request a preliminary SEO review tailored to your website structure, target market, and business goals."
      />
    </>
  );
}
