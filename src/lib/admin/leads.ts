/** Lead pipeline vocabulary shared by admin pages, actions and tests. */
export const leadStatuses = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "discovery_scheduled", label: "Discovery scheduled" },
  { value: "proposal_sent", label: "Proposal sent" },
  { value: "negotiation", label: "Negotiation" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
] as const;
export type LeadStatus = (typeof leadStatuses)[number]["value"];
export const leadStatusValues = leadStatuses.map((s) => s.value) as [LeadStatus, ...LeadStatus[]];
export const leadStatusLabel = Object.fromEntries(leadStatuses.map((s) => [s.value, s.label])) as Record<LeadStatus, string>;

export const leadPriorities = [
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High" },
] as const;
export type LeadPriority = (typeof leadPriorities)[number]["value"];
export const leadPriorityValues = leadPriorities.map((p) => p.value) as [LeadPriority, ...LeadPriority[]];

export type LeadRow = {
  id: string;
  full_name: string;
  email: string;
  company: string;
  website: string | null;
  country: string;
  service: string;
  budget_range: string | null;
  timeline: string | null;
  description: string;
  status: LeadStatus;
  priority: LeadPriority;
  estimated_value: number | null;
  source: string;
  next_follow_up: string | null;
  archived_at: string | null;
  created_at: string;
  updated_at: string;
};

export const LEAD_LIST_COLUMNS =
  "id, full_name, email, company, country, service, status, priority, estimated_value, next_follow_up, archived_at, created_at, updated_at";

/**
 * Escapes a value for CSV. Values that a spreadsheet would treat as a
 * formula (starting with = + - @ tab or carriage return) are prefixed with a
 * single quote so that opening the export cannot run anything.
 */
export function csvCell(value: unknown): string {
  let s = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function toCsv(headers: string[], rows: unknown[][]): string {
  return [headers, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n";
}

export type LeadFilters = { q: string; status: LeadStatus | "all" | "open"; sort: "newest" | "oldest" | "follow_up" | "value"; archived: boolean };

export function parseLeadFilters(sp: Record<string, string | string[] | undefined>): LeadFilters {
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const status = one("status");
  const sort = one("sort");
  return {
    q: one("q").trim().slice(0, 100),
    status: (leadStatusValues as string[]).includes(status) || status === "open" ? (status as LeadFilters["status"]) : "all",
    sort: (["newest", "oldest", "follow_up", "value"] as const).includes(sort as LeadFilters["sort"]) ? (sort as LeadFilters["sort"]) : "newest",
    archived: one("archived") === "1",
  };
}

/** Escapes characters with special meaning in PostgREST `ilike` filters and `or()` lists. */
export function escapeSearch(q: string): string {
  return q.replace(/[\\%_]/g, (c) => `\\${c}`).replace(/[,()*"]/g, " ");
}
