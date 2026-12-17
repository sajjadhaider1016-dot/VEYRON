import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { seedArticles } from "@/content/articles";
import { seedProducts } from "@/content/products";
import { seedProjects } from "@/content/projects";
import type { Article, Product, Project } from "@/content/types";
import { isSupabaseConfigured } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";
import {
  ARTICLE_SELECT,
  articleFromRow,
  productFromRow,
  projectFromRow,
  type ArticleRow,
  type ProductRow,
  type ProjectRow,
} from "./mappers";

/**
 * Public content queries. Cached with tags so admin edits can refresh them
 * (updateTag in server actions). When Supabase is not configured, the seed
 * content in src/content is served so the site can be previewed; once it is
 * configured, the database is the only source.
 */

export const CONTENT_TAGS = { projects: "projects", products: "products", articles: "articles", settings: "settings" } as const;

const byOrder = <T extends { sortOrder: number }>(a: T, b: T) => a.sortOrder - b.sortOrder;

export async function getPublishedProjects(): Promise<Project[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.projects);
  cacheLife("hours");
  if (!isSupabaseConfigured) return seedProjects.filter((p) => p.status === "published").sort(byOrder);
  const { data, error } = await createPublicClient()!
    .from("projects")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true });
  if (error) {
    console.error("[content] projects query failed:", error.code);
    return [];
  }
  return (data as ProjectRow[]).map(projectFromRow);
}

export async function getProject(slug: string): Promise<Project | null> {
  const all = await getPublishedProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getPublishedProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.products);
  cacheLife("hours");
  if (!isSupabaseConfigured) return seedProducts.filter((p) => p.status === "published").sort(byOrder);
  const { data, error } = await createPublicClient()!
    .from("products")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true });
  if (error) {
    console.error("[content] products query failed:", error.code);
    return [];
  }
  return (data as ProductRow[]).map(productFromRow);
}

export async function getPublishedArticles(): Promise<Article[]> {
  "use cache";
  cacheTag(CONTENT_TAGS.articles);
  cacheLife("hours");
  if (!isSupabaseConfigured) {
    return seedArticles
      .filter((a) => a.status === "published")
      .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  }
  const { data, error } = await createPublicClient()!
    .from("articles")
    .select(ARTICLE_SELECT)
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error) {
    console.error("[content] articles query failed:", error.code);
    return [];
  }
  return (data as unknown as ArticleRow[]).map(articleFromRow);
}

export async function getArticle(slug: string): Promise<Article | null> {
  const all = await getPublishedArticles();
  return all.find((a) => a.slug === slug) ?? null;
}

/** Up to `limit` articles sharing the category or a tag, newest first. */
export async function getRelatedArticles(article: Article, limit = 2): Promise<Article[]> {
  const all = await getPublishedArticles();
  const tagSet = new Set(article.tags.map((t) => t.slug));
  const scored = all
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({
      a,
      score: (a.category?.slug === article.category?.slug ? 2 : 0) + a.tags.filter((t) => tagSet.has(t.slug)).length,
    }))
    .sort((x, y) => y.score - x.score);
  return scored.slice(0, limit).map((s) => s.a);
}

export type PublicSettings = { contactEmail: string | null; socialLinks: { label: string; href: string }[] };

export async function getPublicSettings(): Promise<PublicSettings> {
  "use cache";
  cacheTag(CONTENT_TAGS.settings);
  cacheLife("hours");
  const fallback: PublicSettings = {
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
    socialLinks: [],
  };
  if (!isSupabaseConfigured) return fallback;
  const { data, error } = await createPublicClient()!.from("site_settings").select("key, value").eq("is_public", true);
  if (error || !data) return fallback;
  const map = new Map(data.map((r) => [r.key as string, r.value as unknown]));
  const email = map.get("contact_email");
  const social = map.get("social_links");
  return {
    contactEmail: typeof email === "string" && email.includes("@") ? email : fallback.contactEmail,
    socialLinks: Array.isArray(social)
      ? social
          .filter((s): s is { label: string; href: string } => typeof s?.label === "string" && typeof s?.href === "string")
          .filter((s) => s.href.startsWith("https://"))
      : [],
  };
}
