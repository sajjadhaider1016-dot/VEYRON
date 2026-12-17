import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireStaff } from "@/lib/auth/session";
import { projectFromRow, type ProjectRow } from "@/lib/content/mappers";
import { imagesToLines } from "@/lib/admin/content-schemas";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { CheckboxField, FormSection, publishOptions, SelectField, TextArea, TextField } from "@/components/admin/fields";
import { EditorChrome } from "@/components/admin/EditorChrome";
import { projectTypeLabel } from "@/content/types";
import { saveProject } from "../../content-actions";

export const metadata: Metadata = { title: "Edit project" };
export const instant = false;

const typeOptions = Object.entries(projectTypeLabel).map(([value, label]) => ({ value, label }));

export default async function EditProjectPage({ params, searchParams }: PageProps<"/admin/projects/[id]">) {
  const { supabase } = await requireStaff();
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  if (!isNew && !z.uuid().safeParse(id).success) notFound();
  let p = null;
  if (!isNew) {
    const { data } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    p = projectFromRow(data as ProjectRow);
  }

  return (
    <div className="space-y-6">
      <EditorChrome kind="projects" id={isNew ? null : id} back="/admin/projects" backLabel="All projects" title={isNew ? "New project" : p!.title} created={sp.created === "1"} label="project" />
      <ActionForm action={saveProject.bind(null, isNew ? null : id)} className="max-w-5xl">
        <FormSection title="Basics">
          <TextField name="title" label="Title" defaultValue={p?.title} required maxLength={120} />
          <TextField name="slug" label="URL slug" hint="Leave empty to create from the title" defaultValue={p?.slug} maxLength={80} />
          <TextArea name="summary" label="Summary" defaultValue={p?.summary} rows={3} maxLength={400} className="md:col-span-2" />
          <TextField name="category" label="Category" defaultValue={p?.category} maxLength={80} placeholder="Document intelligence" />
          <SelectField name="project_type" label="What is it?" hint="Be honest: this label is shown publicly" defaultValue={p?.projectType ?? "internal_product"} options={typeOptions} />
          <TextField name="year" label="Year" defaultValue={p?.year} maxLength={20} />
          <TextField name="external_url" label="Live link" hint="https:// only" defaultValue={p?.externalUrl} />
        </FormSection>
        <FormSection title="Case study">
          <TextArea name="challenge" label="Challenge" defaultValue={p?.challenge} rows={5} maxLength={4000} />
          <TextArea name="approach" label="Approach" defaultValue={p?.approach} rows={5} maxLength={4000} />
          <TextArea name="solution" label="Solution" defaultValue={p?.solution} rows={5} maxLength={4000} />
          <TextArea name="features" label="Features" hint="One per line" defaultValue={p?.features.join("\n")} rows={5} />
          <TextArea name="technologies" label="Technologies" hint="One per line" defaultValue={p?.technologies.join("\n")} rows={5} />
          <TextArea name="note" label="Ownership or honesty note" hint="Shown on the case study" defaultValue={p?.note} rows={5} maxLength={1000} />
          <TextArea
            name="gallery"
            label="Screenshots"
            hint="One per line: /path-or-https-url | alt text | caption. Real screenshots only."
            defaultValue={p ? imagesToLines(p.gallery) : ""}
            rows={4}
            mono
            className="md:col-span-2"
          />
        </FormSection>
        <FormSection title="Publishing">
          <SelectField name="status" label="Status" defaultValue={p?.status ?? "draft"} options={publishOptions} />
          <TextField name="sort_order" label="Order" type="number" defaultValue={p?.sortOrder ?? 100} hint="Lower numbers first" />
          <CheckboxField name="featured" label="Feature on the homepage" defaultChecked={p?.featured} />
        </FormSection>
        <SubmitButton>{isNew ? "Create project" : "Save changes"}</SubmitButton>
      </ActionForm>
    </div>
  );
}
