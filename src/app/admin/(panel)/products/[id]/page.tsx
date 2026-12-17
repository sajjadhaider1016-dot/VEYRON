import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireStaff } from "@/lib/auth/session";
import { productFromRow, type ProductRow } from "@/lib/content/mappers";
import { imagesToLines } from "@/lib/admin/content-schemas";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { FormSection, publishOptions, SelectField, TextArea, TextField } from "@/components/admin/fields";
import { EditorChrome } from "@/components/admin/EditorChrome";
import { productStatusLabel } from "@/content/types";
import { saveProduct } from "../../content-actions";

export const metadata: Metadata = { title: "Edit product" };
export const instant = false;

const statusOptions = Object.entries(productStatusLabel).map(([value, label]) => ({ value, label }));

export default async function EditProductPage({ params, searchParams }: PageProps<"/admin/products/[id]">) {
  const { supabase } = await requireStaff();
  const { id } = await params;
  const sp = await searchParams;
  const isNew = id === "new";
  if (!isNew && !z.uuid().safeParse(id).success) notFound();
  let p = null;
  if (!isNew) {
    const { data } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    p = productFromRow(data as ProductRow);
  }

  return (
    <div className="space-y-6">
      <EditorChrome kind="products" id={isNew ? null : id} back="/admin/products" backLabel="All products" title={isNew ? "New product" : p!.name} created={sp.created === "1"} label="product" />
      <ActionForm action={saveProduct.bind(null, isNew ? null : id)} className="max-w-5xl">
        <FormSection title="Basics">
          <TextField name="name" label="Name" defaultValue={p?.name} required maxLength={80} />
          <TextField name="slug" label="URL slug" hint="Leave empty to create from the name" defaultValue={p?.slug} maxLength={80} />
          <TextField name="tagline" label="Tagline" defaultValue={p?.tagline} maxLength={160} className="md:col-span-2" />
          <TextArea name="description" label="Description" defaultValue={p?.description} rows={5} maxLength={2000} className="md:col-span-2" />
          <TextField name="category" label="Category" defaultValue={p?.category} maxLength={80} />
          <SelectField name="product_status" label="Product status" hint="Shown publicly. Must be true." defaultValue={p?.productStatus ?? "in_development"} options={statusOptions} />
          <TextArea name="features" label="Features" hint="One per line" defaultValue={p?.features.join("\n")} rows={6} />
          <TextArea name="note" label="Note" defaultValue={p?.note} rows={6} maxLength={1000} />
        </FormSection>
        <FormSection title="Links and media">
          <TextField name="product_url" label="Product website" hint="https:// only" defaultValue={p?.productUrl} />
          <div />
          <TextField name="cta_label" label="Button label" defaultValue={p?.ctaLabel} maxLength={60} placeholder="Register interest" />
          <TextField name="cta_href" label="Button link" hint="/path or https://" defaultValue={p?.ctaHref} />
          <TextArea
            name="screenshots"
            label="Screenshots"
            hint="One per line: /path-or-https-url | alt text | caption. Real screenshots only."
            defaultValue={p ? imagesToLines(p.screenshots) : ""}
            rows={3}
            mono
            className="md:col-span-2"
          />
        </FormSection>
        <FormSection title="Publishing">
          <SelectField name="status" label="Status" defaultValue={p?.status ?? "draft"} options={publishOptions} />
          <TextField name="sort_order" label="Order" type="number" defaultValue={p?.sortOrder ?? 100} hint="Lower numbers first" />
        </FormSection>
        <SubmitButton>{isNew ? "Create product" : "Save changes"}</SubmitButton>
      </ActionForm>
    </div>
  );
}
