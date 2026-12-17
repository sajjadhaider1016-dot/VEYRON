import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/auth/session";
import { leadStatusLabel, type LeadStatus } from "@/lib/admin/leads";
import { EmptyState, Notice, PageHeader, Panel } from "@/components/admin/ui";
import { daysAgoIso, formatDate, todayIso } from "@/lib/utils";
import { labelFor, serviceOptions } from "@/lib/validation/contact";

export const metadata: Metadata = { title: "Overview" };
export const instant = false;

function Metric({ label, value, href, note }: { label: string; value: number | string; href?: string; note?: string }) {
  const body = (
    <>
      <p className="text-[0.82rem] text-graphite-muted">{label}</p>
      <p className="mt-2 text-[2rem] font-medium leading-none tracking-[-0.03em] tabular-nums">{value}</p>
      {note ? <p className="mt-2 text-[0.78rem] text-graphite-muted">{note}</p> : null}
    </>
  );
  return href ? (
    <Link href={href} className="block rounded-lg border border-graphite/10 bg-white p-5 hover:border-graphite/30">
      {body}
    </Link>
  ) : (
    <div className="rounded-lg border border-graphite/10 bg-white p-5">{body}</div>
  );
}

export default async function OverviewPage({ searchParams }: PageProps<"/admin">) {
  const session = await requireStaff();
  const db = session.supabase;
  const denied = (await searchParams).denied === "1";
  const isAdmin = session.role === "admin";
  const today = todayIso();
  const since = daysAgoIso(30);
  const count = (r: { count: number | null }) => r.count ?? 0;

  const [projects, products, articles, drafts] = await Promise.all([
    db.from("projects").select("id", { count: "exact", head: true }).eq("status", "published"),
    db.from("products").select("id", { count: "exact", head: true }).eq("status", "published"),
    db.from("articles").select("id", { count: "exact", head: true }).eq("status", "published"),
    db.from("articles").select("id", { count: "exact", head: true }).eq("status", "draft"),
  ]);

  let leadData: {
    total: number;
    fresh: number;
    recent: number;
    open: number;
    due: number;
    won: number;
    latest: { id: string; full_name: string; company: string; service: string; status: LeadStatus; created_at: string }[];
  } | null = null;

  if (isAdmin) {
    const active = () => db.from("leads").select("id", { count: "exact", head: true }).is("archived_at", null);
    const [total, fresh, recent, open, due, won, latest] = await Promise.all([
      active(),
      active().eq("status", "new"),
      active().gte("created_at", since),
      active().not("status", "in", "(won,lost)"),
      active().not("status", "in", "(won,lost)").lte("next_follow_up", today),
      active().eq("status", "won"),
      db.from("leads").select("id, full_name, company, service, status, created_at").is("archived_at", null).order("created_at", { ascending: false }).limit(6),
    ]);
    leadData = {
      total: count(total),
      fresh: count(fresh),
      recent: count(recent),
      open: count(open),
      due: count(due),
      won: count(won),
      latest: (latest.data ?? []) as NonNullable<typeof leadData>["latest"],
    };
  }

  return (
    <div className="space-y-8">
      <PageHeader title={`Welcome${session.fullName ? `, ${session.fullName.split(" ")[0]}` : ""}`} description="Figures below come directly from the database." />
      {denied ? <Notice tone="warn">That section is available to administrators only.</Notice> : null}

      {leadData ? (
        <section aria-labelledby="leads-metrics" className="space-y-3">
          <h2 id="leads-metrics" className="text-[0.95rem] font-medium">
            Leads
          </h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            <Metric label="New, not yet contacted" value={leadData.fresh} href="/admin/leads?status=new" />
            <Metric label="Open pipeline" value={leadData.open} href="/admin/leads?status=open" />
            <Metric label="Follow-ups due" value={leadData.due} href="/admin/leads?status=open&sort=follow_up" note="Due today or overdue" />
            <Metric label="Received in 30 days" value={leadData.recent} />
            <Metric label="Won" value={leadData.won} href="/admin/leads?status=won" />
            <Metric label="All active leads" value={leadData.total} href="/admin/leads" />
          </div>
        </section>
      ) : null}

      <section aria-labelledby="content-metrics" className="space-y-3">
        <h2 id="content-metrics" className="text-[0.95rem] font-medium">
          Published content
        </h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Metric label="Projects" value={count(projects)} href="/admin/projects" />
          <Metric label="Products" value={count(products)} href="/admin/products" />
          <Metric label="Articles" value={count(articles)} href="/admin/insights" />
          <Metric label="Article drafts" value={count(drafts)} href="/admin/insights" />
        </div>
      </section>

      {leadData ? (
        <Panel title="Latest enquiries" actions={<Link href="/admin/leads" className="text-[0.85rem] text-signal-600 hover:underline">All leads</Link>}>
          {leadData.latest.length ? (
            <ul className="divide-y divide-graphite/10">
              {leadData.latest.map((l) => (
                <li key={l.id}>
                  <Link href={`/admin/leads/${l.id}`} className="flex flex-wrap items-center justify-between gap-3 py-3 hover:text-signal-600">
                    <span>
                      <span className="font-medium">{l.full_name}</span>
                      <span className="text-graphite-muted"> · {l.company}</span>
                    </span>
                    <span className="flex items-center gap-4 text-[0.85rem] text-graphite-muted">
                      <span>{labelFor(serviceOptions, l.service)}</span>
                      <span className="rounded-full bg-paper-2 px-2 py-0.5 text-graphite">{leadStatusLabel[l.status]}</span>
                      <span>{formatDate(l.created_at)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No enquiries yet">New enquiries from the contact form will appear here.</EmptyState>
          )}
        </Panel>
      ) : null}
    </div>
  );
}
