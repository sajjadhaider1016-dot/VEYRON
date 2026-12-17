import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireStaff } from "@/lib/auth/session";
import { ARTICLE_SELECT, articleFromRow, type ArticleRow } from "@/lib/content/mappers";
import { imagesToLines } from "@/lib/admin/content-schemas";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { FormSection, publishOptions, SelectField, TextArea, TextField } from "@/components/admin/fields";
import { EditorChrome } from "@/components/admin/EditorChrome";
import { MarkdownEditor } from "@/components/admin/MarkdownEditor";
import { saveArticle } from "../../content-actions";

export const metadata: Metadata = { title: "Edit article" };
export const instant = false;

export default async function EditArticlePage({ params, searchParams }: PageProps<"/admin/insights/[id]">) {
  const { supabase } = await requireStaff();
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  if (!isNew && !z.uuid().safeParse(id).success) notFound();
  let a = null;
  if (!isNew) {
    const { data } = await supabase.from("articles").select(ARTICLE_SELECT).eq("id", id).maybeSingle();
    if (!data) notFound();
    a = articleFromRow(data as unknown as ArticleRow);
  }
  const { data: categories } = await supabase.from("categories").select("name").order("name");

  return (
    <div className="space-y-6">
      <EditorChrome kind="articles" id={isNew ? null : id} back="/admin/insights" backLabel="All articles" title={isNew ? "New article" : a!.title} created={sp.created === "1"} label="article" />
      <ActionForm action={saveArticle.bind(null, isNew ? null : id)} className="max-w-5xl">
        <FormSection title="Article">
          <TextField name="title" label="Title" defaultValue={a?.title} required maxLength={160} className="md:col-span-2" />
          <TextField name="slug" label="URL slug" hint="Leave empty to create from the title" defaultValue={a?.slug} maxLength={100} />
          <TextField name="author" label="Author" defaultValue={a?.author ?? "VYRON"} maxLength={80} />
          <TextArea name="excerpt" label="Excerpt" hint="Shown in lists and search results" defaultValue={a?.excerpt} rows={3} maxLength={400} className="md:col-span-2" />
          <div className="md:col-span-2">
            <MarkdownEditor name="body" defaultValue={a?.body ?? ""} />
          </div>
        </FormSection>
        <FormSection title="Organisation">
          <div>
            <TextField name="category" label="Category" hint="Choose or type a new one" defaultValue={a?.category?.name} maxLength={60} list="categories" />
            <datalist id="categories">
              {(categories ?? []).map((c) => (
                <option key={c.name} value={c.name} />
              ))}
            </datalist>
          </div>
          <TextField name="tags" label="Tags" hint="Comma separated" defaultValue={a?.tags.map((t) => t.name).join(", ")} />
          <TextArea name="cover_image" label="Cover image" hint="Optional: /path-or-https-url | alt text" defaultValue={a?.coverImage ? imagesToLines([a.coverImage]) : ""} rows={2} mono className="md:col-span-2" />
        </FormSection>
        <FormSection title="Search engines">
          <TextField name="seo_title" label="SEO title" hint="Up to 70 characters" defaultValue={a?.seoTitle} maxLength={70} />
          <TextField name="seo_description" label="SEO description" hint="Up to 170 characters" defaultValue={a?.seoDescription} maxLength={170} />
        </FormSection>
        <FormSection title="Publishing">
          <SelectField name="status" label="Status" defaultValue={a?.status ?? "draft"} options={publishOptions} />
          <TextField
            name="published_at"
            label="Publish date (UTC)"
            hint="Empty = now when published"
            type="datetime-local"
            defaultValue={a?.publishedAt ? a.publishedAt.slice(0, 16) : ""}
          />
        </FormSection>
        <SubmitButton>{isNew ? "Create article" : "Save changes"}</SubmitButton>
      </ActionForm>
    </div>
  );
}
