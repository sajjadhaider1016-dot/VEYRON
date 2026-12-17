import { z } from "zod";
import { slugify } from "@/lib/utils";
import type { ImageAsset } from "@/content/types";

/* Validation for admin content forms. Values arrive as FormData strings. */

const text = (max: number, min = 0, label = "This field") =>
  z
    .string()
    .trim()
    .min(min, min ? `${label} is required.` : undefined)
    .max(max, `${label} must be ${max} characters or fewer.`);

const optionalText = (max: number, label = "This field") =>
  text(max, 0, label).transform((v) => v || null);

export const slugSchema = z
  .string()
  .trim()
  .max(100)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens only.");

const httpsUrl = z
  .string()
  .trim()
  .max(500)
  .transform((v) => v || null)
  .refine((v) => v === null || /^https:\/\/[^\s<>"']+$/.test(v), "Use a full https:// address.");

/** One item per line; blank lines dropped. */
export const lines = (maxItems: number, maxLen = 200) =>
  z
    .string()
    .max(maxItems * (maxLen + 2))
    .transform((v) =>
      v
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
    )
    .refine((a) => a.length <= maxItems, `Use at most ${maxItems} lines.`)
    .refine((a) => a.every((s) => s.length <= maxLen), `Each line must be ${maxLen} characters or fewer.`);

/**
 * Images, one per line: `src | alt text | caption (optional)`.
 * src must be a site path (/work/x.webp) or an https URL. Alt text is required.
 */
export const imageLines = z
  .string()
  .max(20_000)
  .transform((v, ctx): ImageAsset[] => {
    const out: ImageAsset[] = [];
    for (const [i, raw] of v.split(/\r?\n/).entries()) {
      const line = raw.trim();
      if (!line) continue;
      const [src = "", alt = "", caption = ""] = line.split("|").map((s) => s.trim());
      if (!/^(\/[^\s<>"']*|https:\/\/[^\s<>"']+)$/.test(src) || src.startsWith("//")) {
        ctx.addIssue({ code: "custom", message: `Image line ${i + 1}: the address must start with / or https://.` });
        continue;
      }
      if (!alt) {
        ctx.addIssue({ code: "custom", message: `Image line ${i + 1}: add alt text after a | character.` });
        continue;
      }
      out.push({ src, alt: alt.slice(0, 300), width: 1440, height: 900, ...(caption ? { caption: caption.slice(0, 300) } : {}) });
    }
    return out;
  });

export const imagesToLines = (images: ImageAsset[]) => images.map((i) => [i.src, i.alt, i.caption].filter(Boolean).join(" | ")).join("\n");

const publishStatus = z.enum(["draft", "published"]);
const checkbox = z.preprocess((v) => v === "on" || v === "true" || v === true, z.boolean());
const sortOrder = z.coerce.number().int().min(0).max(100_000);

function checkSlug(v: { slug: string }, ctx: z.RefinementCtx) {
  const r = slugSchema.safeParse(v.slug);
  if (!r.success) ctx.addIssue({ code: "custom", path: ["slug"], message: r.error.issues[0]?.message ?? "Invalid slug." });
}

/** Fills an empty slug from a title. */
const withSlug = <T extends { slug: string }>(titleKey: keyof T) => (v: T) => ({ ...v, slug: v.slug || slugify(String(v[titleKey])) });

export const projectFormSchema = z
  .object({
    title: text(120, 1, "Title"),
    slug: z.string().trim().max(80),
    summary: text(400, 1, "Summary"),
    category: text(80, 1, "Category"),
    project_type: z.enum(["internal_product", "research", "experiment", "client"]),
    year: optionalText(20, "Year"),
    technologies: lines(30, 60),
    challenge: text(4000),
    approach: text(4000),
    solution: text(4000),
    features: lines(20, 200),
    gallery: imageLines,
    external_url: httpsUrl,
    note: optionalText(1000, "Note"),
    status: publishStatus,
    featured: checkbox,
    sort_order: sortOrder,
  })
  .transform(withSlug("title"))
  .superRefine(checkSlug);

export const productFormSchema = z
  .object({
    name: text(80, 1, "Name"),
    slug: z.string().trim().max(80),
    tagline: text(160),
    description: text(2000),
    category: text(80),
    product_url: httpsUrl,
    product_status: z.enum(["in_development", "beta", "available"]),
    features: lines(20, 200),
    screenshots: imageLines,
    cta_label: optionalText(60, "Button label"),
    cta_href: z
      .string()
      .trim()
      .max(300)
      .transform((v) => v || null)
      .refine((v) => v === null || /^(https:\/\/[^\s<>"']+|\/(?!\/)[^\s<>"']*)$/.test(v), "Use a site path such as /contact, or an https:// address."),
    note: optionalText(1000, "Note"),
    status: publishStatus,
    sort_order: sortOrder,
  })
  .transform(withSlug("name"))
  .superRefine(checkSlug);

export const articleFormSchema = z
  .object({
    title: text(160, 1, "Title"),
    slug: z.string().trim().max(100),
    excerpt: text(400),
    body: z.string().max(100_000, "The article is too long."),
    author: text(80, 1, "Author"),
    category: z.string().trim().max(60),
    tags: z
      .string()
      .max(600)
      .transform((v) =>
        Array.from(
          new Map(
            v
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
              .map((name) => [slugify(name), name.slice(0, 60)] as const)
              .filter(([slug]) => slug),
          ),
        ).map(([slug, name]) => ({ slug, name })),
      )
      .refine((t) => t.length <= 12, "Use at most 12 tags."),
    seo_title: optionalText(70, "SEO title"),
    seo_description: optionalText(170, "SEO description"),
    cover_image: imageLines.refine((a) => a.length <= 1, "Use one cover image at most."),
    published_at: z
      .string()
      .trim()
      .transform((v) => (v ? new Date(`${v}${v.length === 16 ? ":00Z" : ""}`) : null))
      .refine((d) => d === null || !Number.isNaN(d.getTime()), "Enter a valid publish date."),
    status: publishStatus,
  })
  .transform(withSlug("title"))
  .superRefine(checkSlug);

export type ProjectForm = z.output<typeof projectFormSchema>;
export type ProductForm = z.output<typeof productFormSchema>;
export type ArticleForm = z.output<typeof articleFormSchema>;

/** Turns Zod issues into a short message and per-field messages. */
export function formErrors(error: z.ZodError): { error: string; fieldErrors: Record<string, string> } {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    fieldErrors[key] ??= issue.message;
  }
  return { error: Object.values(fieldErrors)[0] ?? "Check the form and try again.", fieldErrors };
}
