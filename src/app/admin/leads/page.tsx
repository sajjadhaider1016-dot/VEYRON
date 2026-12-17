import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin/auth";
import { countByStatus, leadsDatabaseConfigured, listLeads } from "@/lib/admin/leads";
import { LEAD_STATUSES, LEAD_STATUS_LABEL, normaliseWebsite, type LeadStatus } from "@/lib/contact/schema";
import { logout } from "../actions";
import { LeadEditor } from "./LeadEditor";

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });

async function Board({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  if (!(await isAdmin())) redirect("/admin");
  if (!leadsDatabaseConfigured())
    return (
      <p className="mt-10 max-w-xl border border-line-strong p-6 text-sm text-muted">
        <span className="text-fg">No database is configured.</span> Set <code className="font-mono text-silver">DATABASE_URL</code> to store
        and manage leads. Inquiries currently go only to the configured email or file store.
      </p>
    );
  const sp = await searchParams;
  const filter = (LEAD_STATUSES as readonly string[]).includes(sp.status ?? "") ? (sp.status as LeadStatus) : undefined;
  const [leads, counts] = await Promise.all([listLeads(filter), countByStatus()]);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <>
      <nav aria-label="Pipeline stages" className="mt-10 flex flex-wrap gap-2">
        <Link href="/admin/leads" className={`border px-3 py-1.5 text-sm ${!filter ? "border-cyan text-fg" : "border-line-strong text-muted hover:text-fg"}`}>
          All <span className="font-mono text-dim">{total}</span>
        </Link>
        {LEAD_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/leads?status=${s}`}
            className={`border px-3 py-1.5 text-sm ${filter === s ? "border-cyan text-fg" : "border-line-strong text-muted hover:text-fg"}`}
          >
            {LEAD_STATUS_LABEL[s]} <span className="font-mono text-dim">{counts[s]}</span>
          </Link>
        ))}
      </nav>

      {leads.length === 0 ? (
        <p className="mt-10 text-muted">No leads {filter ? `with status “${LEAD_STATUS_LABEL[filter]}”` : "yet"}.</p>
      ) : (
        <ul className="mt-10 border-t hairline">
          {leads.map((l) => (
            <li key={l.id} className="grid gap-6 border-b hairline py-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-dim">
                  {fmt.format(new Date(l.created_at))} UTC · {l.id.slice(0, 8).toUpperCase()}
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-fg">{l.name}</h2>
                <p className="text-muted">{l.company}</p>
                <p className="mt-2 text-sm">
                  <a href={`mailto:${l.email}`} className="text-cyan underline-offset-4 hover:underline">
                    {l.email}
                  </a>
                  {l.phone ? <span className="text-muted"> · {l.phone}</span> : null}
                </p>
                {l.website && (
                  <p className="mt-1 text-sm">
                    <a href={normaliseWebsite(l.website)} target="_blank" rel="noopener noreferrer nofollow" className="text-silver hover:text-fg">
                      {l.website}
                    </a>
                  </p>
                )}
              </div>
              <div className="space-y-3 text-sm lg:col-span-5">
                <p className="flex flex-wrap gap-2">
                  {[l.service, l.industry, l.budget, l.preferred_contact && `Prefers ${l.preferred_contact.toLowerCase()}`].filter(Boolean).map((t) => (
                    <span key={t} className="border hairline px-2 py-0.5 text-xs text-silver">
                      {t}
                    </span>
                  ))}
                  {l.discovery_call && <span className="border border-cyan/50 px-2 py-0.5 text-xs text-cyan">Discovery call requested</span>}
                </p>
                {l.availability && <p className="text-muted">Availability: {l.availability}</p>}
                <p className="whitespace-pre-wrap leading-relaxed text-fg/90">{l.message}</p>
                {l.estimate && <p className="border-l border-cyan/50 pl-3 text-xs leading-relaxed text-muted">Estimate: {l.estimate}</p>}
              </div>
              <div className="lg:col-span-3">
                <LeadEditor id={l.id} status={l.status} notes={l.notes ?? ""} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label text-dim">Private · lead pipeline</p>
          <h1 className="display mt-5 text-[clamp(2.2rem,5vw,4rem)] text-fg">Leads</h1>
        </div>
        <form action={logout}>
          <button type="submit" className="label border border-line-strong px-4 py-2 text-muted hover:text-fg">
            Sign out
          </button>
        </form>
      </div>
      <Suspense fallback={<p className="mt-10 text-muted">Loading leads…</p>}>
        <Board searchParams={searchParams as Promise<{ status?: string }>} />
      </Suspense>
    </>
  );
}
