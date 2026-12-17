import { absoluteUrl, company } from "@/content/site";
import type { Article } from "@/content/types";
import { publicEnv } from "@/lib/env";

/** Organization data: only facts that are true. No address, ratings or founding claims. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: company.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    description: company.description,
    slogan: company.statement,
    ...(publicEnv.contactEmail ? { email: publicEnv.contactEmail } : {}),
    areaServed: company.markets.map((m) => ({ "@type": "Country", name: m })),
    knowsAbout: ["AI automation", "Custom software development", "AI integration", "Document intelligence", "Retrieval-augmented generation"],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: company.name,
    url: absoluteUrl("/"),
    publisher: { "@id": absoluteUrl("/#organization") },
    inLanguage: "en",
  };
}

export function serviceJsonLd(s: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: absoluteUrl(s.path),
    provider: { "@id": absoluteUrl("/#organization") },
    areaServed: company.markets.map((m) => ({ "@type": "Country", name: m })),
  };
}

export function articleJsonLd(a: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.seoDescription || a.excerpt,
    datePublished: a.publishedAt ?? undefined,
    dateModified: a.updatedAt ?? a.publishedAt ?? undefined,
    author: { "@type": "Organization", name: a.author || company.name },
    publisher: { "@id": absoluteUrl("/#organization") },
    mainEntityOfPage: absoluteUrl(`/insights/${a.slug}`),
    url: absoluteUrl(`/insights/${a.slug}`),
    ...(a.coverImage ? { image: absoluteUrl(a.coverImage.src) } : {}),
    keywords: a.tags.map((t) => t.name).join(", ") || undefined,
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
