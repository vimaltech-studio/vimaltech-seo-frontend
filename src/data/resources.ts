export interface BlogArticle {
  slug: string;
  title: string;
  category:
    | "Technical SEO"
    | "On-Page SEO"
    | "Local SEO"
    | "E-commerce SEO"
    | "Keyword Research"
    | "SEO Tools and Reporting";
  excerpt: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readingTime: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
  }[];
}

export const blogCategories = [
  "Technical SEO",
  "On-Page SEO",
  "Local SEO",
  "E-commerce SEO",
  "Keyword Research",
  "SEO Tools and Reporting",
] as const;

export const blogArticles: BlogArticle[] = [
  {
    slug: "technical-seo-javascript-rendering",
    title: "How Search Engines Crawl and Index Modern JavaScript Websites",
    category: "Technical SEO",
    excerpt:
      "Understand server-side rendering, hydration, robots directives, and why initial HTML delivery matters for search visibility.",
    author: "Vimal Tech Engineering",
    authorRole: "Technical SEO Practice",
    publishedDate: "2026-11-12",
    readingTime: "6 min read",
    relatedServiceHref: "/services/technical-seo",
    relatedServiceLabel: "Explore Technical SEO Services",
    sections: [
      {
        id: "initial-html-response",
        heading: "Why Initial HTML Still Matters",
        paragraphs: [
          "Search engines have improved at executing JavaScript, yet rendering remains more resource-intensive than parsing plain HTML. When critical headings, navigation links, or canonical tags only appear after client-side scripts run, indexing can be delayed or incomplete.",
          "Using server-side rendering (SSR) or static generation ensures that the first HTTP 200 response already contains semantic HTML, unique title tags, and crawlable links.",
        ],
      },
      {
        id: "crawlable-navigation",
        heading: "Using Standard Links Over Click Handlers",
        paragraphs: [
          "Search crawlers discover pages by following standard anchor elements with valid href attributes. Replacing links with JavaScript-only button handlers can unintentionally hide entire sections of a web app from discovery.",
        ],
      },
      {
        id: "metadata-and-canonicals",
        heading: "Consistent Metadata & Canonical Tags",
        paragraphs: [
          "Every indexable route should output a unique title, meta description, and self-referencing canonical URL. This prevents parameter variations or trailing-slash differences from creating duplicate index entries.",
        ],
      },
    ],
  },
  {
    slug: "on-page-seo-heading-hierarchy",
    title: "Structuring Headings, Titles, and Internal Links for Clarity",
    category: "On-Page SEO",
    excerpt:
      "A practical guide to semantic HTML hierarchy, search intent alignment, and contextual internal linking.",
    author: "Vimal Tech Engineering",
    authorRole: "Technical SEO Practice",
    publishedDate: "2026-11-05",
    readingTime: "5 min read",
    relatedServiceHref: "/services/on-page-seo",
    relatedServiceLabel: "Explore On-Page SEO Services",
    sections: [
      {
        id: "semantic-headings",
        heading: "One Clear H1 and Logical Subheadings",
        paragraphs: [
          "Think of your heading structure as a document outline. A page should have a single descriptive H1 that states its core topic, followed by H2 sections and H3 subsections in sequential order.",
          "Avoid choosing heading levels purely for font size—use CSS classes for visual styling and keep HTML tags semantically accurate.",
        ],
      },
      {
        id: "contextual-internal-links",
        heading: "Descriptive Internal Anchor Text",
        paragraphs: [
          "Internal links help both users and search engines understand how pages relate. Using descriptive phrases such as 'Technical SEO Audit' instead of 'Click here' provides clear topical context.",
        ],
      },
    ],
  },
  {
    slug: "local-seo-visibility-signals",
    title: "Building Consistent Local Search Signals for Multi-Location Businesses",
    category: "Local SEO",
    excerpt:
      "Key steps for Google Business Profile alignment, NAP consistency, and location page structure.",
    author: "Vimal Tech Engineering",
    authorRole: "Technical SEO Practice",
    publishedDate: "2026-10-28",
    readingTime: "5 min read",
    relatedServiceHref: "/services/local-seo",
    relatedServiceLabel: "Explore Local SEO Services",
    sections: [
      {
        id: "nap-consistency",
        heading: "Standardizing Business Name, Address, and Phone",
        paragraphs: [
          "Search engines cross-reference your website against business directories and map profiles. Keeping your business name, street address, phone number, and operating hours identical everywhere strengthens local trust.",
        ],
      },
      {
        id: "location-pages",
        heading: "Dedicated Location & Service-Area Pages",
        paragraphs: [
          "If your business serves multiple neighborhoods or cities, create dedicated pages with genuine local details—such as directions, branch-specific services, and matching LocalBusiness structured data.",
        ],
      },
    ],
  },
  {
    slug: "ecommerce-seo-faceted-navigation",
    title: "Managing Faceted Navigation and Duplicate URLs in Online Stores",
    category: "E-commerce SEO",
    excerpt:
      "Learn how canonical tags, clean category trees, and product schema keep e-commerce catalogs indexable.",
    author: "Vimal Tech Engineering",
    authorRole: "Technical SEO Practice",
    publishedDate: "2026-10-19",
    readingTime: "6 min read",
    relatedServiceHref: "/services/ecommerce-seo",
    relatedServiceLabel: "Explore E-commerce SEO Services",
    sections: [
      {
        id: "faceted-url-explosion",
        heading: "Controlling Filter & Sort Parameters",
        paragraphs: [
          "Online stores rely on filters for price, color, size, and availability. Without canonicalization or parameter rules, each filter combination can generate a separate crawlable URL that dilutes crawl budget.",
        ],
      },
      {
        id: "product-schema",
        heading: "Accurate Product Structured Data",
        paragraphs: [
          "Product JSON-LD should reflect real, visible page data—such as product name, description, brand, SKU, and live availability—without adding fabricated review scores.",
        ],
      },
    ],
  },
  {
    slug: "keyword-research-search-intent-mapping",
    title: "Mapping Search Intent to Website Architecture Before Writing Content",
    category: "Keyword Research",
    excerpt:
      "How to group keywords by intent and assign clear target topics to each page without cannibalization.",
    author: "Vimal Tech Engineering",
    authorRole: "Technical SEO Practice",
    publishedDate: "2026-10-10",
    readingTime: "5 min read",
    relatedServiceHref: "/services/keyword-research",
    relatedServiceLabel: "Explore Keyword Research Services",
    sections: [
      {
        id: "intent-classification",
        heading: "Matching Page Type to Search Intent",
        paragraphs: [
          "Before creating a page, verify whether searchers expect an informational guide, a service overview, a local storefront, or a product category. Matching page format to intent is essential for relevance.",
        ],
      },
      {
        id: "preventing-cannibalization",
        heading: "One Primary Topic Cluster Per URL",
        paragraphs: [
          "Assigning each keyword cluster to a single primary URL prevents multiple pages on your own site from competing against one another.",
        ],
      },
    ],
  },
  {
    slug: "seo-tools-and-reporting-essentials",
    title: "Using Search Console and Technical Crawls for Honest SEO Reporting",
    category: "SEO Tools and Reporting",
    excerpt:
      "Focus on verifiable crawl health, index coverage, and search impression trends rather than vanity metrics.",
    author: "Vimal Tech Engineering",
    authorRole: "Technical SEO Practice",
    publishedDate: "2026-10-02",
    readingTime: "4 min read",
    relatedServiceHref: "/services/seo-audit",
    relatedServiceLabel: "Explore SEO Audit & Consulting",
    sections: [
      {
        id: "verifiable-diagnostics",
        heading: "Tracking Index Coverage and Crawl Errors",
        paragraphs: [
          "Reliable reporting starts with first-party data from Google Search Console—monitoring which pages are indexed, which are excluded, and whether sitemaps are processed cleanly.",
        ],
      },
      {
        id: "transparent-metrics",
        heading: "Measuring Real Search Visibility",
        paragraphs: [
          "Combining impressions, organic clicks, and Core Web Vitals observations gives business owners a grounded view of how technical improvements translate into search visibility.",
        ],
      },
    ],
  },
];

