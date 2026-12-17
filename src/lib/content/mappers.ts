import type { Article, ImageAsset, Product, Project } from "@/content/types";

/* Database rows use snake_case. These mappers are the only place that knows both shapes. */

type Json = unknown;

function images(value: Json): ImageAsset[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((v): v is Record<string, unknown> => typeof v === "object" && v !== null)
    .map((v) => ({
      src: String(v.src ?? ""),
      alt: String(v.alt ?? ""),
      width: Number(v.width) || 1600,
      height: Number(v.height) || 1000,
      caption: v.caption ? String(v.caption) : undefined,
    }))
    .filter((v) => v.src.startsWith("/") || v.src.startsWith("https://"));
}

export type ProjectRow = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  project_type: Project["projectType"];
  year: string | null;
  technologies: string[] | null;
  challenge: string;
  approach: string;
  solution: string;
  features: string[] | null;
  gallery: Json;
  external_url: string | null;
  note: string | null;
  status: Project["status"];
  featured: boolean;
  sort_order: number;
};

export function projectFromRow(r: ProjectRow): Project {
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    summary: r.summary,
    category: r.category,
    projectType: r.project_type,
    year: r.year ?? "",
    technologies: r.technologies ?? [],
    challenge: r.challenge,
    approach: r.approach,
    solution: r.solution,
    features: r.features ?? [],
    gallery: images(r.gallery),
    externalUrl: r.external_url,
    note: r.note,
    status: r.status,
    featured: r.featured,
    sortOrder: r.sort_order,
  };
}

export function projectToRow(p: Project) {
  return {
    slug: p.slug,
    title: p.title,
    summary: p.summary,
    category: p.category,
    project_type: p.projectType,
    year: p.year || null,
    technologies: p.technologies,
    challenge: p.challenge,
    approach: p.approach,
    solution: p.solution,
    features: p.features,
    gallery: p.gallery,
    external_url: p.externalUrl,
    note: p.note,
    status: p.status,
    featured: p.featured,
    sort_order: p.sortOrder,
  };
}

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  product_url: string | null;
  product_status: Product["productStatus"];
  features: string[] | null;
  screenshots: Json;
  logo: string | null;
  cta_label: string | null;
  cta_href: string | null;
  note: string | null;
  status: Product["status"];
  sort_order: number;
};

export function productFromRow(r: ProductRow): Product {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    tagline: r.tagline,
    description: r.description,
    category: r.category,
    productUrl: r.product_url,
    productStatus: r.product_status,
    features: r.features ?? [],
    screenshots: images(r.screenshots),
    logo: r.logo,
    ctaLabel: r.cta_label,
    ctaHref: r.cta_href,
    note: r.note,
    status: r.status,
    sortOrder: r.sort_order,
  };
}

export function productToRow(p: Product) {
  return {
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    description: p.description,
    category: p.category,
    product_url: p.productUrl,
    product_status: p.productStatus,
    features: p.features,
    screenshots: p.screenshots,
    logo: p.logo,
    cta_label: p.ctaLabel,
    cta_href: p.ctaHref,
    note: p.note,
    status: p.status,
    sort_order: p.sortOrder,
  };
}

export type ArticleRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  author: string;
  status: Article["status"];
  published_at: string | null;
  updated_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  cover_image: Json;
  category: { slug: string; name: string } | null;
  article_tags: { tag: { slug: string; name: string } | null }[] | null;
};

export const ARTICLE_SELECT =
  "id, slug, title, excerpt, body, author, status, published_at, updated_at, seo_title, seo_description, cover_image, category:categories(slug, name), article_tags(tag:tags(slug, name))";

export function articleFromRow(r: ArticleRow): Article {
  const cover = images(r.cover_image ? [r.cover_image] : [])[0] ?? null;
  return {
    id: r.id,
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    body: r.body,
    category: r.category ?? null,
    tags: (r.article_tags ?? []).map((t) => t.tag).filter((t): t is { slug: string; name: string } => Boolean(t)),
    coverImage: cover,
    author: r.author,
    publishedAt: r.published_at,
    updatedAt: r.updated_at,
    status: r.status,
    seoTitle: r.seo_title,
    seoDescription: r.seo_description,
  };
}
