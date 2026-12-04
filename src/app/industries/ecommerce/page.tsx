import type { Metadata } from "next";
import { IndustryPageTemplate } from "@/components/industries/IndustryPageTemplate";
import { industriesData } from "@/data/industries";
import { buildPageMetadata } from "@/lib/seo";

const industry = industriesData.ecommerce;

export const metadata: Metadata = buildPageMetadata({
  title: industry.metaTitle,
  description: industry.metaDescription,
  path: `/industries/${industry.slug}`,
});

export default function EcommerceIndustryPage() {
  return <IndustryPageTemplate industry={industry} />;
}
