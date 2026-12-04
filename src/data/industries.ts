export interface IndustryDetail {
  slug: string;
  name: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  heroSummary: string;
  challenges: {
    title: string;
    description: string;
  }[];
  opportunities: {
    title: string;
    description: string;
  }[];
  optimizationAreas: string[];
  industryContext: {
    heading: string;
    paragraphs: string[];
  };
  relevantServiceSlugs: string[];
}

export const industriesData: Record<string, IndustryDetail> = {
  healthcare: {
    slug: "healthcare",
    name: "Healthcare",
    eyebrow: "Healthcare SEO • Clinics, Diagnostics & Care Platforms",
    h1: "SEO Services for Healthcare Clinics and Medical Platforms",
    metaTitle: "Healthcare SEO Services | Clinics, Doctors & Medical Websites",
    metaDescription:
      "Technical and local SEO services for clinics, diagnostic centers, and healthcare websites focused on patient trust, local visibility, and clear medical service pages.",
    heroSummary:
      "We help clinics, specialty practices, and healthcare platforms structure treatment pages, local profiles, and technical foundations so patients can find accurate medical services.",
    challenges: [
      {
        title: "High Trust & Accuracy Expectations",
        description:
          "Patients and search engines expect clear, authoritative medical service pages with transparent practitioner details, clinic hours, and verified contact information.",
      },
      {
        title: "Fragmented Department & Location Pages",
        description:
          "Multi-specialty clinics often bury departments, doctors, and branch locations inside PDFs or poorly linked pages that crawlers struggle to index.",
      },
      {
        title: "Appointment Portal & JS Rendering Issues",
        description:
          "Embedded booking widgets and client-side physician directories can hide vital clinic information from initial HTML crawls.",
      },
    ],
    opportunities: [
      {
        title: "Dedicated Treatment & Specialty Pages",
        description:
          "Structuring clear, patient-friendly pages for each specialty, diagnostic service, and consultation type.",
      },
      {
        title: "Local Clinic & Map Visibility",
        description:
          "Aligning clinic location pages with Google Business Profile categories, directions, and appointment links.",
      },
      {
        title: "MedicalOrganization & Physician Schema",
        description:
          "Implementing clean structured data for clinic locations, specialties, and operating hours without fabricated review markup.",
      },
    ],
    optimizationAreas: [
      "Specialty & treatment page architecture",
      "Clinic location & branch page structure",
      "Google Business Profile alignment for practitioners",
      "Accessible HTML for doctor directories & schedules",
      "MedicalOrganization & LocalBusiness JSON-LD",
      "Mobile usability for patients booking on smartphones",
    ],
    industryContext: {
      heading: "Building Patient-Centered Search Architecture",
      paragraphs: [
        "When someone searches for a clinic, specialist, or diagnostic center, clarity and speed matter. Confusing navigation or outdated clinic hours immediately erode patient confidence.",
        "Through technical structure and clear on-page hierarchy—such as the patterns demonstrated in our ClinoraCare healthcare demonstration—Vimal Tech helps medical practices make every department, service, and location easy to discover.",
      ],
    },
    relevantServiceSlugs: ["local-seo", "technical-seo", "on-page-seo"],
  },
  restaurants: {
    slug: "restaurants",
    name: "Restaurants",
    eyebrow: "Restaurant & Hospitality SEO",
    h1: "SEO Services for Restaurants, Cafes, and Hospitality Brands",
    metaTitle: "Restaurant SEO Services | Local Search, Menus & Structured Data",
    metaDescription:
      "Local and technical SEO services for restaurants, bistros, and hospitality businesses covering Google Business Profile, indexable menus, location pages, and schema.",
    heroSummary:
      "We help restaurants and hospitality venues replace PDF-only menus and broken local listings with fast, indexable websites that capture nearby dining searches.",
    challenges: [
      {
        title: "PDF Menus Invisible to Search Engines",
        description:
          "Many restaurant websites upload menus only as image scans or PDFs, preventing search engines from indexing dishes, dietary options, and cuisine terms.",
      },
      {
        title: "Inconsistent Hours & Location Details",
        description:
          "Mismatched opening hours, phone numbers, or addresses across your site and map listings frustrate diners.",
      },
      {
        title: "Heavy Visual Pages Slowing Mobile Load",
        description:
          "Uncompressed food photography and script-heavy templates slow down mobile visitors looking for quick directions or table reservations.",
      },
    ],
    opportunities: [
      {
        title: "HTML-Indexable Menu & Dining Pages",
        description:
          "Presenting menus in clean semantic HTML so diners searching for specific cuisines or dietary options can discover your venue.",
      },
      {
        title: "Neighborhood & Cuisine Targeting",
        description:
          "Aligning page titles, location copy, and Google Business Profile attributes with how local diners search.",
      },
      {
        title: "Restaurant Structured Data",
        description:
          "Implementing Restaurant JSON-LD with cuisine type, address, opening hours, and reservation links.",
      },
    ],
    optimizationAreas: [
      "HTML-based menu & category structure",
      "Google Business Profile & map pack alignment",
      "Mobile-first Core Web Vitals & image optimization",
      "Restaurant & LocalBusiness JSON-LD schema",
      "Private dining, catering & branch pages",
      "NAP consistency across local directories",
    ],
    industryContext: {
      heading: "Turning Local Dining Searches Into Table Visits",
      paragraphs: [
        "Diners typically search on mobile devices right before deciding where to eat. If your menu fails to load, requires pinching a PDF, or lacks clear location details, prospective guests move on.",
        "Drawing on lessons from restaurant web demonstrations like Alex Food Corner and Foodaholic Bistro, we structure restaurant websites for fast mobile rendering, clear menu indexing, and accurate local signals.",
      ],
    },
    relevantServiceSlugs: ["local-seo", "on-page-seo", "technical-seo"],
  },
  retail: {
    slug: "retail",
    name: "Retail",
    eyebrow: "Retail & Multi-Store SEO",
    h1: "SEO Services for Retail Stores and Local Brands",
    metaTitle: "Retail SEO Services | Storefront Visibility & Product Discovery",
    metaDescription:
      "SEO services for retail businesses connecting physical storefronts and online product catalogs with local and regional shoppers.",
    heroSummary:
      "We help retail businesses connect their physical stores and product catalogs with shoppers searching for specific brands, categories, and nearby availability.",
    challenges: [
      {
        title: "Disconnected Storefront and Catalog Pages",
        description:
          "Retailers with both physical locations and online catalogs often fail to link store pages with key product categories.",
      },
      {
        title: "Seasonal Inventory & Expired URLs",
        description:
          "Removing seasonal collections without clean redirects leaves broken links and lost search equity.",
      },
      {
        title: "Generic Brand Descriptions",
        description:
          "Relying on brief manufacturer blurbs makes it difficult for retail category pages to stand out in search.",
      },
    ],
    opportunities: [
      {
        title: "Store Location & Category Synergy",
        description:
          "Building dedicated store pages that highlight carried brands, store hours, parking, and local pickup options.",
      },
      {
        title: "Clean Seasonal URL Lifecycle",
        description:
          "Establishing evergreen collection URLs and structured redirect rules for discontinued items.",
      },
      {
        title: "Commercial Keyword Mapping",
        description:
          "Targeting category, brand, and regional shopping queries with clear buyer intent.",
      },
    ],
    optimizationAreas: [
      "Store locator & branch page optimization",
      "Category & brand landing page structure",
      "Broken link & seasonal redirect management",
      "Google Business Profile for retail locations",
      "LocalBusiness & Product JSON-LD markup",
      "Internal linking between guides and collections",
    ],
    industryContext: {
      heading: "Bridging Local Foot Traffic and Organic Search",
      paragraphs: [
        "Modern retail shoppers research online before visiting a store or placing an order. Ensuring your store hours, brand assortment, and category pages are clearly indexed gives shoppers confidence to choose your business.",
        "We organize retail websites around clean category taxonomy, accurate local signals, and dependable technical maintenance.",
      ],
    },
    relevantServiceSlugs: ["local-seo", "ecommerce-seo", "on-page-seo"],
  },
  fitness: {
    slug: "fitness",
    name: "Fitness",
    eyebrow: "Fitness, Gyms & Sports Club SEO",
    h1: "SEO Services for Gyms, Fitness Studios, and Sports Clubs",
    metaTitle: "Fitness SEO Services | Gyms, Studios & Sports Club Visibility",
    metaDescription:
      "Technical and local SEO services for gyms, fitness studios, personal trainers, and sports clubs targeting local memberships and program searches.",
    heroSummary:
      "We help gyms, fitness studios, and sports clubs structure program pages, class schedules, and local search signals to attract members actively looking to train.",
    challenges: [
      {
        title: "Single-Page Websites With Minimal Program Detail",
        description:
          "Many fitness websites squeeze memberships, personal training, and group classes onto one scrolling page, limiting search relevance.",
      },
      {
        title: "Unindexed Class Schedules & Dynamic Widgets",
        description:
          "Third-party timetable embeds often prevent search engines from seeing class names, training styles, and schedules.",
      },
      {
        title: "Intense Local Map Competition",
        description:
          "Standing out among nearby gyms requires consistent local signals, clear facility pages, and targeted neighborhood terms.",
      },
    ],
    opportunities: [
      {
        title: "Dedicated Program & Training Pages",
        description:
          "Creating distinct pages for strength training, group classes, sports coaching, and membership plans.",
      },
      {
        title: "Local Facility & Neighborhood Targeting",
        description:
          "Optimizing Google Business Profile and location pages for commuters and neighborhood residents.",
      },
      {
        title: "Fast Mobile Experience",
        description:
          "Ensuring prospective members can check facilities, schedules, and trial passes smoothly on mobile devices.",
      },
    ],
    optimizationAreas: [
      "Program, class & coaching page architecture",
      "Local gym & sports club SEO alignment",
      "Semantic HTML & mobile performance optimization",
      "SportsActivityLocation & LocalBusiness schema",
      "Internal linking from fitness guides to memberships",
      "Clear trial & inquiry landing pages",
    ],
    industryContext: {
      heading: "Structuring Fitness Websites for Local Membership Growth",
      paragraphs: [
        "Prospective members rarely search only for 'gym'—they search for specific training programs, coaching, facilities, and convenient neighborhoods.",
        "As explored in our Fitness Freak and Sports Club demonstration audits, separating programs into dedicated, crawlable pages with clean mobile performance creates a much stronger search foundation.",
      ],
    },
    relevantServiceSlugs: ["local-seo", "on-page-seo", "technical-seo"],
  },
  ecommerce: {
    slug: "ecommerce",
    name: "E-commerce",
    eyebrow: "Online Store & Catalog SEO",
    h1: "SEO Services for E-commerce Stores and Digital Catalogs",
    metaTitle: "E-commerce Industry SEO | Scalable Store Architecture & Schema",
    metaDescription:
      "Specialized e-commerce SEO services by Vimal Tech for online stores needing clean category trees, faceted navigation control, and Product structured data.",
    heroSummary:
      "We help online stores eliminate duplicate filter URLs, strengthen category architecture, and implement clean Product schema across growing catalogs.",
    challenges: [
      {
        title: "Crawl Budget Drain on Filter & Sort URLs",
        description:
          "Faceted navigation for price, color, and size can create thousands of low-value URLs that distract search bots.",
      },
      {
        title: "Duplicate Content Across Product Variants",
        description:
          "Separate URLs for minor SKU variants without proper canonicals compete against each other in search.",
      },
      {
        title: "Weak Category Page Content & Internal Linking",
        description:
          "Collection pages often lack descriptive headings, context, and links to subcategories or buying guides.",
      },
    ],
    opportunities: [
      {
        title: "Clean Category & Subcategory Hierarchy",
        description:
          "Structuring intuitive URL paths and breadcrumb navigation that mirror how shoppers browse.",
      },
      {
        title: "Canonical & Robots Control for Facets",
        description:
          "Keeping high-value category pages indexable while preventing filter combinations from bloating the index.",
      },
      {
        title: "Rich Product Structured Data",
        description:
          "Implementing accurate Product, Offer, and BreadcrumbList JSON-LD across every product template.",
      },
    ],
    optimizationAreas: [
      "Category taxonomy & breadcrumb architecture",
      "Faceted navigation & URL parameter governance",
      "Canonicalization for product variants",
      "Product & Offer JSON-LD structured data",
      "Core Web Vitals on product & collection templates",
      "XML sitemap segmentation for large catalogs",
    ],
    industryContext: {
      heading: "Engineering Scalable Search Foundations for Online Stores",
      paragraphs: [
        "In e-commerce, small template-level technical decisions multiply across hundreds or thousands of URLs. A missing canonical tag or unoptimized image component affects the entire store.",
        "Vimal Tech approaches e-commerce SEO at the architecture and template level—ensuring your catalog scales cleanly as new products and collections launch.",
      ],
    },
    relevantServiceSlugs: ["ecommerce-seo", "technical-seo", "keyword-research"],
  },
};

export const industriesList = Object.values(industriesData);
