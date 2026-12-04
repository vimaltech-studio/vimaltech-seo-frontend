export interface DemoCaseStudy {
  id: string;
  projectName: string;
  label: string;
  topic: string;
  stackContext: string;
  summary: string;
  inspectionScope: string[];
  technicalObservations: string[];
  recommendedActions: string[];
  relatedServiceHref: string;
  relatedServiceLabel: string;
}

export const demoCaseStudies: DemoCaseStudy[] = [
  {
    id: "alex-food-corner",
    projectName: "Alex Food Corner",
    label: "Demonstration Project",
    topic: "Restaurant Website SEO",
    stackContext: "Restaurant Web Demonstration",
    summary:
      "A technical and local SEO demonstration examining how a restaurant website structures its menu, dining categories, opening hours, and location signals for search engines.",
    inspectionScope: [
      "HTML menu accessibility vs. image/PDF menus",
      "Heading hierarchy across cuisine & specialty sections",
      "LocalBusiness & Restaurant JSON-LD schema structure",
      "Mobile layout clarity for on-the-go diners",
    ],
    technicalObservations: [
      "Menu items presented in semantic HTML allow search crawlers to index dish names and dietary categories directly.",
      "Clear title tags and meta descriptions per section improve how the venue is summarized in local search.",
    ],
    recommendedActions: [
      "Implement Restaurant schema with opening hours, cuisine type, and address.",
      "Compress hero food imagery and include descriptive alt text.",
      "Link menu categories cleanly from the primary navigation.",
    ],
    relatedServiceHref: "/industries/restaurants",
    relatedServiceLabel: "Restaurant SEO Solutions",
  },
  {
    id: "clinoracare",
    projectName: "ClinoraCare",
    label: "Demonstration Project",
    topic: "Healthcare Website SEO",
    stackContext: "Healthcare Platform Demonstration",
    summary:
      "An architectural SEO demonstration evaluating how healthcare clinics and care platforms organize medical departments, practitioner profiles, and appointment entry points.",
    inspectionScope: [
      "Department & specialty URL hierarchy",
      "Crawlability of practitioner & consultation pages",
      "Semantic HTML structure and accessibility landmarks",
      "MedicalOrganization structured data readiness",
    ],
    technicalObservations: [
      "Separating each medical specialty into its own dedicated URL prevents topic overlap and improves search clarity.",
      "Ensuring doctor profiles and clinic hours render in initial HTML avoids indexing blind spots.",
    ],
    recommendedActions: [
      "Maintain a consistent H1-to-H3 hierarchy across treatment and clinic pages.",
      "Add clear internal links between related specialties and consultation pages.",
      "Include accurate MedicalOrganization and LocalBusiness schema.",
    ],
    relatedServiceHref: "/industries/healthcare",
    relatedServiceLabel: "Healthcare SEO Solutions",
  },
  {
    id: "fitness-freak",
    projectName: "Fitness Freak",
    label: "Demonstration Project",
    topic: "Fitness Website SEO & JavaScript / Flutter Web Considerations",
    stackContext: "Modern Frontend & Web App Demonstration",
    summary:
      "A technical demonstration exploring search engine rendering and indexing considerations for fitness websites and interactive web applications, including JavaScript and Flutter web builds.",
    inspectionScope: [
      "Initial HTML payload vs. client-rendered DOM",
      "Metadata delivery for training programs and membership tiers",
      "Canvas/JS-heavy rendering limitations for search crawlers",
      "Mobile viewport and Core Web Vitals behavior",
    ],
    technicalObservations: [
      "Canvas-based or purely client-side rendered web builds (such as Flutter web) can limit how reliably search engines extract text and links compared to semantic SSR HTML.",
      "Dedicated HTML landing pages for core fitness programs ensure crawlers can index key services.",
    ],
    recommendedActions: [
      "Serve marketing and program pages as semantic SSR/static HTML while reserving app-like shells for member portals.",
      "Configure clean canonical tags and XML sitemaps for all public program URLs.",
    ],
    relatedServiceHref: "/services/technical-seo",
    relatedServiceLabel: "Technical SEO Services",
  },
  {
    id: "sports-club",
    projectName: "Sports Club",
    label: "Demonstration Project",
    topic: "Vue.js Technical SEO & Multi-Program Structure",
    stackContext: "Vue.js Web Application Demonstration",
    summary:
      "A technical SEO demonstration reviewing how a Vue.js-based sports club website handles route metadata, crawlable navigation, and multi-program content organization.",
    inspectionScope: [
      "Vue Router URL structure and clean path routing",
      "Unique title and meta description management per route",
      "Crawlable anchor links vs. JavaScript click handlers",
      "Sports facility & event structured data opportunities",
    ],
    technicalObservations: [
      "Using hash-based URLs or click-only navigation handlers prevents search bots from discovering individual sports program pages.",
      "Pre-rendering or server-side rendering key public routes ensures metadata and headings are visible in the initial response.",
    ],
    recommendedActions: [
      "Use clean history-mode URLs with standard `<a href>` links for all public routes.",
      "Ensure each program route outputs unique canonical, title, and Open Graph tags.",
    ],
    relatedServiceHref: "/industries/fitness",
    relatedServiceLabel: "Fitness & Club SEO Solutions",
  },
  {
    id: "foodaholic-bistro",
    projectName: "Foodaholic Bistro",
    label: "Demonstration Project",
    topic: "Structured Data & Local Restaurant Architecture",
    stackContext: "Bistro & Hospitality Demonstration",
    summary:
      "A demonstration audit focusing on structured data implementation, image optimization, and local search readiness for an independent bistro website.",
    inspectionScope: [
      "JSON-LD Restaurant & BreadcrumbList validation",
      "Image alt text and responsive media sizing",
      "NAP (Name, Address, Phone) placement in header/footer",
      "On-page title and meta description clarity",
    ],
    technicalObservations: [
      "Pairing visible footer address details with matching LocalBusiness JSON-LD creates consistent local signals.",
      "Clean, descriptive alt text on signature dish imagery supports both accessibility and image search.",
    ],
    recommendedActions: [
      "Validate JSON-LD output without any fabricated aggregateRating fields.",
      "Keep reservation and contact pages one click from the main navigation.",
    ],
    relatedServiceHref: "/services/local-seo",
    relatedServiceLabel: "Local SEO Services",
  },
];
