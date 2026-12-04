import type { Metadata } from "next";
import Link from "next/link";
import { Globe, Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ContactForm } from "@/components/forms/ContactForm";
import { buildPageMetadata, PARENT_SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Vimal Tech SEO Services | Discuss Your Website",
  description:
    "Get in touch with Vimal Tech SEO Services to discuss technical SEO, on-page optimization, local SEO, or e-commerce search architecture.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Contact Vimal Tech
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s Discuss Your Website&apos;s Search Visibility
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Share your website URL, target market, and SEO goals. We work with
              businesses across India, the United States, the United Kingdom,
              Canada, Australia, and other international markets.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Information */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-[var(--color-border)] bg-white p-7">
                <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                  Contact Information
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  Reach out for technical SEO consultations, website audits, or
                  ongoing search optimization partnerships.
                </p>

                <div className="mt-6 space-y-5 border-t border-[var(--color-border)] pt-6">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[var(--color-text-secondary)] uppercase">
                        Business Email
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[var(--color-text-main)]">
                        contact@vimaltech.dev
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[var(--color-text-secondary)] uppercase">
                        Markets Served
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--color-text-main)]">
                        India, United States, United Kingdom, Canada, Australia
                        &amp; International
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[var(--color-text-secondary)] uppercase">
                        Parent Organization
                      </p>
                      <a
                        href={PARENT_SITE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block text-sm font-medium text-[var(--color-primary)] hover:underline"
                      >
                        https://vimaltech.dev/
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[var(--color-border)] bg-white p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" />
                  <div>
                    <h3 className="text-sm font-bold text-[var(--color-text-main)]">
                      Looking for a Preliminary Audit?
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      If you want us to review your site&apos;s crawlability,
                      metadata, and technical observations first, use our
                      dedicated audit request form.
                    </p>
                    <Link
                      href="/free-seo-audit"
                      className="mt-3 inline-block text-xs font-semibold text-[var(--color-primary)] hover:underline"
                    >
                      Go to Free SEO Audit Request &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <div className="rounded-lg border border-[var(--color-border)] bg-white p-7 sm:p-8 lg:col-span-7">
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                Send an Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                Complete the details below to outline your project or SEO
                questions.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
