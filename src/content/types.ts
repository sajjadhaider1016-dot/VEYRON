/**
 * Content models shared by the public site, the admin area and the seed script.
 * Database rows (snake_case) are mapped to these types in src/lib/content.
 */

export type PublishStatus = "draft" | "published";

/** What kind of work a project is. Never mark something "client" without written permission. */
export type ProjectType = "internal_product" | "research" | "experiment" | "client";

export const projectTypeLabel: Record<ProjectType, string> = {
  internal_product: "Internal product",
  research: "Research project",
  experiment: "Experiment",
  client: "Client project",
};

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Project = {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  projectType: ProjectType;
  year: string;
  technologies: string[];
  challenge: string;
  approach: string;
  solution: string;
  features: string[];
  gallery: ImageAsset[];
  externalUrl: string | null;
  /** Ownership / honesty note shown on the case study. */
  note: string | null;
  status: PublishStatus;
  featured: boolean;
  sortOrder: number;
};

export type ProductStatus = "in_development" | "beta" | "available";

export const productStatusLabel: Record<ProductStatus, string> = {
  in_development: "In development",
  beta: "Beta",
  available: "Available",
};

export type Product = {
  id?: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  productUrl: string | null;
  productStatus: ProductStatus;
  features: string[];
  screenshots: ImageAsset[];
  logo: string | null;
  ctaLabel: string | null;
  ctaHref: string | null;
  note: string | null;
  status: PublishStatus;
  sortOrder: number;
};

export type Article = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: { slug: string; name: string } | null;
  tags: { slug: string; name: string }[];
  coverImage: ImageAsset | null;
  author: string;
  publishedAt: string | null;
  updatedAt: string | null;
  status: PublishStatus;
  seoTitle: string | null;
  seoDescription: string | null;
};
