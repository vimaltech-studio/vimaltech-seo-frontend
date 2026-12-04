import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Compass,
  Cpu,
  Dumbbell,
  FileSearch,
  FileText,
  Gauge,
  Globe,
  HeartPulse,
  Layers,
  MapPin,
  Search,
  Server,
  ShoppingBag,
  ShoppingCart,
  Store,
  Utensils,
} from "lucide-react";
import { HeroAuditVisual } from "@/components/visuals/HeroAuditVisual";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { homepageFaqs } from "@/data/faq";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Vimal Tech SEO Services | Technical SEO & Organic Growth",
  description:
    "Vimal Tech helps businesses improve their online presence through technical SEO, on-page optimization, local SEO and strategic website improvements.",
  path: "/",
});

const introductionPillars = [
  {
    title: "Technical Accessibility & Crawlability",
    description:
      "Ensuring search engine crawlers can reach, parse, and render your pages without server errors, redirect loops, or blocked resources.",
  },
  {
    title: "Clean Indexing & Website Architecture",
    description:
      "Structuring URLs, XML sitemaps, canonical tags, and internal links so search engines understand which pages matter most.",
  },
  {
    title: "Content Relevance & Search Intent",
    description:
      "Aligning page topics, headings, and structured information with what prospective customers are genuinely searching for.",
  },
  {
    title: "Sustainable Organic Search Visibility",
    description:
      "Building durable search foundations that support long-term discoverability across regional and international markets.",
  },
];

const homepageServices = [
  {
    title: "Technical SEO",
    description:
      "Crawlability, indexing, XML sitemaps, Core Web Vitals, JavaScript rendering, canonicals, and structured data architecture.",
    href: "/services/technical-seo",
    icon: Code2,
    featured: true,
    badge: "Core Specialization",
  },
  {
    title: "On-Page SEO",
    description:
      "Title optimization, meta descriptions, semantic heading hierarchy, keyword mapping, internal linking, and search intent alignment.",
    href: "/services/on-page-seo",
    icon: FileText,
    featured: false,
  },
  {
    title: "Local SEO",
    description:
      "Google Business Profile optimization, NAP consistency, local keyword targeting, location pages, and local schema markup.",
    href: "/services/local-seo",
    icon: MapPin,
    featured: false,
  },
  {
    title: "E-commerce SEO",
    description:
      "Product and category page optimization, product structured data, faceted navigation control, and duplicate URL resolution.",
    href: "/services/ecommerce-seo",
    icon: ShoppingCart,
    featured: false,
  },
  {
    title: "Keyword Research",
    description:
      "Search intent analysis, keyword discovery, topic grouping, competitor gap review, and structured keyword-to-page mapping.",
    href: "/services/keyword-research",
    icon: Search,
    featured: false,
  },
  {
    title: "SEO Audit & Consulting",
    description:
      "Comprehensive technical and on-page website audits paired with a prioritized, actionable SEO implementation roadmap.",
    href: "/services/seo-audit",
    icon: ClipboardCheck,
    featured: false,
  },
];

const differentiators = [
  {
    title: "Technical Understanding",
    description:
      "Grounded in software engineering, we understand how modern frameworks, HTML semantics, rendering pipelines, and server responses affect search engines.",
    icon: Cpu,
  },
  {
    title: "Structured SEO Audits",
    description:
      "Every engagement begins with systematic diagnostics covering crawlability, indexing, metadata, architecture, and performance observations.",
    icon: FileSearch,
  },
  {
    title: "Business-Focused Strategy",
    description:
      "We prioritize technical fixes and content improvements that align with your business model, target markets, and customer search intent.",
    icon: Compass,
  },
  {
    title: "Transparent Communication",
    description:
      "Clear documentation, honest expectations, and straightforward reporting—without vanity metrics or exaggerated promises.",
    icon: CheckCircle2,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Business Understanding",
    description:
      "We learn about your business, target markets, services or products, and current website platform.",
  },
  {
    step: "02",
    title: "SEO Audit & Analysis",
    description:
      "We inspect crawlability, indexing, site architecture, on-page elements, and technical performance.",
  },
  {
    step: "03",
    title: "Strategy & Prioritization",
    description:
      "Findings are organized into a clear, prioritized roadmap based on technical impact and business goals.",
  },
  {
    step: "04",
    title: "Optimization & Implementation",
    description:
      "Technical fixes, metadata refinements, schema markup, and content improvements are systematically applied.",
  },
  {
    step: "05",
    title: "Monitoring & Reporting",
    description:
      "We track indexation, crawl health, and organic visibility trends to guide ongoing refinements.",
  },
];

