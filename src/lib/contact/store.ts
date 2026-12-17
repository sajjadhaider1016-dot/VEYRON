import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";
import type { Inquiry } from "./schema";

export type StoredInquiry = Inquiry & { id: string; createdAt: string };

type SinkResult = { sink: "database" | "file" | "email"; ok: boolean; error?: string };

let sql: ReturnType<typeof postgres> | null = null;
let tableReady: Promise<void> | null = null;

export function db() {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;
  if (!sql) sql = postgres(url, { max: 3, idle_timeout: 20, connect_timeout: 10, prepare: false });
  return sql;
}

/** Creates or upgrades the inquiries table. Mirrors db/schema.sql so a fresh database works without a manual migration. */
export function ensureLeadTable() {
  const s = db();
  if (!s) return Promise.resolve();
  if (!tableReady)
    tableReady = (async () => {
      await s`create table if not exists inquiries (
        id uuid primary key,
        created_at timestamptz not null default now(),
        name text not null,
        email text not null,
        company text not null,
        service text not null,
        budget text,
        message text not null,
        status text not null default 'new'
      )`;
      await s`alter table inquiries
        add column if not exists updated_at timestamptz not null default now(),
        add column if not exists website text,
        add column if not exists industry text,
        add column if not exists preferred_contact text,
        add column if not exists phone text,
        add column if not exists discovery_call boolean not null default false,
        add column if not exists availability text,
        add column if not exists estimate text,
        add column if not exists notes text,
        add column if not exists source text`;
      await s`create index if not exists inquiries_created_at_idx on inquiries (created_at desc)`;
      await s`create index if not exists inquiries_status_idx on inquiries (status)`;
    })().catch((e) => {
      tableReady = null;
      throw e;
    });
  return tableReady;
}

async function saveToDatabase(i: StoredInquiry) {
  const s = db()!;
  await ensureLeadTable();
  await s`insert into inquiries (id, created_at, updated_at, name, email, company, website, industry, service, budget, message,
            preferred_contact, phone, discovery_call, availability, estimate, source)
          values (${i.id}, ${i.createdAt}, ${i.createdAt}, ${i.name}, ${i.email}, ${i.company}, ${i.website || null}, ${i.industry || null},
            ${i.service}, ${i.budget || null}, ${i.message}, ${i.preferredContact}, ${i.phone || null}, ${!!i.discoveryCall},
            ${i.availability || null}, ${i.estimate || null}, ${"website"})`;
}

function fileStoreEnabled() {
  const flag = process.env.CONTACT_FILE_STORE?.trim().toLowerCase();
  if (flag === "false") return false;
  return flag === "true" || process.env.NODE_ENV !== "production";
}

async function saveToFile(i: StoredInquiry) {
  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "inquiries.jsonl"), JSON.stringify(i) + "\n", { encoding: "utf8", mode: 0o600 });
}

function emailConfigured() {
  return !!(process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_TO_EMAIL?.trim() && process.env.CONTACT_FROM_EMAIL?.trim());
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(i: StoredInquiry) {
  const rows: [string, string][] = [
    ["Name", i.name],
    ["Email", i.email],
    ["Company", i.company],
    ["Website", i.website || "Not given"],
    ["Industry", i.industry || "Not given"],
    ["Service", i.service],
    ["Budget", i.budget || "Not specified"],
    ["Preferred contact", i.preferredContact + (i.phone ? ` (${i.phone})` : "")],
    ["Discovery call", i.discoveryCall ? `Requested. Availability: ${i.availability || "not stated"}` : "Not requested"],
    ["Estimate", i.estimate || "None"],
    ["Received", i.createdAt],
    ["Reference", i.id],
  ];
  const html = `<h2>New VYRON inquiry</h2><table>${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${esc(v)}</td></tr>`)
    .join("")}</table><p style="white-space:pre-wrap">${esc(i.message)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${i.message}`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL,
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: i.email,
      subject: `${i.discoveryCall ? "Discovery call request" : "New inquiry"}: ${i.service} — ${i.company}`.slice(0, 180),
      html,
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
}

/** Which storage paths are configured. Used by the API and the contact page. */
export function contactConfig() {
  return { database: !!process.env.DATABASE_URL?.trim(), file: fileStoreEnabled(), email: emailConfigured() };
}

/**
 * Persists an inquiry to every configured sink.
 * Returns ok only if at least one sink succeeded, so the visitor never sees a
 * success message for an inquiry that was not saved or delivered.
 */
export async function storeInquiry(inquiry: Inquiry): Promise<{ ok: boolean; configured: boolean; id: string; results: SinkResult[] }> {
  const record: StoredInquiry = { ...inquiry, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  const cfg = contactConfig();
  const tasks: Promise<SinkResult>[] = [];
  const wrap = (sink: SinkResult["sink"], fn: () => Promise<void>) =>
    fn().then(
      () => ({ sink, ok: true }),
      (e: unknown) => {
        console.error(`[contact] ${sink} sink failed:`, e instanceof Error ? e.message : e);
        return { sink, ok: false, error: "failed" };
      },
    );
  if (cfg.database) tasks.push(wrap("database", () => saveToDatabase(record)));
  else if (cfg.file) tasks.push(wrap("file", () => saveToFile(record)));
  if (cfg.email) tasks.push(wrap("email", () => sendEmail(record)));
  const results = await Promise.all(tasks);
  return { ok: results.some((r) => r.ok), configured: tasks.length > 0, id: record.id, results };
}
