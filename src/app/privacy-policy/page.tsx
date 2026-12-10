import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildPageMetadata, PARENT_SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Vimal Tech SEO Services",
  description:
    "Privacy Policy for Vimal Tech SEO Services (https://seo.vimaltech.dev/), operating under Vimal Tech.",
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
                1. Overview &amp; Business Identity
              </h2>
              <p className="mt-2">
                This Privacy Policy describes how <strong>Vimal Tech</strong>{" "}
                (&quot;Vimal Tech&quot;, &quot;we&quot;, &quot;our&quot;)
                handles information collected through{" "}
                <strong>https://seo.vimaltech.dev/</strong>, which operates as
                the dedicated SEO Services subdomain under the parent website{" "}
                <a
                  href={PARENT_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-primary)] underline"
                >
                  https://vimaltech.dev/
                </a>
                . Vimal Tech is an MSME Registered Micro Enterprise under the
                Ministry of Micro, Small and Medium Enterprises, Government of
                India (Udyam Registration Number:{" "}
                <span className="font-mono">UDYAM-GJ-25-0089795</span>).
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
                services. We do not sell or rent your personal or business
                contact information to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                4. Data Retention &amp; Security
              </h2>
              <p className="mt-2">
                Inquiry and consultation details are retained only for as long
                as necessary to respond to your request, deliver agreed
                services, or satisfy applicable legal obligations in India. We
                apply reasonable technical and organizational measures to
                protect submitted inquiry information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                5. Contact for Privacy Inquiries
              </h2>
              <div className="mt-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-5 text-sm text-[var(--color-text-main)]">
                <p className="font-semibold">Vimal Tech</p>
                <p className="mt-1 text-[var(--color-text-secondary)]">
                  MSME Registered Micro Enterprise (Udyam:{" "}
                  <span className="font-mono">UDYAM-GJ-25-0089795</span>)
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
