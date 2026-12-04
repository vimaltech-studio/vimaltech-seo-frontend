import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { servicesList } from "@/data/services";
import { industriesList } from "@/data/industries";
import { blogArticles } from "@/data/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/industries", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/case-studies", priority: 0.8, changeFrequency: "monthly" as const },
    {
      path: "/case-studies/demo-audits",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    { path: "/resources", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/resources/blog", priority: 0.8, changeFrequency: "weekly" as const },
    {
      path: "/resources/glossary",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/resources/checklists",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    {
      path: "/free-seo-audit",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    { path: "/get-a-quote", priority: 0.8, changeFrequency: "monthly" as const },
    {
      path: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/terms-and-conditions",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const serviceRoutes = servicesList.map((service) => ({
    path: `/services/${service.slug}`,
    priority: service.isFlagship ? 0.95 : 0.85,
    changeFrequency: "monthly" as const,
  }));

  const industryRoutes = industriesList.map((industry) => ({
    path: `/industries/${industry.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  const blogRoutes = blogArticles.map((article) => ({
    path: `/resources/blog/${article.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  const allRoutes = [
    ...staticRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...blogRoutes,
  ];

  const lastModified = new Date();

  return allRoutes.map((route) => ({
    url: route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
