import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { servicesData } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

const service = servicesData["seo-audit"];

export const metadata: Metadata = buildPageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: `/services/${service.slug}`,
});

export default function SeoAuditPage() {
  return <ServicePageTemplate service={service} />;
}
