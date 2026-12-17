import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { getPublishedArticles, getPublishedProjects } from "@/lib/content/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([getPublishedProjects(), getPublishedArticles()]);
  const page = (path: string, priority: number, lastModified?: string | null): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    priority,
    ...(lastModified ? { lastModified } : {}),
  });

  return [
    page("/", 1),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/industries", 0.8),
    ...industries.map((i) => page(`/industries/${i.slug}`, 0.8)),
    page("/work", 0.7),
    ...projects.map((p) => page(`/work/${p.slug}`, 0.6)),
    page("/products", 0.7),
    page("/insights", 0.7),
    ...articles.map((a) => page(`/insights/${a.slug}`, 0.6, a.updatedAt ?? a.publishedAt)),
    page("/about", 0.6),
    page("/contact", 0.8),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