const homepageIndustries = [
  {
    name: "Healthcare",
    description:
      "Clinic, diagnostic, and healthcare platform SEO focused on trust, local discoverability, and clear service structure.",
    href: "/industries/healthcare",
    icon: HeartPulse,
  },
  {
    name: "Restaurants",
    description:
      "Local search visibility, menu indexing, location pages, and structured data for restaurants and hospitality.",
    href: "/industries/restaurants",
    icon: Utensils,
  },
  {
    name: "Retail",
    description:
      "Connecting physical and omnichannel retail stores with nearby shoppers searching for products and brands.",
    href: "/industries/retail",
    icon: Store,
  },
  {
    name: "Fitness",
    description:
      "Gyms, studios, and fitness clubs targeting local memberships, class schedules, and training programs.",
    href: "/industries/fitness",
    icon: Dumbbell,
  },
  {
    name: "E-commerce",
    description:
      "Scalable category architecture, product schema, crawl budget control, and clean URL structures for online stores.",
    href: "/industries/ecommerce",
    icon: ShoppingBag,
  },
  {
    name: "Professional Services",
    description:
      "Consultants, agencies, and B2B service providers building authority and qualified organic inquiries.",
    href: "/industries",
    icon: Briefcase,
  },
];

const demonstrationCards = [
  {
    label: "Demonstration Project",
    title: "Technical SEO Audits",
    description:
      "Diagnostic review of crawl paths, status codes, canonical directives, and metadata coverage on demonstration web applications.",
    focus: "ClinoraCare & Sports Club",
    icon: FileSearch,
  },
  {
    label: "Demonstration Project",
    title: "Website Optimization",
    description:
      "Structuring semantic headings, internal navigation, and mobile-first layouts for restaurant and fitness web builds.",
    focus: "Alex Food Corner & Fitness Freak",
    icon: Layers,
  },
  {
    label: "Demonstration Project",
    title: "Structured Data Implementation",
    description:
      "Implementing clean JSON-LD schemas for local businesses, services, and informational pages without fabricated ratings.",
    focus: "Foodaholic Bistro",
    icon: Code2,
  },
  {
    label: "Demonstration Project",
    title: "Search Indexing Analysis",
    description:
      "Evaluating JavaScript, Vue.js, and Flutter web rendering behavior to ensure critical content is accessible to search bots.",
    focus: "Modern JS & SPA Architecture",
    icon: Server,
  },
  {
    label: "Demonstration Project",
    title: "Website Performance Analysis",
    description:
      "Reviewing Core Web Vitals, asset loading, and layout stability to support both user experience and technical SEO health.",
    focus: "Cross-Device Performance",
    icon: Gauge,
  },
];