export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Canonical URL",
    category: "Technical SEO",
    definition:
      "An HTML link element (rel=\"canonical\") that tells search engines which URL is the authoritative primary version when similar or duplicate pages exist.",
  },
  {
    term: "Core Web Vitals",
    category: "Performance",
    definition:
      "A set of user-experience metrics measured by Google covering loading performance (LCP), interactivity (INP), and visual stability (CLS).",
  },
  {
    term: "Crawlability",
    category: "Technical SEO",
    definition:
      "How easily search engine bots can discover, access, and follow links across your website without hitting server errors or blocked paths.",
  },
  {
    term: "Faceted Navigation",
    category: "E-commerce SEO",
    definition:
      "Filter and sorting controls on category pages (such as size, price, or color) that must be managed carefully to avoid duplicate URL bloat.",
  },
  {
    term: "Indexing",
    category: "Technical SEO",
    definition:
      "The process by which a search engine parses a crawled page and stores it in its searchable database.",
  },
  {
    term: "JSON-LD Structured Data",
    category: "Technical SEO",
    definition:
      "A standardized Schema.org script format embedded in HTML to explicitly describe entities such as Organizations, Services, Products, and FAQs.",
  },
  {
    term: "Keyword Mapping",
    category: "Keyword Research",
    definition:
      "The practice of assigning specific keyword clusters and search intents to individual URLs across a website to prevent topic overlap.",
  },
  {
    term: "NAP Consistency",
    category: "Local SEO",
    definition:
      "Maintaining identical business Name, Address, and Phone number information across your website, Google Business Profile, and directories.",
  },
  {
    term: "robots.txt",
    category: "Technical SEO",
    definition:
      "A plain-text file at the root of a domain that provides crawling directives to search engine bots and references the XML sitemap.",
  },
  {
    term: "Search Intent",
    category: "On-Page SEO",
    definition:
      "The underlying goal behind a user's search query—typically informational, navigational, commercial, or transactional.",
  },
  {
    term: "Server-Side Rendering (SSR)",
    category: "Technical SEO",
    definition:
      "Generating full HTML on the server before sending it to the browser or search crawler, ensuring immediate content and metadata availability.",
  },
  {
    term: "XML Sitemap",
    category: "Technical SEO",
    definition:
      "A structured XML file listing the canonical, indexable URLs of a website to assist search engines with efficient discovery.",
  },
];

