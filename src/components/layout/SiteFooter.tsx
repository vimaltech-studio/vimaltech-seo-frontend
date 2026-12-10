import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PARENT_SITE_URL } from "@/lib/seo";

const footerGroups = [
  {
    title: "Services",
    links: [
      { label: "Technical SEO", href: "/services/technical-seo" },
      { label: "On-Page SEO", href: "/services/on-page-seo" },
      { label: "Local SEO", href: "/services/local-seo" },
      { label: "E-commerce SEO", href: "/services/ecommerce-seo" },
      { label: "SEO Audit", href: "/services/seo-audit" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Industries", href: "/industries" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/resources/blog" },
      { label: "SEO Glossary", href: "/resources/glossary" },
      { label: "SEO Checklists", href: "/resources/checklists" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border-dark)] bg-[var(--color-navy)] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/images/vimaltech-logo-dark.png"
                alt="Vimal Tech Logo"
                width={48}
                height={32}
                className="h-8 w-auto object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-[family-name:var(--font-montserrat)] text-base font-extrabold italic tracking-tight uppercase">
                  <span className="text-white">Vimal</span>{" "}
                  <span className="text-[#EF5A00]">Tech</span>
                </span>
                <span className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                  SEO Services
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Vimal Tech provides technology-driven SEO services focused on
              technical website optimization, search visibility and sustainable
              organic growth.
            </p>

            <p className="mt-4 text-xs font-medium tracking-wide text-slate-400">
              Search Visibility. Technical Excellence. Organic Growth.
            </p>

            <div className="mt-6">
              <a
                href={PARENT_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] transition-colors hover:text-white"
              >
                <span>Parent Website: vimaltech.dev</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-semibold tracking-wider text-white uppercase">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-300 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Vimal Tech SEO Services. A
            service division of{" "}
            <a
              href={PARENT_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 underline decoration-slate-600 underline-offset-4 hover:text-white"
            >
              Vimal Tech
            </a>
            .
          </p>
          <p>
            Serving India, United States, United Kingdom, Canada, Australia &amp;
            international markets.
          </p>
        </div>
      </div>
    </footer>
  );
}
