import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/session";
import { leadPriorities, leadStatuses, leadStatusLabel, type LeadRow, type LeadStatus } from "@/lib/admin/leads";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { btn, inputCls, Label, PageHeader, Panel } from "@/components/admin/ui";
import { budgetOptions, labelFor, serviceOptions, timelineOptions } from "@/lib/validation/contact";
import { formatDate } from "@/lib/utils";
import { addNote, deleteLead, setArchived, updateLead } from "../actions";

export const metadata: Metadata = { title: "Lead" };
export const instant = false;

type Note = { id: string; body: string; created_at: string; author: { email: string } | null };
type Activity = { id: string; type: string; details: Record<string, string>; created_at: string; actor: { email: string } | null };

function describe(a: Activity): string {
  const s = (v: string) => leadStatusLabel[v as LeadStatus] ?? v;
  switch (a.type) {
    case "created":
      return "Enquiry received from the website";
    case "status_changed":
      return `Status changed from ${s(a.details.from)} to ${s(a.details.to)}`;
    case "priority_changed":
      return `Priority changed from ${a.details.from} to ${a.details.to}`;
    case "follow_up_changed":
      return a.details.to ? `Follow-up set for ${formatDate(a.details.to)}` : "Follow-up date cleared";
    case "value_changed":
      return a.details.to ? `Estimated value set to ${Number(a.details.to).toLocaleString("en-US")}` : "Estimated value cleared";
    case "note_added":
      return "Note added";
    case "archived":
      return "Archived";
    case "restored":
      return "Restored from archive";
    default:
      return "Updated";
  }
}

export default async function LeadPage({ params }: PageProps<"/admin/leads/[id]">) {
  const session = await requireAdmin();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const db = session.supabase;

  const [{ data: lead }, { data: notes }, { data: activity }] = await Promise.all([
    db.from("leads").select("*").eq("id", id).maybeSingle(),
    db.from("lead_notes").select("id, body, created_at, author:profiles(email)").eq("lead_id", id).order("created_at", { ascending: false }),
    db.from("lead_activities").select("id, type, details, created_at, actor:profiles(email)").eq("lead_id", id).order("created_at", { ascending: false }).limit(100),
  ]);
  if (!lead) notFound();
  const l = lead as LeadRow;

  const facts: [string, React.ReactNode][] = [
    ["Email", <a key="e" href={`mailto:${l.email}`} className={btn.link}>{l.email}</a>],
    ["Company", l.company],
    ["Website", l.website ? <a key="w" href={l.website} target="_blank" rel="noopener noreferrer nofollow" className={btn.link}>{l.website.replace(/^https?:\/\//, "")}</a> : "—"],
    ["Country", l.country],
    ["Service", labelFor(serviceOptions, l.service)],
    ["Budget", l.budget_range ? labelFor(budgetOptions, l.budget_range) : "Not given"],
    ["Timeline", l.timeline ? labelFor(timelineOptions, l.timeline) : "Not given"],
    ["Received", formatDate(l.created_at, { dateStyle: "medium", timeStyle: "short" }) + " UTC"],
    ["Source", l.source],
  ];

  return (
    <div className="space-y-6">
      <Link href="/admin/leads" className="inline-flex items-center gap-1.5 text-[0.88rem] text-graphite-muted hover:text-graphite">
        <ArrowLeft aria-hidden="true" className="size-4" /> All leads
      </Link>
      <PageHeader
        title={l.full_name}
        description={
          <>
            {l.company} · {leadStatusLabel[l.status]}
            {l.archived_at ? <strong className="ml-2 font-medium text-danger-ink">Archived</strong> : null}
          </>
        }
        actions={
          <>
            <form action={setArchived}>
              <input type="hidden" name="id" value={l.id} />
              <input type="hidden" name="archive" value={l.archived_at ? "0" : "1"} />
              <button type="submit" className={btn.secondary}>
                {l.archived_at ? "Restore" : "Archive"}
              </button>
            </form>
            <ConfirmDialog
              trigger="Delete"
              title="Delete this lead permanently?"
              description={
                <p>
                  This removes {l.full_name}&apos;s enquiry, its notes and its activity history. It cannot be undone. To keep a record, archive the
                  lead instead.
                </p>
              }
              action={deleteLead}
              hidden={{ id: l.id }}
            />
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <Panel title="Enquiry">
            <dl className="grid gap-x-6 gap-y-3 text-[0.9rem] sm:grid-cols-2">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.78rem] text-graphite-muted">{k}</dt>
                  <dd className="mt-0.5 break-words">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-6 text-[0.78rem] text-graphite-muted">Message</h3>
            <p className="mt-1 whitespace-pre-wrap break-words text-[0.95rem] leading-relaxed">{l.description}</p>
          </Panel>

          <Panel title="Private notes">
            <ActionForm action={addNote.bind(null, l.id)} resetOnSuccess>
              <Label htmlFor="note">Add a note</Label>
              <textarea id="note" name="body" rows={3} maxLength={5000} required className={inputCls} />
              <SubmitButton pendingLabel="Adding…">Add note</SubmitButton>
            </ActionForm>
            {notes?.length ? (
              <ul className="mt-6 space-y-4">
                {(notes as unknown as Note[]).map((n) => (
                  <li key={n.id} className="rounded-md bg-paper p-4">
                    <p className="whitespace-pre-wrap break-words text-[0.92rem]">{n.body}</p>
                    <p className="mt-2 text-[0.78rem] text-graphite-muted">
                      {n.author?.email ?? "Former user"} · {formatDate(n.created_at, { dateStyle: "medium", timeStyle: "short" })}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-[0.88rem] text-graphite-muted">No notes yet. Notes are visible to administrators only.</p>
            )}
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Pipeline">
            <ActionForm action={updateLead.bind(null, l.id)}>
              <div>
                <Label htmlFor="status">Status</Label>
                <select id="status" name="status" defaultValue={l.status} className={inputCls}>
                  {leadStatuses.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <select id="priority" name="priority" defaultValue={l.priority} className={inputCls}>
                  {leadPriorities.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="next_follow_up">Next follow-up</Label>
                <input id="next_follow_up" name="next_follow_up" type="date" defaultValue={l.next_follow_up ?? ""} className={inputCls} />
              </div>
              <div>
                <Label htmlFor="estimated_value" hint="USD, optional">
                  Estimated value
                </Label>
                <input id="estimated_value" name="estimated_value" inputMode="decimal" defaultValue={l.estimated_value ?? ""} className={inputCls} />
              </div>
              <SubmitButton>Save changes</SubmitButton>
            </ActionForm>
          </Panel>

          <Panel title="Activity">
            {activity?.length ? (
              <ol className="relative space-y-4 border-l border-graphite/15 pl-5">
                {(activity as unknown as Activity[]).map((a) => (
                  <li key={a.id} className="relative">
                    <span aria-hidden="true" className="absolute -left-[1.6rem] top-1.5 size-2 rounded-full bg-signal-600" />
                    <p className="text-[0.88rem]">{describe(a)}</p>
                    <p className="text-[0.76rem] text-graphite-muted">
                      {a.actor?.email ?? "System"} · {formatDate(a.created_at, { dateStyle: "medium", timeStyle: "short" })}
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-[0.88rem] text-graphite-muted">No activity recorded.</p>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
