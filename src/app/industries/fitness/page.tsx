import type { Metadata } from "next";
import { IndustryPageTemplate } from "@/components/industries/IndustryPageTemplate";
import { industriesData } from "@/data/industries";
import { buildPageMetadata } from "@/lib/seo";

const industry = industriesData.fitness;

export const metadata: Metadata = buildPageMetadata({
  title: industry.metaTitle,
  description: industry.metaDescription,
  path: `/industries/${industry.slug}`,
});

export default function FitnessIndustryPage() {
  return <IndustryPageTemplate industry={industry} />;
}
