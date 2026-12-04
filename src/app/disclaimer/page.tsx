import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Disclaimer | Vimal Tech SEO Services",
  description:
    "Disclaimer for Vimal Tech SEO Services covering demonstration projects, search engine independence, and informational content.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]}
          />
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Disclaimer
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Vimal Tech SEO Services (https://seo.vimaltech.dev/)
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <strong>Verification Required Before Publication:</strong> Any
              business-specific legal entity identifiers or regional compliance
              disclosures must be verified prior to production launch.
            </div>
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                1. Demonstration Projects
              </h2>
              <p className="mt-2">
                Projects referenced in our Case Studies &amp; Demonstrations
                sections—including Alex Food Corner, ClinoraCare, Fitness Freak,
                Sports Club, and Foodaholic Bistro—are demonstration projects
                used to illustrate technical SEO analysis and architecture. They
                are not presented as third-party client testimonials or
                guaranteed performance outcomes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                2. Search Engine Independence
              </h2>
              <p className="mt-2">
                Vimal Tech SEO Services is an independent technical SEO service
                provider and is not affiliated with, endorsed by, or sponsored
                by Google or any other search engine provider.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                3. Informational Content Only
              </h2>
              <p className="mt-2">
                Articles, glossary definitions, and SEO checklists are provided
                for general educational purposes and do not constitute formal
                legal, financial, or regulatory advice. [Verified Legal Entity
                Name &amp; Contact Information — To Be Verified].
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
