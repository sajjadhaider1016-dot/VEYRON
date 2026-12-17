import Link from "next/link";
import { Plus } from "lucide-react";
import { setPublished } from "@/app/admin/(panel)/content-actions";
import { btn, EmptyState, Notice, PageHeader } from "./ui";
import { formatDate } from "@/lib/utils";

const publicHref = (base: string, slug: string) => (base === "products" ? `/products#${slug}` : `/${base}/${slug}`);

export type ContentListItem = { id: string; title: string; slug: string; status: "draft" | "published"; updated_at: string; meta?: string };

/** Table of content items with publish/unpublish toggles. Used by projects, products and insights. */
export function ContentList({
  kind,
  title,
  description,
  base,
  publicBase,
  items,
  flash,
}: {
  kind: "projects" | "products" | "articles";
  title: string;
  description: string;
  base: string;
  publicBase: string;
  items: ContentListItem[];
  flash?: { deleted?: boolean; error?: boolean };
}) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={
          <Link href={`${base}/new`} className={btn.primary}>
            <Plus aria-hidden="true" className="size-4" /> New
          </Link>
        }
      />
      {flash?.deleted ? <Notice tone="success">Deleted.</Notice> : null}
      {flash?.error ? <Notice tone="error">That item could not be deleted. Please try again.</Notice> : null}
      {items.length ? (
        <div className="overflow-x-auto rounded-lg border border-graphite/10 bg-white">
          <table className="w-full min-w-[44rem] text-left text-[0.9rem]">
            <caption className="sr-only">{title}</caption>
            <thead className="border-b border-graphite/10 text-[0.78rem] text-graphite-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Title</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                <th scope="col" className="px-4 py-3 font-medium">Updated</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite/10">
              {items.map((i) => (
                <tr key={i.id}>
                  <td className="px-4 py-3">
                    <Link href={`${base}/${i.id}`} className="font-medium hover:text-signal-600">
                      {i.title}
                    </Link>
                    <div className="text-[0.8rem] text-graphite-muted">
                      {publicHref(publicBase, i.slug)}
                      {i.meta ? ` · ${i.meta}` : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={i.status === "published" ? "rounded-full bg-ok/15 px-2 py-0.5 text-[0.8rem]" : "rounded-full bg-paper-2 px-2 py-0.5 text-[0.8rem]"}>
                      {i.status === "published" ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-graphite-muted">{formatDate(i.updated_at)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-3 text-[0.85rem]">
                      {i.status === "published" ? (
                        <a href={publicHref(publicBase, i.slug)} target="_blank" rel="noopener noreferrer" className={btn.link}>
                          View<span className="sr-only"> {i.title} (opens in a new tab)</span>
                        </a>
                      ) : null}
                      <form action={setPublished}>
                        <input type="hidden" name="kind" value={kind} />
                        <input type="hidden" name="id" value={i.id} />
                        <input type="hidden" name="publish" value={i.status === "published" ? "0" : "1"} />
                        <button type="submit" className={btn.link}>
                          {i.status === "published" ? "Unpublish" : "Publish"}
                          <span className="sr-only"> {i.title}</span>
                        </button>
                      </form>
                      <Link href={`${base}/${i.id}`} className={btn.link}>
                        Edit<span className="sr-only"> {i.title}</span>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title="Nothing here yet">
          <Link href={`${base}/new`} className={btn.link}>
            Create the first one
          </Link>
        </EmptyState>
      )}
    </div>
  );
}
