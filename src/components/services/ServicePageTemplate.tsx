import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { servicesData, type ServiceDetail } from "@/data/services";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/seo";

interface ServicePageTemplateProps {
  service: ServiceDetail;
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const path = `/services/${service.slug}`;
  const relatedServices = service.relatedSlugs
    .map((slug) => servicesData[slug])
    .filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          buildServiceSchema({
            name: service.name,
            description: service.metaDescription,
            path,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path },
          ]),
          buildFaqSchema(service.faqs),
        ]}
      />

      {/* 1. Dedicated Hero */}
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.name },
            ]}
          />
          <div className="max-w-3xl">
            <p className="inline-flex items-center rounded border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              {service.eyebrow}
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              {service.h1}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {service.heroSummary}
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
                href="/get-a-quote"
                className="inline-flex items-center justify-center rounded-md border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800/60"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Introduction */}
      <section className="border-b border-[var(--color-border)] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="Overview"
              title={service.introduction.heading}
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {service.introduction.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Common Customer Problems */}
      <section className="bg-[var(--color-bg-light)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Common Challenges"
            title={`Problems ${service.name} Resolves`}
            description="Issues we frequently uncover when auditing business websites."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.problems.map((problem) => (
              <div
                key={problem.title}
                className="rounded-lg border border-[var(--color-border)] bg-white p-6"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                  <div>
                    <h3 className="text-base font-bold text-[var(--color-text-main)]">
                      {problem.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services and Solutions */}
      <section className="border-y border-[var(--color-border)] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Scope of Work"
            title={`${service.name} Solutions We Provide`}
            description="Targeted improvements structured for clarity, crawlability, and search relevance."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.solutions.map((solution) => (
              <div
                key={solution.title}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-6"
              >
                <h3 className="text-base font-bold text-[var(--color-text-main)]">
                  {solution.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {solution.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Deliverables & 7. Benefits */}
      <section className="bg-[var(--color-bg-light)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="rounded-lg border border-[var(--color-border)] bg-white p-8 lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest text-[var(--color-primary)] uppercase">
                Deliverables
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[var(--color-text-main)]">
                What You Receive
              </h2>
              <ul className="mt-6 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                    <span className="text-[var(--color-text-main)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[var(--color-border)] bg-white p-8 lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest text-[var(--color-primary)] uppercase">
                Key Benefits
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[var(--color-text-main)]">
                Business &amp; Technical Impact
              </h2>
              <div className="mt-6 space-y-5">
                {service.benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="border-l-2 border-[var(--color-primary)] pl-4"
                  >
                    <h3 className="text-base font-bold text-[var(--color-text-main)]">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Implementation Methodology */}
      <section className="bg-[var(--color-navy)] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Implementation Methodology"
            title={`How We Execute ${service.name}`}
            dark
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.methodology.map((step) => (
              <div
                key={step.step}
                className="rounded-lg border border-slate-700/80 bg-[var(--color-navy-elevated)] p-6"
              >
                <span className="font-mono text-xs font-semibold text-[var(--color-accent)]">
                  PHASE {step.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Related Services */}
      <section className="border-b border-[var(--color-border)] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Related Capabilities"
            title="Complementary SEO Services"
          />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-6 transition-colors hover:border-[var(--color-primary)] hover:bg-white"
              >
                <h3 className="text-lg font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-primary)]">
                  {rel.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {rel.heroSummary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)]">
                  <span>Explore {rel.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Service FAQs */}
      <section className="bg-[var(--color-bg-light)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service FAQ"
            title={`Common Questions About ${service.name}`}
          />
          <div className="mt-8">
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* 10. CTA Section */}
      <CtaBanner
        title={`Need Help With ${service.name}?`}
        description="Request a preliminary website review or discuss your technical and organic growth goals with Vimal Tech."
      />
    </>
  );
}
