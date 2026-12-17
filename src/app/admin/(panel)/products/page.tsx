import type { Metadata } from "next";
import { requireStaff } from "@/lib/auth/session";
import { ContentList } from "@/components/admin/ContentList";
import { productStatusLabel, type ProductStatus } from "@/content/types";

export const metadata: Metadata = { title: "Products" };
export const instant = false;

export default async function AdminProductsPage({ searchParams }: PageProps<"/admin/products">) {
  const { supabase } = await requireStaff();
  const sp = await searchParams;
  const { data } = await supabase.from("products").select("id, name, slug, status, updated_at, product_status").order("sort_order").order("name");
  return (
    <ContentList
      kind="products"
      title="Products"
      description="VYRON's own software on /products. The product status must reflect reality: In development, Beta or Available."
      base="/admin/products"
      publicBase="products"
      flash={{ deleted: sp.deleted === "1", error: sp.error === "delete" }}
      items={(data ?? []).map((p) => ({ ...p, title: p.name, meta: productStatusLabel[p.product_status as ProductStatus] }))}
    />
  );
}
