import { describe, expect, it } from "vitest";
import { articleFormSchema, imageLines, projectFormSchema } from "@/lib/admin/content-schemas";
import { projectFromRow, projectToRow, type ProjectRow } from "@/lib/content/mappers";
import { seedProjects } from "@/content/projects";
import { seedProducts } from "@/content/products";
import { readingTime, slugify } from "@/lib/utils";

describe("content schemas", () => {
  it("creates a slug from the title when empty", () => {
    const r = articleFormSchema.parse({
      title: "Why Review Steps Matter",
      slug: "",
      excerpt: "",
      body: "Hello",
      author: "VYRON",
      category: "Automation",
      tags: "AI, ai , Operations",
      seo_title: "",
      seo_description: "",
      cover_image: "",
      published_at: "",
      status: "draft",
    });
    expect(r.slug).toBe("why-review-steps-matter");
    expect(r.tags.map((t) => t.slug)).toEqual(["ai", "operations"]);
    expect(r.published_at).toBeNull();
  });

  it("rejects unsafe image addresses and requires alt text", () => {
    expect(imageLines.safeParse("javascript:alert(1) | x").success).toBe(false);
    expect(imageLines.safeParse("//evil.example/x.png | x").success).toBe(false);
    expect(imageLines.safeParse("/work/a.webp").success).toBe(false);
    expect(imageLines.parse("/work/a.webp | Dashboard | Caption")).toEqual([
      { src: "/work/a.webp", alt: "Dashboard", width: 1440, height: 900, caption: "Caption" },
    ]);
  });

  it("only accepts https project links", () => {
    const base = {
      title: "X",
      slug: "x",
      summary: "s",
      category: "c",
      project_type: "experiment",
      year: "",
      technologies: "",
      challenge: "",
      approach: "",
      solution: "",
      features: "",
      gallery: "",
      note: "",
      status: "draft",
      sort_order: "10",
    };
    expect(projectFormSchema.safeParse({ ...base, external_url: "http://insecure.example" }).success).toBe(false);
    expect(projectFormSchema.safeParse({ ...base, external_url: "https://ok.example" }).success).toBe(true);
    expect(projectFormSchema.safeParse({ ...base, slug: "Bad Slug!" }).success).toBe(false);
  });
});

describe("seed content honesty", () => {
  it("contains no client projects and no excluded items", () => {
    expect(seedProjects.some((p) => p.projectType === "client")).toBe(false);
    expect(seedProjects.map((p) => p.slug)).not.toContain("docedit");
    expect(seedProjects.map((p) => p.slug.includes("property"))).not.toContain(true);
  });
  it("does not mark any product as available", () => {
    expect(seedProducts.every((p) => p.productStatus !== "available")).toBe(true);
  });
  it("round-trips projects through the database mapper", () => {
    const p = seedProjects[0];
    const row = { ...projectToRow(p), id: "x" } as unknown as ProjectRow;
    expect(projectFromRow(row)).toMatchObject({ slug: p.slug, title: p.title, gallery: p.gallery });
  });
});

describe("utilities", () => {
  it("slugifies accented text", () => {
    expect(slugify("Café Déjà Vu — 2026")).toBe("cafe-deja-vu-2026");
  });
  it("estimates reading time", () => {
    expect(readingTime("word ".repeat(450))).toBe(2);
    expect(readingTime("")).toBe(1);
  });
});
