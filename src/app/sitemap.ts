import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { absoluteUrl } from "@/content/site";

const LAST_SITE_UPDATE = "2026-12-17";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["/", 1],
    ["/solutions", 0.9],
    ["/solutions/ai-automation", 0.8],
    ["/solutions/ai-agents", 0.8],
    ["/solutions/document-intelligence", 0.8],
    ["/solutions/custom-ai-development", 0.8],
    ["/pricing", 0.7],
    ["/products", 0.9],
    ["/products/vyron-ops", 0.9],
    ["/products/insightdocs", 0.7],
    ["/products/pdfora", 0.7],
    ["/industries", 0.7],
    ["/industries/real-estate", 0.7],
    ["/industries/professional-services", 0.7],
    ["/industries/startups", 0.7],
    ["/work", 0.7],
    ["/insights", 0.7],
    ["/about", 0.6],
    ["/contact", 0.6],
    ["/privacy", 0.2],
    ["/terms", 0.2],
  ];
  return [
    ...pages.map(([path, priority]) => ({ url: absoluteUrl(path), lastModified: LAST_SITE_UPDATE, priority })),
    ...articles.map((a) => ({ url: absoluteUrl(`/insights/${a.slug}`), lastModified: a.updated, priority: 0.6 })),
  ];
}
