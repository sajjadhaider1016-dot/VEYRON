"use client";

import { useActionState } from "react";
import { saveLead, type UpdateState } from "../actions";
import { LEAD_STATUSES, LEAD_STATUS_LABEL, type LeadStatus } from "@/lib/contact/schema";

export function LeadEditor({ id, status, notes }: { id: string; status: LeadStatus; notes: string }) {
  const [state, action, pending] = useActionState<UpdateState, FormData>(saveLead, {});
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      <label className="block">
        <span className="label text-dim">Status</span>
        <select name="status" defaultValue={status} className="mt-1 block w-full border border-line-strong bg-ink px-3 py-2 text-sm text-fg">
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {LEAD_STATUS_LABEL[s]}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="label text-dim">Private notes</span>
        <textarea name="notes" defaultValue={notes} rows={3} maxLength={5000} className="mt-1 block w-full border border-line-strong bg-ink px-3 py-2 text-sm text-fg" />
      </label>
      <div className="flex items-center gap-4">
        <button type="submit" disabled={pending} className="border border-blue/60 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-blue hover:bg-blue/10 disabled:opacity-60">
          {pending ? "Saving…" : "Save"}
        </button>
        <span aria-live="polite" className="text-xs">
          {state.error ? <span className="text-bad">{state.error}</span> : state.ok ? <span className="text-ok">Saved</span> : null}
        </span>
      </div>
    </form>
  );
}
