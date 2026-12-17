import type { Metadata } from "next";
import { requireStaff } from "@/lib/auth/session";
import { ContentList } from "@/components/admin/ContentList";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Insights" };
export const instant = false;

export default async function AdminInsightsPage({ searchParams }: PageProps<"/admin/insights">) {
  const { supabase } = await requireStaff();
  const sp = await searchParams;
  const { data } = await supabase
    .from("articles")
    .select("id, title, slug, status, updated_at, published_at, category:categories(name)")
    .order("published_at", { ascending: false, nullsFirst: true });
  return (
    <ContentList
      kind="articles"
      title="Insights"
      description="Articles on /insights. Drafts are never public. A published article with a future date appears on that date."
      base="/admin/insights"
      publicBase="insights"
      flash={{ deleted: sp.deleted === "1", error: sp.error === "delete" }}
      items={(data ?? []).map((a) => {
        const cat = a.category as unknown as { name: string } | null;
        return { ...a, meta: [cat?.name, a.published_at ? `Publish date ${formatDate(a.published_at)}` : null].filter(Boolean).join(" · ") };
      })}
    />
  );
}
