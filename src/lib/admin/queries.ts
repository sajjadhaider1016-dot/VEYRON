import "server-only";
import type { StaffSession } from "@/lib/auth/session";
import { LEAD_LIST_COLUMNS, escapeSearch, type LeadFilters, type LeadRow } from "./leads";

type Db = StaffSession["supabase"];

/** Applies the list filters. Queries run as the signed-in user, so RLS still decides what is visible. */
export function leadQuery(db: Db, f: LeadFilters, columns = LEAD_LIST_COLUMNS) {
  let q = db.from("leads").select(columns, { count: "exact" });
  q = f.archived ? q.not("archived_at", "is", null) : q.is("archived_at", null);
  if (f.status === "open") q = q.not("status", "in", "(won,lost)");
  else if (f.status !== "all") q = q.eq("status", f.status);
  if (f.q) {
    const s = escapeSearch(f.q);
    q = q.or(`full_name.ilike.%${s}%,email.ilike.%${s}%,company.ilike.%${s}%,description.ilike.%${s}%`);
  }
  switch (f.sort) {
    case "oldest":
      return q.order("created_at", { ascending: true });
    case "follow_up":
      return q.order("next_follow_up", { ascending: true, nullsFirst: false }).order("created_at", { ascending: false });
    case "value":
      return q.order("estimated_value", { ascending: false, nullsFirst: false }).order("created_at", { ascending: false });
    default:
      return q.order("created_at", { ascending: false });
  }
}

export type LeadListRow = Pick<
  LeadRow,
  "id" | "full_name" | "email" | "company" | "country" | "service" | "status" | "priority" | "estimated_value" | "next_follow_up" | "archived_at" | "created_at" | "updated_at"
>;
