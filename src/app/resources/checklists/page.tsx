import type { Metadata } from "next";
import { CheckSquare } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { seoChecklists } from "@/data/resources";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "SEO Checklists | Technical, On-Page, Local & E-commerce | Vimal Tech",
  description:
    "Practical SEO checklists for verifying technical foundations, semantic HTML, local business signals, and e-commerce store architecture.",
  path: "/resources/checklists",
});

export default function ChecklistsPage() {
  return (
    <>
      <section className="bg-[var(--color-navy)] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Resources", href: "/resources" },
              { label: "SEO Checklists" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
              Practical Reference
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Website SEO Checklists
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Use these structured checklists to review your website&apos;s
              technical health, on-page clarity, local readiness, and online
              catalog setup.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Verification Lists"
            title="Core SEO Review Checklists"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {seoChecklists.map((group) => (
              <div
                key={group.title}
                className="rounded-lg border border-[var(--color-border)] bg-white p-7"
              >
                <h2 className="text-xl font-bold text-[var(--color-text-main)]">
                  {group.title}
                </h2>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  {group.description}
                </p>
                <ul className="mt-5 space-y-3 border-t border-[var(--color-border)] pt-5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-main)]"
                    >
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
