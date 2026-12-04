export interface ServiceDetail {
  slug: string;
  name: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  heroSummary: string;
  isFlagship?: boolean;
  introduction: {
    heading: string;
    paragraphs: string[];
  };
  problems: {
    title: string;
    description: string;
  }[];
  solutions: {
    title: string;
    description: string;
  }[];
  deliverables: string[];
  methodology: {
    step: string;
    title: string;
    description: string;
  }[];
  benefits: {
    title: string;
    description: string;
  }[];
  relatedSlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const servicesData: Record<string, ServiceDetail> = {
  "technical-seo": {
    slug: "technical-seo",
    name: "Technical SEO",
    eyebrow: "Flagship Service • Technical SEO",
    h1: "Technical SEO Services to Build a Search-Friendly Website",
    metaTitle: "Technical SEO Services | Crawlability, Indexing & Core Web Vitals",
    metaDescription:
      "Flagship Technical SEO services by Vimal Tech covering crawlability, indexing, XML sitemaps, robots.txt, canonical URLs, Core Web Vitals, JavaScript rendering, and structured data.",
    heroSummary:
      "We engineer clean crawl paths, reliable indexing, fast rendering, and structured data foundations so search engines can discover and understand your website without technical friction.",
    isFlagship: true,
    introduction: {
      heading: "Why Technical Foundations Determine Search Visibility",
      paragraphs: [
        "Even well-written content struggles to rank if search engines cannot crawl, render, or index your pages reliably. Modern websites built with JavaScript frameworks, dynamic routing, and layered templates often introduce hidden technical barriers.",
        "Technical SEO is Vimal Tech's core specialization. Approaching search optimization from a software engineering perspective, we diagnose server responses, rendering behavior, URL canonicalization, and structural markup to make your site fundamentally search-friendly.",
      ],
    },
    problems: [
      {
        title: "Pages Blocked or Ignored by Search Crawlers",
        description:
          "Misconfigured robots.txt rules, accidental noindex tags, or broken internal navigation prevent important pages from appearing in search results.",
      },
      {
        title: "Duplicate Content & Canonical Confusion",
        description:
          "Parameter URLs, trailing slash inconsistencies, and missing canonical tags split search signals across multiple versions of the same page.",
      },
      {
        title: "JavaScript Rendering & Hydration Gaps",
        description:
          "Client-side rendered React, Vue, or single-page applications can delay or obscure critical headings, links, and metadata from crawlers.",
      },
      {
        title: "Slow Core Web Vitals & Mobile Friction",
        description:
          "Unoptimized scripts, layout shifts, and heavy assets degrade page responsiveness and mobile usability.",
      },
    ],
    solutions: [
      {
        title: "Crawlability & Robots.txt Optimization",
        description:
          "Auditing server response codes, crawl paths, and robots.txt directives so search bots focus on valuable, indexable URLs.",
      },
      {
        title: "Indexing & XML Sitemap Architecture",
        description:
          "Cleaning index bloat, validating meta robots directives, and structuring dynamic XML sitemaps for accurate discovery.",
      },
      {
        title: "Canonical URLs, Redirects & Broken Links",
        description:
          "Resolving 404 errors, eliminating redirect chains, and implementing self-referencing and cross-page canonical tags.",
      },
      {
        title: "Core Web Vitals & Mobile Usability",
        description:
          "Diagnosing Largest Contentful Paint (LCP), Interaction to Next Paint (INP), Cumulative Layout Shift (CLS), and responsive viewport behavior.",
      },
      {
        title: "JavaScript Rendering & Framework SEO",
        description:
          "Ensuring Next.js, React, Vue.js, and modern web apps deliver semantic HTML and metadata in the initial server response.",
      },
      {
        title: "Structured Data & Website Architecture",
        description:
          "Designing shallow, logical URL hierarchies and implementing valid Schema.org JSON-LD markup for rich search understanding.",
      },
    ],
    deliverables: [
      "Complete Technical SEO Diagnostic Report",
      "Crawlability & Indexation Issue Matrix",
      "XML Sitemap & robots.txt Specification",
      "Canonicalization & Redirect Mapping Sheet",
      "Core Web Vitals & Mobile Usability Findings",
      "JavaScript Rendering & HTML Delivery Review",
      "JSON-LD Structured Data Implementation Guide",
      "Prioritized Engineering Action Plan",
    ],
    methodology: [
      {
        step: "01",
        title: "Full-Site Crawl & Server Inspection",
        description:
          "We inspect status codes, headers, robots.txt, sitemaps, and internal link graphs across your domain.",
      },
      {
        step: "02",
        title: "Rendering & Indexation Verification",
        description:
          "We compare raw HTML against rendered DOM output to verify how search engines see your content and metadata.",
      },
      {
        step: "03",
        title: "Architecture & Performance Blueprint",
        description:
          "We document exact fixes for canonicals, redirects, Core Web Vitals, and schema markup in developer-ready language.",
      },
      {
        step: "04",
        title: "Implementation & Validation",
        description:
          "After changes are deployed, we re-crawl and verify that every technical directive behaves as intended.",
      },
    ],
    benefits: [
      {
        title: "Reliable Search Engine Indexing",
        description:
          "Search engines spend crawl budget on your core pages instead of duplicate or broken URLs.",
      },
      {
        title: "Stronger Framework Performance",
        description:
          "Cleaner rendering and Core Web Vitals improvements benefit both organic search and real user experience.",
      },
      {
        title: "Future-Proof Site Architecture",
        description:
          "A sound technical foundation ensures new pages, services, or products inherit clean SEO structure.",
      },
    ],
    relatedSlugs: ["seo-audit", "on-page-seo", "ecommerce-seo"],
    faqs: [
      {
        question: "Do you work directly with our developers or codebase?",
        answer:
          "Yes. We can either provide developer-ready technical specifications or collaborate directly on Next.js, React, and modern web implementations.",
      },
      {
        question: "Can Technical SEO fix indexing issues on React or SPA websites?",
        answer:
          "Yes. We evaluate server-side rendering, static generation, metadata injection, and internal link tags so crawlers receive complete HTML.",
      },
      {
        question: "Is Technical SEO a one-time fix or ongoing?",
        answer:
          "Foundational fixes can be completed in a focused sprint, while growing websites benefit from periodic technical reviews during releases and redesigns.",
      },
    ],
  },
  "on-page-seo": {
    slug: "on-page-seo",
    name: "On-Page SEO",
    eyebrow: "Relevance & Structure • On-Page SEO",
    h1: "On-Page SEO Services to Improve Website Relevance",
    metaTitle: "On-Page SEO Services | Metadata, Headings & Search Intent",
    metaDescription:
      "On-Page SEO services by Vimal Tech covering title optimization, meta descriptions, heading hierarchy, keyword mapping, internal linking, and image optimization.",
    heroSummary:
      "We align every page's titles, headings, content structure, internal links, and media attributes with clear search intent so users and search engines immediately grasp your relevance.",
    introduction: {
      heading: "Making Every Page Clear to Search Engines and Visitors",
      paragraphs: [
        "On-page SEO bridges the gap between technical infrastructure and what visitors actually read. When page titles are vague, headings are out of order, or internal links lack context, search engines struggle to match your pages with relevant queries.",
        "We structure on-page elements methodically—combining semantic HTML, clear keyword mapping, and natural, informative copy so every service, category, or informational page serves a distinct purpose.",
      ],
    },
    problems: [
      {
        title: "Generic or Duplicate Page Titles & Meta Descriptions",
        description:
          "Missing or templated titles fail to communicate page value in search results and reduce click clarity.",
      },
      {
        title: "Broken Heading Hierarchy",
        description:
          "Multiple H1 tags, skipped heading levels, or headings used purely for visual styling confuse document structure.",
      },
      {
        title: "Keyword Cannibalization Across Pages",
        description:
          "Multiple pages targeting the same topic without clear differentiation dilute relevance.",
      },
      {
        title: "Weak Internal Linking & Unoptimized Images",
        description:
          "Orphaned pages, generic anchor text, and missing descriptive alt attributes limit contextual discovery.",
      },
    ],
    solutions: [
      {
        title: "Title Tag & Meta Description Optimization",
        description:
          "Crafting unique, accurate titles and meta descriptions tailored to each page's primary search intent.",
      },
      {
        title: "Semantic Heading Hierarchy",
        description:
          "Structuring a single clear H1 followed by logical H2 and H3 subheadings that outline the page topic cleanly.",
      },
      {
        title: "Content Optimization & Keyword Mapping",
        description:
          "Assigning distinct primary and secondary topics to each URL and refining copy for clarity and completeness.",
      },
      {
        title: "Contextual Internal Linking",
        description:
          "Connecting related service, industry, and resource pages with descriptive anchor text that reinforces site hierarchy.",
      },
      {
        title: "Image Optimization & Alt Text",
        description:
          "Improving image file sizing, descriptive filenames, and meaningful alt attributes for accessibility and image search.",
      },
      {
        title: "Search Intent Alignment",
        description:
          "Ensuring informational, commercial, and transactional pages match what searchers expect to find.",
      },
    ],
    deliverables: [
      "Page-by-Page Metadata & Title Matrix",
      "Heading Hierarchy & Semantic Structure Audit",
      "URL-to-Keyword Mapping Document",
      "Internal Linking Recommendations",
      "Image Alt Text & Media Optimization Checklist",
      "On-Page Content Improvement Briefs",
    ],
    methodology: [
      {
        step: "01",
        title: "Page Inventory & Intent Review",
        description:
          "We catalog your key landing pages and evaluate the search intent each page should satisfy.",
      },
      {
        step: "02",
        title: "Metadata & Structural Audit",
        description:
          "We review existing titles, descriptions, H1–H3 structure, internal links, and image attributes.",
      },
      {
        step: "03",
        title: "On-Page Optimization Plan",
        description:
          "We prepare page-specific recommendations for titles, headings, copy refinements, and internal links.",
      },
      {
        step: "04",
        title: "Verification & Consistency Check",
        description:
          "We verify updated HTML output and ensure no duplicate titles or broken internal links remain.",
      },
    ],
    benefits: [
      {
        title: "Clearer Topic Signals",
        description:
          "Search engines can accurately categorize each page and match it to relevant queries.",
      },
      {
        title: "Improved User Readability",
        description:
          "Structured headings and scannable sections help visitors find answers faster.",
      },
      {
        title: "Stronger Internal Authority Flow",
        description:
          "Thoughtful internal linking guides both crawlers and users toward high-priority pages.",
      },
    ],
    relatedSlugs: ["keyword-research", "content-seo", "technical-seo"],
    faqs: [
      {
        question: "Does On-Page SEO require rewriting our entire website?",
        answer:
          "Not necessarily. Often, refining titles, heading structure, internal links, and targeted sections on existing pages delivers significant clarity without a full rewrite.",
      },
      {
        question: "How does On-Page SEO differ from Technical SEO?",
        answer:
          "Technical SEO focuses on crawling, indexing, rendering, and site infrastructure, while On-Page SEO focuses on the content, HTML semantics, metadata, and internal links on individual pages.",
      },
    ],
  },
  "local-seo": {
    slug: "local-seo",
    name: "Local SEO",
    eyebrow: "Regional Visibility • Local SEO",
    h1: "Local SEO Services to Improve Business Visibility",
    metaTitle: "Local SEO Services | Google Business Profile & Location Optimization",
    metaDescription:
      "Local SEO services by Vimal Tech covering Google Business Profile optimization, NAP consistency, local keyword research, location pages, and local structured data.",
    heroSummary:
      "We help clinics, restaurants, retail stores, fitness clubs, and regional service providers appear accurately when nearby customers search for solutions.",
    introduction: {
      heading: "Connecting Local Searchers With Your Physical or Regional Presence",
      paragraphs: [
        "When customers search for services near them, search engines rely on consistent business details, location-specific website pages, and structured local signals to decide which businesses to surface.",
        "Our Local SEO approach aligns your website architecture with your Google Business Profile and regional directories, ensuring accurate business information across every touchpoint.",
      ],
    },
    problems: [
      {
        title: "Incomplete or Unoptimized Google Business Profile",
        description:
          "Missing categories, outdated hours, or unclear service descriptions limit local map and pack visibility.",
      },
      {
        title: "Inconsistent Business Information (NAP)",
        description:
          "Conflicting business names, addresses, or phone numbers across directories erode search engine trust.",
      },
      {
        title: "Weak Location Pages",
        description:
          "Single generic contact pages fail to target city, neighborhood, or regional service searches.",
      },
      {
        title: "Missing Local Structured Data",
        description:
          "Absence of LocalBusiness schema makes it harder for search engines to parse address, hours, and service areas.",
      },
    ],
    solutions: [
      {
        title: "Google Business Profile Optimization",
        description:
          "Structuring primary and secondary categories, services, business descriptions, and accurate location attributes.",
      },
      {
        title: "Business Information Consistency",
        description:
          "Auditing and standardizing Name, Address, and Phone (NAP) details across your website and key listings.",
      },
      {
        title: "Local Keyword Research",
        description:
          "Identifying city, neighborhood, and regional service queries that reflect real local customer intent.",
      },
      {
        title: "Location Page Optimization",
        description:
          "Designing dedicated, informative location and service-area pages with clear local context and directions.",
      },
      {
        title: "Local Structured Data",
        description:
          "Implementing accurate LocalBusiness JSON-LD markup for address, geo-coordinates, and opening hours.",
      },
      {
        title: "Local Search Monitoring",
        description:
          "Tracking local search impressions, map visibility trends, and location page indexation.",
      },
    ],
    deliverables: [
      "Google Business Profile Audit & Optimization Guide",
      "NAP Consistency & Citation Review",
      "Local Keyword & Service-Area Map",
      "Location Page Content & Structure Blueprint",
      "LocalBusiness JSON-LD Schema Specification",
      "Local Search Monitoring Checklist",
    ],
    methodology: [
      {
        step: "01",
        title: "Local Presence Audit",
        description:
          "We review your website, Google Business Profile, and existing local listings for accuracy and gaps.",
      },
      {
        step: "02",
        title: "Local Keyword & Area Mapping",
        description:
          "We map regional and city-level search terms to dedicated service and location pages.",
      },
      {
        step: "03",
        title: "On-Site & Schema Implementation",
        description:
          "We structure location pages, contact details, and LocalBusiness JSON-LD markup.",
      },
      {
        step: "04",
        title: "Ongoing Local Monitoring",
        description:
          "We monitor local impressions, profile accuracy, and search visibility across target areas.",
      },
    ],
    benefits: [
      {
        title: "Accurate Local Discovery",
        description:
          "Customers find verified hours, locations, and services directly in local search results.",
      },
      {
        title: "Stronger Regional Trust",
        description:
          "Consistent business details across your site and profiles reinforce credibility.",
      },
      {
        title: "Multi-Market Adaptability",
        description:
          "Works cleanly for single-location storefronts or businesses expanding across multiple cities.",
      },
    ],
    relatedSlugs: ["on-page-seo", "technical-seo", "seo-audit"],
    faqs: [
      {
        question: "Do I need a physical storefront for Local SEO?",
        answer:
          "Both storefront businesses (such as restaurants, clinics, and retail stores) and service-area businesses can benefit from structured local SEO and service-area pages.",
      },
      {
        question: "Do you create fake reviews or testimonials for Local SEO?",
        answer:
          "No. Vimal Tech strictly follows ethical, search-engine-compliant practices and never fabricates reviews, ratings, or listings.",
      },
    ],
  },
  "ecommerce-seo": {
    slug: "ecommerce-seo",
    name: "E-commerce SEO",
    eyebrow: "Online Store Architecture • E-commerce SEO",
    h1: "E-commerce SEO Services for Online Stores",
    metaTitle: "E-commerce SEO Services | Product, Category & Technical Store SEO",
    metaDescription:
      "E-commerce SEO services by Vimal Tech covering product page optimization, category structure, product structured data, faceted navigation, and duplicate URL control.",
    heroSummary:
      "We help online stores organize product catalogs, resolve duplicate URLs, control faceted navigation, and implement clean product structured data for sustainable organic product discovery.",
    introduction: {
      heading: "Solving the Structural Complexity of Online Storefronts",
      paragraphs: [
        "E-commerce websites face unique technical and content challenges that standard informational websites rarely encounter. Thousands of product variations, filter combinations, and seasonal inventory changes can quickly create duplicate URLs and wasted crawl budget.",
        "We help online stores build clean category hierarchies, descriptive product pages, and accurate Product schema markup so shoppers can find your catalog directly through organic search.",
      ],
    },
    problems: [
      {
        title: "Duplicate URLs from Filters & Variants",
        description:
          "Size, color, and sorting parameters generate thousands of near-identical URLs that dilute crawl focus.",
      },
      {
        title: "Thin Category & Product Descriptions",
        description:
          "Manufacturer-copied descriptions and empty category pages provide little unique value for search engines.",
      },
      {
        title: "Uncontrolled Faceted Navigation",
        description:
          "Every filter link being crawlable can overwhelm search bots and hide high-priority collection pages.",
      },
      {
        title: "Missing or Incomplete Product Schema",
        description:
          "Lack of valid Product JSON-LD prevents search engines from parsing pricing, availability, and brand attributes.",
      },
    ],
    solutions: [
      {
        title: "Category Page Optimization",
        description:
          "Structuring clear collection hierarchies, descriptive introductory copy, and logical breadcrumb navigation.",
      },
      {
        title: "Product Page Optimization",
        description:
          "Refining product titles, specifications, headings, and unique descriptions aligned with buyer search terms.",
      },
      {
        title: "Product Structured Data",
        description:
          "Implementing valid Product, Offer, and BreadcrumbList JSON-LD markup based on real catalog data.",
      },
      {
        title: "Product Image Optimization",
        description:
          "Ensuring clean image compression, descriptive filenames, and accurate alt text across product galleries.",
      },
      {
        title: "Duplicate URL & Faceted Navigation Control",
        description:
          "Applying canonical tags, parameter handling, and selective indexing rules for filter and sort URLs.",
      },
      {
        title: "Strategic Internal Linking",
        description:
          "Connecting related categories, guides, and flagship products to distribute authority cleanly.",
      },
    ],
    deliverables: [
      "E-commerce Crawl & Parameter Audit",
      "Category Taxonomy & URL Structure Blueprint",
      "Faceted Navigation & Canonicalization Rules",
      "Product & Category Page Optimization Templates",
      "Product JSON-LD Structured Data Specification",
      "Out-of-Stock & Discontinued Product Handling Guide",
    ],
    methodology: [
      {
        step: "01",
        title: "Catalog & Crawl Analysis",
        description:
          "We analyze how search engines crawl your categories, product pages, filters, and pagination.",
      },
      {
        step: "02",
        title: "Taxonomy & URL Cleanup",
        description:
          "We define canonical rules, clean category paths, and parameter controls to stop index bloat.",
      },
      {
        step: "03",
        title: "Product & Schema Enhancement",
        description:
          "We optimize category/product templates and implement accurate Product structured data.",
      },
      {
        step: "04",
        title: "Catalog Monitoring",
        description:
          "We track indexation across collections and products as inventory evolves.",
      },
    ],
    benefits: [
      {
        title: "Higher Category Visibility",
        description:
          "Well-structured collection pages capture broader commercial product searches.",
      },
      {
        title: "Efficient Crawl Budget Usage",
        description:
          "Search engines focus on real products and categories instead of infinite filter combinations.",
      },
      {
        title: "Scalable Store Templates",
        description:
          "Template-level improvements automatically benefit every new product added to your store.",
      },
    ],
    relatedSlugs: ["technical-seo", "keyword-research", "on-page-seo"],
    faqs: [
      {
        question: "Can you optimize custom-built React or Next.js e-commerce stores?",
        answer:
          "Yes. Custom headless storefronts benefit significantly from our technical SEO expertise in SSR, metadata routing, and structured data.",
      },
      {
        question: "How should out-of-stock products be handled for SEO?",
        answer:
          "Depending on whether the product is returning or permanently discontinued, we establish clear rules for keeping URLs live, suggesting alternatives, or redirecting cleanly.",
      },
    ],
  },
  "keyword-research": {
    slug: "keyword-research",
    name: "Keyword Research",
    eyebrow: "Search Demand Analysis • Keyword Research",
    h1: "Strategic Keyword Research for Better Search Targeting",
    metaTitle: "Strategic Keyword Research Services | Search Intent & Mapping",
    metaDescription:
      "Keyword research services by Vimal Tech covering keyword discovery, search intent analysis, keyword grouping, competitor analysis, and keyword-to-page mapping.",
    heroSummary:
      "We uncover how your target customers actually search, group opportunities by intent, and map every topic to a dedicated page in your website architecture.",
    introduction: {
      heading: "Building a Search Strategy Around Real Customer Intent",
      paragraphs: [
        "Targeting high-volume keywords without understanding user intent often brings visitors who leave immediately—or pits your pages against unrealistic competition. Effective keyword research is about precision and structure.",
        "We analyze search behavior across your target markets, separate informational queries from commercial service searches, and create an organized blueprint that guides both site architecture and content creation.",
      ],
    },
    problems: [
      {
        title: "Guessing What Customers Search For",
        description:
          "Using internal industry jargon instead of the exact phrases potential buyers type into search engines.",
      },
      {
        title: "Ignoring Search Intent",
        description:
          "Trying to rank a sales page for a query where searchers clearly want a guide or comparison.",
      },
      {
        title: "Overlapping Page Topics",
        description:
          "Publishing multiple pages around similar keywords without a master keyword map.",
      },
      {
        title: "Overlooking Long-Tail Opportunities",
        description:
          "Missing specific, high-intent queries where smaller or specialized businesses can build strong relevance.",
      },
    ],
    solutions: [
      {
        title: "Comprehensive Keyword Discovery",
        description:
          "Identifying core service terms, product phrases, and industry-specific queries relevant to your business.",
      },
      {
        title: "Search Intent Classification",
        description:
          "Categorizing queries into informational, navigational, commercial investigation, and transactional intent.",
      },
      {
        title: "Thematic Keyword Grouping",
        description:
          "Clustering related terms into cohesive topic groups that belong together on a single page.",
      },
      {
        title: "Competitor Gap Analysis",
        description:
          "Reviewing which relevant search topics competitors cover and where underserved opportunities exist.",
      },
      {
        title: "Keyword-to-Page Mapping",
        description:
          "Assigning primary and secondary keyword groups to existing URLs or planned new pages.",
      },
      {
        title: "Long-Tail Opportunity Identification",
        description:
          "Uncovering specific, problem-focused queries that attract well-qualified visitors.",
      },
    ],
    deliverables: [
      "Categorized Keyword Research Workbook",
      "Search Intent & Topic Cluster Breakdown",
      "Competitor Keyword Overlap Summary",
      "URL-to-Keyword Mapping Architecture",
      "New Page & Content Topic Recommendations",
    ],
    methodology: [
      {
        step: "01",
        title: "Business & Market Briefing",
        description:
          "We align on your core offerings, priority regions, and ideal customer profiles.",
      },
      {
        step: "02",
        title: "Discovery & Intent Analysis",
        description:
          "We gather candidate search terms and evaluate live search results to confirm user intent.",
      },
      {
        step: "03",
        title: "Clustering & Competitor Benchmarking",
        description:
          "We group terms logically and identify realistic opportunities across your market.",
      },
      {
        step: "04",
        title: "Page Mapping Delivery",
        description:
          "We map every cluster to your site navigation, service pages, or editorial calendar.",
      },
    ],
    benefits: [
      {
        title: "Zero Guesswork in Content Planning",
        description:
          "Every new page or update is backed by verified search demand and clear intent.",
      },
      {
        title: "Clean Site Architecture",
        description:
          "Keyword mapping prevents duplicate topics and strengthens your navigation structure.",
      },
      {
        title: "Better-Qualified Organic Visitors",
        description:
          "Targeting intent-matched and long-tail queries brings visitors closer to your actual offering.",
      },
    ],
    relatedSlugs: ["content-seo", "on-page-seo", "seo-audit"],
    faqs: [
      {
        question: "Can you research keywords for specific countries like the US, UK, or India?",
        answer:
          "Yes. We segment keyword research by target country and regional language variations so your targeting matches local search habits.",
      },
      {
        question: "What do we receive at the end of a Keyword Research engagement?",
        answer:
          "You receive a structured keyword map organized by topic cluster, search intent, and recommended target URLs on your website.",
      },
    ],
  },
  "content-seo": {
    slug: "content-seo",
    name: "Content SEO",
    eyebrow: "Editorial Architecture • Content SEO",
    h1: "Content SEO Services to Build Relevant Organic Visibility",
    metaTitle: "Content SEO Services | Topic Clusters, Content Audits & Briefs",
    metaDescription:
      "Content SEO services by Vimal Tech covering content audits, topic clusters, structured content briefs, content optimization, internal linking, and refresh planning.",
    heroSummary:
      "We help businesses plan, structure, and refine website content around topic clusters and search intent so every article and landing page strengthens overall domain relevance.",
    introduction: {
      heading: "Structured Content Built for Readers and Search Understanding",
      paragraphs: [
        "Publishing disconnected blog posts rarely builds lasting search visibility. Search engines reward websites that cover their core subjects thoroughly, logically, and clearly.",
        "Our Content SEO service connects keyword strategy with editorial execution—auditing existing pages, designing topic clusters, and creating detailed content briefs that eliminate guesswork.",
      ],
    },
    problems: [
      {
        title: "Disconnected Blog Posts Without Strategy",
        description:
          "Articles written without keyword mapping or internal links fail to support core service pages.",
      },
      {
        title: "Outdated or Thin Existing Pages",
        description:
          "Older pages lose relevance over time when they are never audited, consolidated, or refreshed.",
      },
      {
        title: "Lack of Topical Depth",
        description:
          "Covering a subject in a single shallow paragraph leaves important user questions unanswered.",
      },
      {
        title: "Unclear Writing Guidelines",
        description:
          "Writers without structured SEO briefs miss key subtopics, heading flow, and internal link targets.",
      },
    ],
    solutions: [
      {
        title: "Comprehensive Content Audits",
        description:
          "Evaluating existing pages to decide what to keep, update, merge, or prune for stronger site quality.",
      },
      {
        title: "Topic Cluster Architecture",
        description:
          "Organizing pillar pages and supporting articles around your core areas of expertise.",
      },
      {
        title: "Structured Content Briefs",
        description:
          "Providing clear outlines with target headings, user questions, semantic subtopics, and internal link targets.",
      },
      {
        title: "Existing Content Optimization",
        description:
          "Refining structure, clarity, and search alignment on pages that already have potential.",
      },
      {
        title: "Strategic Internal Linking",
        description:
          "Connecting informational guides to relevant service and industry pages naturally.",
      },
      {
        title: "Content Refresh Planning",
        description:
          "Scheduling periodic updates so key resources remain accurate and useful over time.",
      },
    ],
    deliverables: [
      "Existing Content Audit & Action Matrix",
      "Topic Cluster & Pillar Page Map",
      "Detailed SEO Content Briefs",
      "Content Refresh & Consolidation Plan",
      "Internal Linking Blueprint",
    ],
    methodology: [
      {
        step: "01",
        title: "Content Inventory & Audit",
        description:
          "We review your existing pages and identify thin, overlapping, or under-structured content.",
      },
      {
        step: "02",
        title: "Cluster & Pillar Planning",
        description:
          "We group core themes into hub-and-spoke topic clusters aligned with your services.",
      },
      {
        step: "03",
        title: "Brief Creation & Optimization",
        description:
          "We produce structured briefs and optimization recommendations for priority pages.",
      },
      {
        step: "04",
        title: "Internal Linking & Refresh Cadence",
        description:
          "We connect published assets into your broader site architecture and plan ongoing updates.",
      },
    ],
    benefits: [
      {
        title: "Cohesive Topical Authority",
        description:
          "Structured clusters demonstrate depth across your core business subjects.",
      },
      {
        title: "Stronger Support for Commercial Pages",
        description:
          "Informational resources guide readers naturally toward your service and audit offerings.",
      },
      {
        title: "Higher Value From Existing Assets",
        description:
          "Refreshing and consolidating existing pages often unlocks visibility faster than starting from scratch.",
      },
    ],
    relatedSlugs: ["keyword-research", "on-page-seo", "technical-seo"],
    faqs: [
      {
        question: "Do you provide content briefs for our in-house writers?",
        answer:
          "Yes. Our structured briefs give your subject-matter writers exact heading outlines, search intent notes, and internal link targets.",
      },
      {
        question: "Should we delete old blog posts or update them?",
        answer:
          "During a content audit, we evaluate each URL individually—recommending updates, consolidation into stronger pages, or clean removal with redirects where appropriate.",
      },
    ],
  },
  "seo-audit": {
    slug: "seo-audit",
    name: "SEO Audit & Consulting",
    eyebrow: "Diagnostics & Roadmap • SEO Audit & Consulting",
    h1: "Comprehensive Website SEO Audits and Consulting",
    metaTitle: "Website SEO Audit & Consulting | Technical & On-Page Diagnostics",
    metaDescription:
      "Comprehensive website SEO audits and consulting by Vimal Tech covering technical SEO, on-page structure, indexing analysis, keyword opportunities, and a prioritized SEO roadmap.",
    heroSummary:
      "Get a clear, engineering-grade diagnosis of your website's search health along with a prioritized roadmap built around your business goals.",
    introduction: {
      heading: "Clarity Before Implementation",
      paragraphs: [
        "Before investing in ongoing SEO work or a website redesign, you need an accurate picture of what is currently helping or holding back your search visibility.",
        "Our SEO Audit & Consulting service examines your website across technical infrastructure, on-page structure, indexing, keyword alignment, and competitor context—delivering a prioritized roadmap your team can act on immediately.",
      ],
    },
    problems: [
      {
        title: "Unclear Why Organic Visibility Has Stalled",
        description:
          "Without structured diagnostics, it is hard to tell whether issues stem from indexing, site speed, content, or architecture.",
      },
      {
        title: "Generic Automated Audit Exports",
        description:
          "Automated tools flag hundreds of low-impact warnings without distinguishing real blockers from noise.",
      },
      {
        title: "Pre-Launch or Redesign SEO Risks",
        description:
          "Launching a new site or migrating domains without an SEO consulting plan can cause sudden indexing drops.",
      },
      {
        title: "Lack of Prioritized Action Steps",
        description:
          "Teams need to know what to fix first based on effort and technical impact.",
      },
    ],
    solutions: [
      {
        title: "Technical SEO Audit",
        description:
          "Inspecting crawlability, status codes, robots.txt, sitemaps, canonicals, Core Web Vitals, and rendering.",
      },
      {
        title: "On-Page Audit",
        description:
          "Reviewing title tags, meta descriptions, heading hierarchy, internal links, and page-level clarity.",
      },
      {
        title: "Indexing Analysis",
        description:
          "Identifying excluded, duplicate, or orphaned URLs and verifying how search engines index key pages.",
      },
      {
        title: "Keyword Opportunities Review",
        description:
          "Pinpointing immediate targeting gaps and high-intent topics your site is not yet addressing.",
      },
      {
        title: "Competitor Analysis",
        description:
          "Benchmarking your site structure and search coverage against key organic competitors.",
      },
      {
        title: "Prioritized SEO Roadmap",
        description:
          "Delivering a phased, practical implementation plan ranked by priority and technical feasibility.",
      },
    ],
    deliverables: [
      "Executive SEO Audit Summary",
      "Technical & Indexing Findings Report",
      "On-Page & Content Structure Review",
      "Keyword & Competitor Gap Overview",
      "Prioritized 30/60/90-Day SEO Roadmap",
      "Walkthrough & Consulting Session",
    ],
    methodology: [
      {
        step: "01",
        title: "Website & Goal Intake",
        description:
          "We gather your domain, platform stack, target markets, and business priorities.",
      },
      {
        step: "02",
        title: "Multi-Layer Diagnostics",
        description:
          "We run technical crawls, manual HTML inspections, indexing checks, and content reviews.",
      },
      {
        step: "03",
        title: "Roadmap Prioritization",
        description:
          "We filter out noise and organize findings into critical fixes, structural upgrades, and growth opportunities.",
      },
      {
        step: "04",
        title: "Consulting Review",
        description:
          "We walk through the findings with your team so every recommendation is clear and actionable.",
      },
    ],
    benefits: [
      {
        title: "Human-Led Technical Judgment",
        description:
          "Every finding is reviewed by an engineer—not dumped raw from an automated scanner.",
      },
      {
        title: "Actionable Priorities",
        description:
          "Focus your time and engineering resources on changes that actually improve search accessibility.",
      },
      {
        title: "Flexible Execution",
        description:
          "Use the roadmap with your internal team or continue with Vimal Tech for implementation.",
      },
    ],
    relatedSlugs: ["technical-seo", "on-page-seo", "keyword-research"],
    faqs: [
      {
        question: "How is this different from the Free SEO Audit request?",
        answer:
          "The Free SEO Audit request provides a preliminary review of key observations, while our full SEO Audit & Consulting service delivers an in-depth, multi-layer diagnostic and prioritized implementation roadmap.",
      },
      {
        question: "Can you audit a staging site before launch?",
        answer:
          "Yes. Pre-launch SEO consulting helps catch broken links, missing metadata, and accidental noindex directives before your new site goes live.",
      },
    ],
  },
};

export const servicesList = Object.values(servicesData);