export interface ChecklistGroup {
  title: string;
  description: string;
  items: string[];
}

export const seoChecklists: ChecklistGroup[] = [
  {
    title: "Technical SEO Foundation Checklist",
    description:
      "Core infrastructure checks to verify crawlability, indexing, and clean URL delivery.",
    items: [
      "Verify robots.txt is accessible and does not block important CSS, JS, or public pages.",
      "Publish an accurate XML sitemap containing only canonical, HTTP 200 indexable URLs.",
      "Confirm every indexable page includes a self-referencing canonical URL.",
      "Eliminate redirect chains (301 -> 301) and fix internal 404 broken links.",
      "Ensure critical content and metadata render in the initial HTML response.",
      "Validate Core Web Vitals (LCP, INP, CLS) and mobile viewport responsiveness.",
    ],
  },
  {
    title: "On-Page SEO & Semantic HTML Checklist",
    description:
      "Page-level checks to ensure clear topic signaling and user readability.",
    items: [
      "Write a unique, descriptive title tag and meta description for every page.",
      "Use a single H1 heading per page followed by logical H2 and H3 subheadings.",
      "Align page copy with a clear primary keyword cluster and user search intent.",
      "Add descriptive alt text to all meaningful images.",
      "Include contextual internal links connecting related services, industries, and guides.",
    ],
  },
  {
    title: "Local SEO Readiness Checklist",
    description:
      "Essential checks for clinics, restaurants, retail stores, and regional businesses.",
    items: [
      "Verify Google Business Profile categories, hours, website URL, and service areas.",
      "Ensure Name, Address, and Phone (NAP) match across the footer, contact page, and profiles.",
      "Create dedicated HTML location or service-area pages rather than hiding details in PDFs.",
      "Implement accurate LocalBusiness JSON-LD structured data.",
    ],
  },
  {
    title: "E-commerce SEO Checklist",
    description:
      "Catalog and template checks for online stores.",
    items: [
      "Use canonical tags or parameter rules to prevent filter/sort URLs from bloating the index.",
      "Write unique category introductions and clear product specifications.",
      "Implement valid Product and BreadcrumbList JSON-LD structured data.",
      "Maintain clean handling and redirects for discontinued products.",
    ],
  },
];
