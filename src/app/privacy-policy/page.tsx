import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Vimal Tech SEO Services",
  description:
    "Privacy Policy framework for Vimal Tech SEO Services (https://seo.vimaltech.dev/).",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Privacy Policy" },
            ]}
          />
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Privacy Policy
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
              Bracketed business-specific details below (such as registered
              legal entity name, physical business address, effective date, and
              designated privacy contact) must be verified and finalized prior
              to production launch.
            </div>
          </div>

          <div className="space-y-8 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                1. Overview
              </h2>
              <p className="mt-2">
                This Privacy Policy describes how Vimal Tech SEO Services
                (&quot;Vimal Tech&quot;, [Verified Legal Entity Name]) handles
                information collected through https://seo.vimaltech.dev/.
                Effective Date: [Effective Date — To Be Verified].
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                2. Information You Provide
              </h2>
              <p className="mt-2">
                When you submit an inquiry, request a preliminary SEO audit, or
                request a quote, we may collect contact and business details
                such as your name, business email address, business name,
                website URL, target country, and project notes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                3. How Information Is Used
              </h2>
              <p className="mt-2">
                Submitted information is used solely to review your website
                inquiry, prepare preliminary SEO observations or service
                proposals, and communicate with you regarding requested
                services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                4. Data Retention &amp; Security
              </h2>
              <p className="mt-2">
                [Data Retention Period &amp; Storage Jurisdiction — To Be
                Verified]. We apply reasonable technical and organizational
                measures to protect submitted inquiry information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                5. Contact for Privacy Inquiries
              </h2>
              <p className="mt-2">
                For privacy-related questions or data requests, contact: [Privacy
                Contact Email &amp; Registered Business Address — To Be
                Verified].
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
