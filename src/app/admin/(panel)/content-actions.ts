"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { authorize, type StaffSession } from "@/lib/auth/session";
import { CONTENT_TAGS } from "@/lib/content/queries";
import type { ActionResult } from "@/lib/admin/action-result";
import { articleFormSchema, formErrors, productFormSchema, projectFormSchema } from "@/lib/admin/content-schemas";
import { slugify } from "@/lib/utils";

type Kind = "projects" | "products" | "articles";
const listPath: Record<Kind, string> = { projects: "/admin/projects", products: "/admin/products", articles: "/admin/insights" };
const tagFor: Record<Kind, string> = { projects: CONTENT_TAGS.projects, products: CONTENT_TAGS.products, articles: CONTENT_TAGS.articles };

const publicPath: Record<Kind, (slug: string) => string | null> = {
  projects: (slug) => `/work/${slug}`,
  products: () => null,
  articles: (slug) => `/insights/${slug}`,
};

/**
 * Refreshes cached public pages. Tags cover pages that rendered content; the path covers
 * a slug that was cached as "not found" before the item was published.
 */
function refreshPublic(kind: Kind, slug?: string | null) {
  updateTag(tagFor[kind]);
  const path = slug ? publicPath[kind](slug) : null;
  if (path) revalidatePath(path);
}

const isId = (id: string | null): id is string => id !== null && z.uuid().safeParse(id).success;

function dbError(error: { code?: string; message?: string }): ActionResult {
  if (error.code === "23505") return { ok: false, error: "That URL slug is already used. Choose another.", fieldErrors: { slug: "Already in use." } };
  if (error.code === "23514") return { ok: false, error: "One of the values is not allowed. Check addresses and lengths." };
  if (error.code === "42501") return { ok: false, error: "You do not have permission to do that." };
  console.error("[admin] save failed:", error.code);
  return { ok: false, error: "The changes could not be saved. Please try again." };
}

async function save(kind: Kind, id: string | null, row: Record<string, unknown>, session: StaffSession) {
  const db = session.supabase;
  const q = isId(id) ? db.from(kind).update(row).eq("id", id).select("id").single() : db.from(kind).insert(row).select("id").single();
  return q;
}

function entries(formData: FormData) {
  const o: Record<string, string> = {};
  for (const [k, v] of formData.entries()) if (typeof v === "string" && !k.startsWith("$")) o[k] = v;
  return o;
}

export async function saveProject(id: string | null, _prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const auth = await authorize("staff");
  if (!auth.ok) return { ok: false, error: auth.error };
  const parsed = projectFormSchema.safeParse(entries(formData));
  if (!parsed.success) return { ok: false, ...formErrors(parsed.error) };
  const { data, error } = await save("projects", id, parsed.data, auth.session);
  if (error) return dbError(error);
  refreshPublic("projects", parsed.data.slug);
  if (!isId(id)) redirect(`/admin/projects/${data.id}?created=1`);
  return { ok: true, message: "Project saved." };
}

export async function saveProduct(id: string | null, _prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const auth = await authorize("staff");
  if (!auth.ok) return { ok: false, error: auth.error };
  const parsed = productFormSchema.safeParse(entries(formData));
  if (!parsed.success) return { ok: false, ...formErrors(parsed.error) };
  const { data, error } = await save("products", id, parsed.data, auth.session);
  if (error) return dbError(error);
  refreshPublic("products");
  if (!isId(id)) redirect(`/admin/products/${data.id}?created=1`);
  return { ok: true, message: "Product saved." };
}

export async function saveArticle(id: string | null, _prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const auth = await authorize("staff");
  if (!auth.ok) return { ok: false, error: auth.error };
  const parsed = articleFormSchema.safeParse(entries(formData));
  if (!parsed.success) return { ok: false, ...formErrors(parsed.error) };
  const db = auth.session.supabase;
  const { category, tags, cover_image, published_at, ...rest } = parsed.data;

  let category_id: string | null = null;
  if (category) {
    const slug = slugify(category);
    const { data: cat, error } = await db.from("categories").upsert({ slug, name: category }, { onConflict: "slug" }).select("id").single();
    if (error) return dbError(error);
    category_id = cat.id;
  }

  const row = {
    ...rest,
    category_id,
    cover_image: cover_image[0] ?? null,
    // Publishing without a date publishes now (set by the database trigger).
    published_at: published_at ? published_at.toISOString() : null,
  };
  const { data, error } = await save("articles", id, row, auth.session);
  if (error) return dbError(error);

  // Replace the tag set.
  let tagIds: string[] = [];
  if (tags.length) {
    const { data: tagRows, error: tagError } = await db.from("tags").upsert(tags, { onConflict: "slug" }).select("id");
    if (tagError) return dbError(tagError);
    tagIds = (tagRows ?? []).map((t) => t.id as string);
  }
  const del = await db.from("article_tags").delete().eq("article_id", data.id);
  if (del.error) return dbError(del.error);
  if (tagIds.length) {
    const ins = await db.from("article_tags").insert(tagIds.map((tag_id) => ({ article_id: data.id, tag_id })));
    if (ins.error) return dbError(ins.error);
  }

  refreshPublic("articles", parsed.data.slug);
  if (!isId(id)) redirect(`/admin/insights/${data.id}?created=1`);
  return { ok: true, message: row.status === "published" ? "Article saved and published." : "Draft saved." };
}

export async function setPublished(formData: FormData) {
  const auth = await authorize("staff");
  if (!auth.ok) redirect("/admin/login");
  const kind = String(formData.get("kind")) as Kind;
  const id = String(formData.get("id") ?? "");
  if (!(kind in listPath) || !isId(id)) return;
  const status = formData.get("publish") === "1" ? "published" : "draft";
  const { data, error } = await auth.session.supabase.from(kind).update({ status }).eq("id", id).select("slug").maybeSingle();
  if (error) console.error("[admin] publish toggle failed:", error.code);
  refreshPublic(kind, data?.slug as string | undefined);
}

export async function deleteContent(formData: FormData) {
  const auth = await authorize("staff");
  if (!auth.ok) redirect("/admin/login");
  const kind = String(formData.get("kind")) as Kind;
  const id = String(formData.get("id") ?? "");
  if (!(kind in listPath) || !isId(id) || formData.get("confirm") !== "DELETE") return;
  const { data, error } = await auth.session.supabase.from(kind).delete().eq("id", id).select("slug").maybeSingle();
  if (error) {
    console.error("[admin] delete failed:", error.code);
    redirect(`${listPath[kind]}?error=delete`);
  }
  refreshPublic(kind, data?.slug as string | undefined);
  redirect(`${listPath[kind]}?deleted=1`);
}
