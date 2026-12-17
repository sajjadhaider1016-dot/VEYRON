import type { Metadata } from "next";
import { requireStaff } from "@/lib/auth/session";
import { ContentList } from "@/components/admin/ContentList";
import { projectTypeLabel, type ProjectType } from "@/content/types";

export const metadata: Metadata = { title: "Projects" };
export const instant = false;

export default async function AdminProjectsPage({ searchParams }: PageProps<"/admin/projects">) {
  const { supabase } = await requireStaff();
  const sp = await searchParams;
  const { data } = await supabase.from("projects").select("id, title, slug, status, updated_at, project_type, featured").order("sort_order").order("title");
  return (
    <ContentList
      kind="projects"
      title="Projects"
      description="Case studies on /work. Label each project honestly: internal product, research, experiment or client work (with permission)."
      base="/admin/projects"
      publicBase="work"
      flash={{ deleted: sp.deleted === "1", error: sp.error === "delete" }}
      items={(data ?? []).map((p) => ({
        ...p,
        meta: `${projectTypeLabel[p.project_type as ProjectType]}${p.featured ? " · Featured" : ""}`,
      }))}
    />
  );
}
