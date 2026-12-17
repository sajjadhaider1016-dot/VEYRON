import "server-only";
import { db, ensureLeadTable } from "@/lib/contact/store";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/contact/schema";

export type Lead = {
  id: string;
  created_at: Date;
  updated_at: Date;
  name: string;
  email: string;
  company: string;
  website: string | null;
  industry: string | null;
  service: string;
  budget: string | null;
  message: string;
  preferred_contact: string | null;
  phone: string | null;
  discovery_call: boolean;
  availability: string | null;
  estimate: string | null;
  status: LeadStatus;
  notes: string | null;
};

export function leadsDatabaseConfigured() {
  return !!db();
}

export async function listLeads(status?: LeadStatus) {
  const s = db();
  if (!s) return [];
  await ensureLeadTable();
  const rows = status
    ? await s<Lead[]>`select * from inquiries where status = ${status} order by created_at desc limit 500`
    : await s<Lead[]>`select * from inquiries order by created_at desc limit 500`;
  return rows;
}

export async function countByStatus() {
  const s = db();
  const out = Object.fromEntries(LEAD_STATUSES.map((k) => [k, 0])) as Record<LeadStatus, number>;
  if (!s) return out;
  await ensureLeadTable();
  const rows = await s<{ status: string; n: number }[]>`select status, count(*)::int as n from inquiries group by status`;
  for (const r of rows) if ((LEAD_STATUSES as readonly string[]).includes(r.status)) out[r.status as LeadStatus] = r.n;
  return out;
}

export async function updateLead(id: string, status: LeadStatus, notes: string) {
  const s = db();
  if (!s) throw new Error("Database not configured");
  await ensureLeadTable();
  const r = await s`update inquiries set status = ${status}, notes = ${notes || null}, updated_at = now() where id = ${id}`;
  return r.count === 1;
}
