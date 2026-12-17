import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";

/*
 * Verifies the database policies directly, as each kind of user:
 * anonymous visitor, signed-in editor, signed-in admin. The service role is
 * used only to create fixtures.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
const configured = Boolean(url && anonKey && serviceKey && process.env.E2E_ADMIN_PASSWORD);

const opts = { auth: { persistSession: false, autoRefreshToken: false } };
let anon: SupabaseClient, editor: SupabaseClient, admin: SupabaseClient, service: SupabaseClient;
let leadId = "";
let draftId = "";

async function signedIn(email: string, password: string) {
  const c = createClient(url, anonKey, opts);
  const { error } = await c.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return c;
}

describe.skipIf(!configured)("row level security", () => {
  beforeAll(async () => {
    anon = createClient(url, anonKey, opts);
    service = createClient(url, serviceKey, opts);
    editor = await signedIn(process.env.E2E_EDITOR_EMAIL!, process.env.E2E_EDITOR_PASSWORD!);
    admin = await signedIn(process.env.E2E_ADMIN_EMAIL!, process.env.E2E_ADMIN_PASSWORD!);
    const lead = await service
      .from("leads")
      .insert({
        submission_id: randomUUID(),
        full_name: "RLS Fixture",
        email: "rls@example.com",
        company: "Fixture Ltd",
        country: "UK",
        service: "other",
        description: "Fixture lead for row level security tests.",
        consent: true,
      })
      .select("id")
      .single();
    if (lead.error) throw lead.error;
    leadId = lead.data.id;
    const draft = await service.from("articles").insert({ slug: `rls-draft-${Date.now()}`, title: "RLS draft", status: "draft" }).select("id").single();
    if (draft.error) throw draft.error;
    draftId = draft.data.id;
  });

  afterAll(async () => {
    if (leadId) await service.from("leads").delete().eq("id", leadId);
    if (draftId) await service.from("articles").delete().eq("id", draftId);
  });

  it("anonymous visitors cannot read or write leads", async () => {
    const read = await anon.from("leads").select("id").eq("id", leadId);
    expect(read.data ?? []).toHaveLength(0);
    const insert = await anon.from("leads").insert({ full_name: "x" });
    expect(insert.error).not.toBeNull();
  });

  it("anonymous visitors cannot read notes, activity, profiles or rate limits", async () => {
    for (const table of ["lead_notes", "lead_activities", "profiles", "rate_limits"]) {
      const r = await anon.from(table).select("*").limit(1);
      expect(r.data ?? [], table).toHaveLength(0);
    }
  });

  it("anonymous visitors see published content but not drafts", async () => {
    const pub = await anon.from("projects").select("id").eq("status", "published");
    expect((pub.data ?? []).length).toBeGreaterThan(0);
    const draft = await anon.from("articles").select("id").eq("id", draftId);
    expect(draft.data ?? []).toHaveLength(0);
  });

  it("anonymous visitors cannot change content", async () => {
    const r = await anon.from("projects").update({ title: "hacked" }).eq("status", "published").select("id");
    expect(r.data ?? []).toHaveLength(0);
  });

  it("editors manage content but cannot see leads", async () => {
    const leads = await editor.from("leads").select("id").eq("id", leadId);
    expect(leads.data ?? []).toHaveLength(0);
    const draft = await editor.from("articles").select("id").eq("id", draftId);
    expect(draft.data).toHaveLength(1);
    const upd = await editor.from("articles").update({ excerpt: "edited by editor" }).eq("id", draftId).select("id");
    expect(upd.data).toHaveLength(1);
  });

  it("editors cannot change site settings", async () => {
    const r = await editor.from("site_settings").upsert({ key: "contact_email", value: "x@example.com", is_public: true }).select("key");
    expect(r.error).not.toBeNull();
  });

  it("users cannot promote themselves", async () => {
    const { data: me } = await editor.auth.getUser();
    await editor.from("profiles").update({ role: "admin" }).eq("id", me.user!.id);
    const check = await service.from("profiles").select("role").eq("id", me.user!.id).single();
    expect(check.data?.role).toBe("editor");
  });

  it("admins can read and update leads, and changes are logged", async () => {
    const read = await admin.from("leads").select("id").eq("id", leadId);
    expect(read.data).toHaveLength(1);
    const upd = await admin.from("leads").update({ status: "contacted" }).eq("id", leadId).select("status").single();
    expect(upd.data?.status).toBe("contacted");
    const log = await admin.from("lead_activities").select("type").eq("lead_id", leadId);
    expect((log.data ?? []).map((a) => a.type)).toEqual(expect.arrayContaining(["created", "status_changed"]));
  });

  it("admins can add private notes that anonymous users cannot see", async () => {
    const { data: me } = await admin.auth.getUser();
    const note = await admin.from("lead_notes").insert({ lead_id: leadId, body: "private", author_id: me.user!.id }).select("id").single();
    expect(note.error).toBeNull();
    const peek = await anon.from("lead_notes").select("id").eq("id", note.data!.id);
    expect(peek.data ?? []).toHaveLength(0);
  });

  it("the rate limiter cannot be called by visitors", async () => {
    const r = await anon.rpc("rate_limit_hit", { p_key: "x", p_max: 1, p_window_seconds: 60 });
    expect(r.error).not.toBeNull();
  });
});
