import {
  CheckCircle2,
  Code2,
  FileCode,
  Globe,
  Layers,
  Search,
  ShieldCheck,
} from "lucide-react";

const inspectionChecks = [
  {
    label: "Crawlability & Robots Directives",
    detail: "robots.txt & HTTP 200 status",
    status: "Verified",
    icon: Globe,
  },
  {
    label: "XML Sitemap & Canonicalization",
    detail: "Clean indexable URL hierarchy",
    status: "Configured",
    icon: Layers,
  },
  {
    label: "Semantic HTML & Heading Tree",
    detail: "Single H1 & logical H2–H3 flow",
    status: "Structured",
    icon: FileCode,
  },
  {
    label: "Schema.org JSON-LD Markup",
    detail: "Organization, Service & FAQPage",
    status: "Valid",
    icon: Code2,
  },
];

export function HeroAuditVisual() {
  return (
    <div
      aria-label="Technical SEO architecture inspection preview"
      className="rounded-lg border border-slate-700/80 bg-[var(--color-navy-elevated)] p-5 shadow-lg sm:p-6"
    >
      {/* Top window bar */}
      <div className="flex items-center justify-between border-b border-slate-700/70 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
          <span className="ml-2 font-mono text-xs text-slate-400">
            technical-seo-inspector
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--color-accent)]">
          <Search className="h-3 w-3" />
          <span>Crawl &amp; Index Review</span>
        </span>
      </div>

      {/* URL & architecture bar */}
      <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-slate-700/70 bg-[var(--color-navy)] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
          <span className="truncate font-mono text-xs text-slate-200">
            https://your-business-domain.com/
          </span>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-emerald-400">
          SSR / Indexable
        </span>
      </div>

      {/* Inspection Checklist */}
      <div className="mt-4 space-y-2.5">
        {inspectionChecks.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-between gap-3 rounded-md border border-slate-700/60 bg-[var(--color-navy)]/70 px-3.5 py-3"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded bg-slate-800 text-[var(--color-accent)]">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white sm:text-sm">
                    {item.label}
                  </p>
                  <p className="truncate font-mono text-[11px] text-slate-400">
                    {item.detail}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                <span>{item.status}</span>
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom technical tags */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-700/70 pt-4 font-mono text-[11px] text-slate-400">
        <span>Core Web Vitals</span>
        <span>•</span>
        <span>Internal Linking</span>
        <span>•</span>
        <span>Mobile Usability</span>
        <span>•</span>
        <span>Search Intent</span>
      </div>
    </div>
  );
}
