import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions | Vimal Tech SEO Services",
  description:
    "Terms and Conditions framework for Vimal Tech SEO Services (https://seo.vimaltech.dev/).",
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
            Vimal Tech SEO Services (https://seo.vimaltech.dev/)
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <strong>Verification Required Before Publication:</strong>{" "}
              Bracketed legal details (governing jurisdiction, registered entity
              name, and effective date) must be reviewed and verified prior to
              production publication.
            </div>
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2">
                By accessing https://seo.vimaltech.dev/, you agree to these
                Terms and Conditions on behalf of yourself or your
                organization. Effective Date: [Effective Date — To Be Verified].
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
                agreement.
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
                4. Intellectual Property
              </h2>
              <p className="mt-2">
                All original content, technical illustrations, and structure on
                this website belong to Vimal Tech ([Verified Legal Entity Name])
                unless otherwise noted.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                5. Governing Law
              </h2>
              <p className="mt-2">
                These terms are governed by the laws of [Governing Jurisdiction
                — To Be Verified].
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
