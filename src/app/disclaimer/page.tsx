import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildPageMetadata, PARENT_SITE_URL } from "@/lib/seo";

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
                division of <strong>Vimal Tech</strong> (
                <a
                  href={PARENT_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-primary)] underline"
                >
                  https://vimaltech.dev/
                </a>
                ) and is not affiliated with, endorsed by, or sponsored by
                Google or any other search engine provider.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                3. Informational Content &amp; Business Details
              </h2>
              <p className="mt-2">
                Articles, glossary definitions, and SEO checklists are provided
                for general educational purposes and do not constitute formal
                legal, financial, or regulatory advice.
              </p>
              <div className="mt-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-5 text-sm text-[var(--color-text-main)]">
                <p className="font-semibold">Vimal Tech</p>
                <p className="mt-1 text-[var(--color-text-secondary)]">
                  MSME Registered Micro Enterprise &middot; Ministry of Micro,
                  Small and Medium Enterprises, Government of India
                </p>
                <p className="mt-1 text-[var(--color-text-secondary)]">
                  Udyam Registration Number:{" "}
                  <span className="font-mono">UDYAM-GJ-25-0089795</span>
                </p>
                <p className="mt-2">
                  Address: Virtual Office &middot; Valsad, Gujarat - India -
                  396001
                </p>
                <p className="mt-1">Email: seo@vimaltech.dev</p>
                <p className="mt-1">Mobile / WhatsApp: +91 9638 474047</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
