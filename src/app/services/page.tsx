import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { servicesList } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "SEO Services | Technical, On-Page, Local & E-commerce SEO",
  description:
    "Explore Vimal Tech SEO Services including Technical SEO, On-Page SEO, Local SEO, E-commerce SEO, Keyword Research, Content SEO, and Website SEO Audits.",
  path: "/services",
});

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Vimal Tech SEO Services
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technology-Driven SEO Services for Sustainable Organic Growth
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              From technical website architecture and JavaScript rendering to
              on-page structure, local search, and e-commerce catalogs—every
              service is grounded in engineering clarity.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service Directory"
            title="Specialized SEO Capabilities"
            description="Select a service area below to review common challenges, deliverables, methodology, and scope."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesList.map((service) => (
              <div
                key={service.slug}
                className={
                  service.isFlagship
                    ? "flex flex-col justify-between rounded-lg border-2 border-[var(--color-primary)] bg-[var(--color-navy)] p-7 text-white md:col-span-2 lg:col-span-3"
                    : "flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-white p-7"
                }
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={
                        service.isFlagship
                          ? "rounded bg-blue-500/20 px-2.5 py-1 text-xs font-semibold text-[var(--color-accent)] uppercase"
                          : "text-xs font-semibold tracking-wider text-[var(--color-primary)] uppercase"
                      }
                    >
                      {service.isFlagship
                        ? "Flagship Specialization"
                        : service.eyebrow}
                    </span>
                  </div>
                  <h2
                    className={
                      service.isFlagship
                        ? "mt-3 text-2xl font-bold text-white"
                        : "mt-3 text-xl font-bold text-[var(--color-text-main)]"
                    }
                  >
                    {service.name}
                  </h2>
                  <p
                    className={
                      service.isFlagship
                        ? "mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base"
                        : "mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                    }
                  >
                    {service.heroSummary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {service.deliverables.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm"
                      >
                        <CheckCircle2
                          className={
                            service.isFlagship
                              ? "mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                              : "mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                          }
                        />
                        <span
                          className={
                            service.isFlagship
                              ? "text-slate-200"
                              : "text-[var(--color-text-main)]"
                          }
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={
                    service.isFlagship
                      ? "mt-6 border-t border-slate-700/80 pt-5"
                      : "mt-6 border-t border-[var(--color-border)] pt-4"
                  }
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className={
                      service.isFlagship
                        ? "inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] hover:text-white"
                        : "inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
                    }
                  >
                    <span>Explore {service.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