const knowledgeHubCards = [
  {
    category: "Technical SEO",
    title: "How Search Engines Crawl and Index Modern JavaScript Websites",
    description:
      "Understand server-side rendering, hydration, robots directives, and why initial HTML matters for search visibility.",
    href: "/resources/blog/technical-seo-javascript-rendering",
  },
  {
    category: "On-Page SEO",
    title: "Structuring Headings, Titles, and Internal Links for Clarity",
    description:
      "A practical guide to semantic HTML hierarchy, search intent alignment, and contextual internal linking.",
    href: "/resources/blog/on-page-seo-heading-hierarchy",
  },
  {
    category: "Local SEO",
    title: "Building Consistent Local Search Signals for Multi-Location Businesses",
    description:
      "Key steps for Google Business Profile alignment, NAP consistency, and location page structure.",
    href: "/resources/blog/local-seo-visibility-signals",
  },
  {
    category: "E-commerce SEO",
    title: "Managing Faceted Navigation and Duplicate URLs in Online Stores",
    description:
      "Learn how canonical tags, clean category trees, and product schema keep e-commerce catalogs indexable.",
    href: "/resources/blog/ecommerce-seo-faceted-navigation",
  },
  {
    category: "Keyword Research",
    title: "Mapping Search Intent to Website Architecture Before Writing Content",
    description:
      "How to group keywords by intent and assign clear target topics to each page without cannibalization.",
    href: "/resources/blog/keyword-research-search-intent-mapping",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(homepageFaqs)} />

      {/* Section 1: Hero */}
      <section className="bg-[var(--color-navy)] py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold tracking-widest text-[var(--color-accent)] uppercase">
                SEO &amp; ORGANIC GROWTH SERVICES
              </p>
              <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                Improve Your Search Visibility. Grow Your Business Organically.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Vimal Tech helps businesses improve their online presence
                through technical SEO, on-page optimization, local SEO and
                strategic website improvements.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/free-seo-audit"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
                >
                  <span>Request a Free SEO Audit</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-md border border-slate-600 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800/60"
                >
                  Explore Our Services
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-800 pt-6 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  <span>India, US, UK, Canada, Australia &amp; Global</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  <span>Technical SEO Specialization</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroAuditVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Introduction */}
      <section className="border-b border-[var(--color-border)] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Engineering-First Search"
                title="SEO That Goes Beyond Keywords"
                description="Effective search visibility depends on how well search engines can access, interpret, and trust your website—not just placing keywords on a page."
              />
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                At Vimal Tech SEO Services, we combine software engineering
                understanding with structured search optimization so your
                website performs reliably for both users and search crawlers.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {introductionPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-6"
                >
                  <h3 className="text-base font-semibold text-[var(--color-text-main)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: SEO Services */}
      <section className="bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Capabilities"
            title="SEO Services Designed for Sustainable Growth"
            description="Focused search engine optimization services structured around technical clarity, clean architecture, and measurable business relevance."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {homepageServices.map((service) => {
              const Icon = service.icon;
              if (service.featured) {
                return (
                  <div
                    key={service.title}
                    className="flex flex-col justify-between rounded-lg border-2 border-[var(--color-primary)] bg-[var(--color-navy)] p-7 text-white shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[var(--color-primary)] text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        {service.badge && (
                          <span className="rounded bg-blue-500/20 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[var(--color-accent)] uppercase">
                            {service.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-5 text-xl font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {service.description}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-slate-700/70 pt-4">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-white"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={service.title}
                  className="flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-white p-7 shadow-2xs"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-bg-light)] text-[var(--color-primary)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-[var(--color-text-main)]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-hover)]"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose Vimal Tech? */}
      <section className="border-y border-[var(--color-border)] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose Vimal Tech"
            title="Engineering Expertise Meets Search Optimization"
            description="We approach SEO with the discipline of web engineering—diagnosing root causes rather than applying surface-level checklists."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[var(--color-navy)] text-[var(--color-accent)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[var(--color-text-main)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Our SEO Process */}
      <section className="bg-[var(--color-navy)] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title="A Structured Approach to SEO"
            description="Every engagement follows a transparent five-stage workflow from initial discovery to ongoing technical monitoring."
            dark
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-lg border border-slate-700/80 bg-[var(--color-navy-elevated)] p-6"
              >
                <span className="font-mono text-xs font-semibold tracking-wider text-[var(--color-accent)]">
                  STEP {item.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Industries */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Industries Served"
              title="SEO Solutions for Different Business Needs"
              description="Tailored search architecture and optimization strategies for service businesses, local storefronts, and online platforms."
            />
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
            >
              <span>View All Industries</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homepageIndustries.map((industry) => {
              const Icon = industry.icon;
              return (
                <Link
                  key={industry.name}
                  href={industry.href}
                  className="group rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-6 transition-colors hover:border-[var(--color-primary)] hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] bg-white text-[var(--color-primary)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--color-text-secondary)] transition-colors group-hover:text-[var(--color-primary)]" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[var(--color-text-main)]">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {industry.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: SEO Insights & Demonstrations */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Technical Demonstrations"
              title="Practical SEO Analysis and Technical Demonstrations"
              description="Explore how Vimal Tech evaluates website architecture, structured data, rendering, and indexing across demonstration projects."
            />
            <Link
              href="/case-studies"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
            >
              <span>Explore Case Studies &amp; Demos</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {demonstrationCards.map((demo) => {
              const Icon = demo.icon;
              return (
                <div
                  key={demo.title}
                  className="flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded border border-[var(--color-border)] bg-[var(--color-bg-light)] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[var(--color-text-secondary)] uppercase">
                        {demo.label}
                      </span>
                      <Icon className="h-4 w-4 text-[var(--color-primary)]" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[var(--color-text-main)]">
                      {demo.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {demo.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-xs">
                    <span className="font-mono text-[var(--color-text-secondary)]">
                      {demo.focus}
                    </span>
                    <Link
                      href="/case-studies/demo-audits"
                      className="font-semibold text-[var(--color-primary)] hover:underline"
                    >
                      View Demo Audits
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Knowledge Hub */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Knowledge Hub"
              title="Insights to Help You Understand SEO"
              description="Practical articles covering technical SEO, on-page structure, local visibility, e-commerce architecture, and keyword strategy."
            />
            <Link
              href="/resources/blog"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
            >
              <span>Visit Knowledge Hub</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {knowledgeHubCards.map((post) => (
              <Link
                key={post.href}
                href={post.href}
                className="group flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-light)] p-6 transition-colors hover:border-[var(--color-primary)] hover:bg-white"
              >
                <div>
                  <span className="inline-block rounded bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                    {post.category}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[var(--color-text-main)] group-hover:text-[var(--color-primary)]">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {post.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)]">
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: FAQ */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-light)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Common Questions About SEO & Our Process"
            description="Clear answers on how we work, technical SEO capabilities, international markets, and timelines."
          />

          <div className="mt-10">
            <FaqAccordion items={homepageFaqs} numbered />
          </div>
        </div>
      </section>

      {/* Section 10: Final CTA */}
      <CtaBanner />
    </>
  );
}
