import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { leadQuery, type LeadListRow } from "@/lib/admin/queries";
import { leadStatuses, leadStatusLabel, parseLeadFilters } from "@/lib/admin/leads";
import { btn, EmptyState, inputCls, Notice, PageHeader } from "@/components/admin/ui";
import { labelFor, serviceOptions } from "@/lib/validation/contact";
import { cn, formatDate, todayIso } from "@/lib/utils";

export const metadata: Metadata = { title: "Leads" };
export const instant = false;

const PAGE_SIZE = 50;

const priorityCls = { high: "text-danger-ink font-medium", normal: "text-graphite-muted", low: "text-graphite-muted/70" } as const;

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  const session = await requireAdmin();
  const sp = await searchParams;
  const filters = parseLeadFilters(sp);
  const page = Math.max(1, Number(typeof sp.page === "string" ? sp.page : 1) || 1);
  const { data, count, error } = await leadQuery(session.supabase, filters).range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  const leads = (data ?? []) as unknown as LeadListRow[];
  const total = count ?? 0;
  const today = todayIso();

  const qs = new URLSearchParams();
  if (filters.q) qs.set("q", filters.q);
  if (filters.status !== "all") qs.set("status", filters.status);
  if (filters.sort !== "newest") qs.set("sort", filters.sort);
  if (filters.archived) qs.set("archived", "1");
  const pageHref = (p: number) => `/admin/leads?${new URLSearchParams({ ...Object.fromEntries(qs), page: String(p) })}`;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leads"
        description="Enquiries from the contact form. Only administrators can see this page."
        actions={
          <a href={`/admin/leads/export?${qs}`} className={btn.secondary}>
            <Download aria-hidden="true" className="size-4" /> Export CSV
          </a>
        }
      />
      {sp.deleted === "1" ? <Notice tone="success">The lead was permanently deleted.</Notice> : null}
      {error ? <Notice tone="error">Leads could not be loaded. Please refresh the page.</Notice> : null}

      <form method="get" className="grid gap-3 rounded-lg border border-graphite/10 bg-white p-4 md:grid-cols-[1fr_auto_auto_auto_auto]" role="search">
        <label className="sr-only" htmlFor="q">
          Search leads
        </label>
        <input id="q" name="q" type="search" defaultValue={filters.q} placeholder="Search name, email, company or message" className={inputCls} />
        <label className="sr-only" htmlFor="status">
          Status
        </label>
        <select id="status" name="status" defaultValue={filters.status} className={inputCls}>
          <option value="all">All statuses</option>
          <option value="open">Open pipeline</option>
          {leadStatuses.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="sort">
          Sort
        </label>
        <select id="sort" name="sort" defaultValue={filters.sort} className={inputCls}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="follow_up">Next follow-up</option>
          <option value="value">Highest value</option>
        </select>
        <label className="flex items-center gap-2 whitespace-nowrap px-1 text-[0.88rem]">
          <input type="checkbox" name="archived" value="1" defaultChecked={filters.archived} className="size-4 accent-signal-600" /> Archived
        </label>
        <button type="submit" className={btn.primary}>
          Apply
        </button>
      </form>

      <p className="text-[0.85rem] text-graphite-muted" aria-live="polite">
        {total} {total === 1 ? "lead" : "leads"}
        {filters.archived ? " in the archive" : ""}
      </p>

      {leads.length ? (
        <div className="overflow-x-auto rounded-lg border border-graphite/10 bg-white">
          <table className="w-full min-w-[56rem] text-left text-[0.9rem]">
            <caption className="sr-only">Leads</caption>
            <thead className="border-b border-graphite/10 text-[0.78rem] text-graphite-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Name</th>
                <th scope="col" className="px-4 py-3 font-medium">Service</th>
                <th scope="col" className="px-4 py-3 font-medium">Status</th>
                <th scope="col" className="px-4 py-3 font-medium">Priority</th>
                <th scope="col" className="px-4 py-3 font-medium">Follow-up</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Value</th>
                <th scope="col" className="px-4 py-3 font-medium">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-graphite/10">
              {leads.map((l) => (
                <tr key={l.id} className="hover:bg-paper/60">
                  <td className="px-4 py-3">
                    <Link href={`/admin/leads/${l.id}`} className="font-medium hover:text-signal-600">
                      {l.full_name}
                    </Link>
                    <div className="text-[0.82rem] text-graphite-muted">
                      {l.company} · {l.country}
                    </div>
                  </td>
                  <td className="px-4 py-3">{labelFor(serviceOptions, l.service)}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-paper-2 px-2 py-0.5 text-[0.82rem]">{leadStatusLabel[l.status]}</span>
                  </td>
                  <td className={cn("px-4 py-3 capitalize", priorityCls[l.priority])}>{l.priority}</td>
                  <td className={cn("px-4 py-3", l.next_follow_up && l.next_follow_up <= today && !["won", "lost"].includes(l.status) && "font-medium text-danger-ink")}>
                    {l.next_follow_up ? formatDate(l.next_follow_up) : "—"}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{l.estimated_value !== null ? Number(l.estimated_value).toLocaleString("en-US") : "—"}</td>
                  <td className="px-4 py-3 text-graphite-muted">{formatDate(l.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title={filters.q || filters.status !== "all" || filters.archived ? "No leads match these filters" : "No leads yet"}>
          {filters.q || filters.status !== "all" || filters.archived ? (
            <Link href="/admin/leads" className={btn.link}>
              Clear filters
            </Link>
          ) : (
            "Enquiries sent through the contact form will appear here."
          )}
        </EmptyState>
      )}

      {total > PAGE_SIZE ? (
        <nav aria-label="Pagination" className="flex items-center justify-between text-[0.9rem]">
          {page > 1 ? <Link href={pageHref(page - 1)} className={btn.secondary}>Previous</Link> : <span />}
          <span className="text-graphite-muted">
            Page {page} of {Math.ceil(total / PAGE_SIZE)}
          </span>
          {page * PAGE_SIZE < total ? <Link href={pageHref(page + 1)} className={btn.secondary}>Next</Link> : <span />}
        </nav>
      ) : null}
    </div>
  );
}
