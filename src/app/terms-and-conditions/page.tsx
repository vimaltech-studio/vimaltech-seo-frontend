import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildPageMetadata, PARENT_SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions | Vimal Tech SEO Services",
  description:
    "Terms and Conditions for Vimal Tech SEO Services (https://seo.vimaltech.dev/), operating under Vimal Tech.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Terms and Conditions" },
            ]}
          />
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Vimal Tech SEO Services (https://seo.vimaltech.dev/) &bull; Effective
            Date: December 10, 2026
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2">
                By accessing <strong>https://seo.vimaltech.dev/</strong> (the
                SEO Services subdomain running under{" "}
                <a
                  href={PARENT_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-primary)] underline"
                >
                  https://vimaltech.dev/
                </a>
                ), you agree to these Terms and Conditions on behalf of
                yourself or your organization. These terms are effective as of
                December 10, 2026.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                2. Scope of Website Information
              </h2>
              <p className="mt-2">
                Information, checklists, glossary entries, and demonstration
                audits published on this website are provided for informational
                purposes. Specific SEO service deliverables, timelines, and
                commercial terms are governed by a separate written service
                agreement with Vimal Tech.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                3. No Guaranteed Search Rankings
              </h2>
              <p className="mt-2">
                Search engine algorithms and ranking factors are controlled by
                third-party search providers. While Vimal Tech applies technical
                and editorial best practices, no specific search ranking
                position or traffic volume is guaranteed.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                4. Intellectual Property &amp; Business Registration
              </h2>
              <p className="mt-2">
                All original content, technical illustrations, and structure on
                this website belong to <strong>Vimal Tech</strong> (MSME
                Registered Micro Enterprise under the Ministry of Micro, Small
                and Medium Enterprises, Government of India &bull; Udyam
                Registration Number:{" "}
                <span className="font-mono">UDYAM-GJ-25-0089795</span>) unless
                otherwise noted.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                5. Governing Law &amp; Contact
              </h2>
              <p className="mt-2">
                These terms are governed by the laws of India, with jurisdiction
                in Valsad, Gujarat, India. For questions regarding these terms,
                contact Vimal Tech SEO at{" "}
                <span className="font-medium text-[var(--color-text-main)]">
                  seo@vimaltech.dev
                </span>{" "}
                or{" "}
                <span className="font-medium text-[var(--color-text-main)]">
                  +91 9638 474047
                </span>{" "}
                (Virtual Office &middot; Valsad, Gujarat - India - 396001).
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
