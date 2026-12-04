import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { GetAQuoteForm } from "@/components/forms/GetAQuoteForm";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Get a Quote | SEO Services Proposal | Vimal Tech SEO Services",
  description:
    "Request a tailored SEO services quote from Vimal Tech based on your website scope, target market, and technical requirements.",
  path: "/get-a-quote",
});

export default function GetAQuotePage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[{ label: "Home", href: "/" }, { label: "Get a Quote" }]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Project Scoping &amp; Enquiry
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Request an SEO Services Quote
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Share your business information, website URL, target market, and
              required SEO services so we can prepare a clear scope of work.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-lg border border-[var(--color-border)] bg-white p-7">
                <h2 className="text-lg font-bold text-[var(--color-text-main)]">
                  How We Scope Engagements
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-[var(--color-text-secondary)]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                    <span>Website size, platform, and technical complexity</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                    <span>Target geographic markets and competition</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                    <span>One-time audit vs. ongoing implementation support</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-[var(--color-border)] bg-white p-7 sm:p-8 lg:col-span-8">
              <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                Project Requirements Form
              </h2>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                Select your required SEO services and outline your website
                architecture and goals.
              </p>
              <GetAQuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
