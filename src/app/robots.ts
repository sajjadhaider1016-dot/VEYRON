import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  // Preview / non-production deployments should not be indexed.
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : !site.url.includes("localhost");
  return {
    rules: isProduction ? [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin"] }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
