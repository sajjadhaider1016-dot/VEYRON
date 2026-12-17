/**
 * Seeds the database with the verified content in src/content (projects,
 * products, articles, categories, tags). Safe to run repeatedly: rows are
 * upserted by slug, so edits made later in /admin are overwritten only for
 * the seeded slugs, and only when --force is passed.
 *
 *   npm run db:seed            # insert missing rows only
 *   npm run db:seed -- --force # also overwrite seeded rows with the file content
 *
 * Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the environment
 * (for example from .env.local, loaded by the npm script).
 */
import { createClient } from "@supabase/supabase-js";
import { seedProjects } from "../src/content/projects";
import { seedProducts } from "../src/content/products";
import { seedArticles } from "../src/content/articles";
import { productToRow, projectToRow } from "../src/lib/content/mappers";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
const force = process.argv.includes("--force");

if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. See ENVIRONMENT.md.");
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

async function upsert(table: string, rows: Record<string, unknown>[], onConflict = "slug") {
  if (!rows.length) return [] as { id: string; slug: string }[];
  const { data, error } = await db
    .from(table)
    .upsert(rows as never, { onConflict, ignoreDuplicates: !force })
    .select("id, slug");
  if (error) throw new Error(`${table}: ${error.message}`);
  // With ignoreDuplicates, existing rows are not returned; read them back.
  const { data: all, error: readError } = await db.from(table).select("id, slug").in("slug", rows.map((r) => r.slug as string));
  if (readError) throw new Error(`${table}: ${readError.message}`);
  console.log(`${table}: ${data?.length ?? 0} written, ${all?.length ?? 0} present`);
  return (all ?? []) as { id: string; slug: string }[];
}

async function main() {
  await upsert("projects", seedProjects.map(projectToRow));
  await upsert("products", seedProducts.map(productToRow));

  const categories = Array.from(new Map(seedArticles.filter((a) => a.category).map((a) => [a.category!.slug, a.category!])).values());
  const catIds = new Map((await upsert("categories", categories.map((c) => ({ slug: c.slug, name: c.name })))).map((c) => [c.slug, c.id]));

  const tags = Array.from(new Map(seedArticles.flatMap((a) => a.tags).map((t) => [t.slug, t])).values());
  const tagIds = new Map((await upsert("tags", tags.map((t) => ({ slug: t.slug, name: t.name })))).map((t) => [t.slug, t.id]));

  const articleIds = new Map(
    (
      await upsert(
        "articles",
        seedArticles.map((a) => ({
          slug: a.slug,
          title: a.title,
          excerpt: a.excerpt,
          body: a.body,
          author: a.author,
          status: a.status,
          published_at: a.publishedAt,
          seo_title: a.seoTitle,
          seo_description: a.seoDescription,
          cover_image: a.coverImage,
          category_id: a.category ? (catIds.get(a.category.slug) ?? null) : null,
        })),
      )
    ).map((a) => [a.slug, a.id]),
  );

  const links = seedArticles.flatMap((a) =>
    a.tags.map((t) => ({ article_id: articleIds.get(a.slug)!, tag_id: tagIds.get(t.slug)! })).filter((l) => l.article_id && l.tag_id),
  );
  if (links.length) {
    const { error } = await db.from("article_tags").upsert(links, { onConflict: "article_id,tag_id", ignoreDuplicates: true });
    if (error) throw new Error(`article_tags: ${error.message}`);
    console.log(`article_tags: ${links.length} linked`);
  }
  console.log("Seed complete.");
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
