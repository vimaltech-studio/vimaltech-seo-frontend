import type { Metadata } from "next";

export const SITE_URL = "https://seo.vimaltech.dev";
export const PARENT_SITE_URL = "https://vimaltech.dev/";
export const BRAND_NAME = "Vimal Tech SEO Services";
export const PARENT_BRAND_NAME = "Vimal Tech";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl =
    normalizedPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BRAND_NAME,
      type,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: BRAND_NAME,
    url: `${SITE_URL}/`,
    parentOrganization: {
      "@type": "Organization",
      name: PARENT_BRAND_NAME,
      url: PARENT_SITE_URL,
    },
    description:
      "Vimal Tech provides technology-driven SEO services focused on technical website optimization, search visibility and sustainable organic growth.",
    areaServed: [
      "India",
      "United States",
      "United Kingdom",
      "Canada",
      "Australia",
    ],
    serviceType: [
      "Technical SEO",
      "On-Page SEO",
      "Local SEO",
      "E-commerce SEO",
      "Keyword Research",
      "Content SEO",
      "SEO Audit & Consulting",
    ],
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqSchema(
  items: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: {
      "@type": "ProfessionalService",
      name: BRAND_NAME,
      url: `${SITE_URL}/`,
    },
    areaServed: [
      "India",
      "United States",
      "United Kingdom",
      "Canada",
      "Australia",
    ],
  };
}
