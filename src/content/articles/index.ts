/**
 * Article registry. To publish a new article:
 * 1. Create a file in this folder exporting an `Article` (see types.ts).
 * 2. Import it and add it to `all` below.
 * Sitemap, insights index, search, related articles and structured data update automatically.
 */
import type { Article, ArticleCategory } from "./types";
import automation from "./ai-automation-business-operations";
import agents from "./ai-agents-vs-traditional-automation";
import documents from "./document-intelligence-work-smarter";
import startups from "./custom-ai-systems-for-startups";
import realEstate from "./ai-automation-real-estate";

export type { Article, ArticleCategory } from "./types";

const all: Article[] = [automation, agents, documents, startups, realEstate];

export const articles = [...all].sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));

export const categories: ArticleCategory[] = ["Automation", "Agents", "Document Intelligence", "Custom AI"];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function readingTime(article: Article) {
  const words = article.body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 225));
}

/** Related = same category first, then shared tags, excluding the article itself. */
export function relatedArticles(article: Article, limit = 2) {
  return articles
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({
      a,
      score: (a.category === article.category ? 3 : 0) + a.tags.filter((t) => article.tags.includes(t)).length,
    }))
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((x) => x.a);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function headings(article: Article) {
  return article.body
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => {
      const text = l.slice(3).trim();
      return { text, id: slugifyHeading(text) };
    });
}
