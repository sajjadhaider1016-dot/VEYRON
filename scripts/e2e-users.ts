/**
 * LOCAL TESTING ONLY. Creates (or resets) one admin and one editor account for
 * the RLS and end-to-end tests, and clears login rate limits.
 * Refuses to run against anything other than a local Supabase instance.
 *
 *   npm run test:setup
 *
 * Reads E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, E2E_EDITOR_EMAIL, E2E_EDITOR_PASSWORD
 * from .env.test.local (never commit that file).
 */
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "";
const host = (() => {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
})();
if (!["127.0.0.1", "localhost"].includes(host)) {
  console.error("Refusing to create test users: NEXT_PUBLIC_SUPABASE_URL is not a local Supabase instance.");
  process.exit(1);
}

const users = [
  { email: process.env.E2E_ADMIN_EMAIL, password: process.env.E2E_ADMIN_PASSWORD, role: "admin" },
  { email: process.env.E2E_EDITOR_EMAIL, password: process.env.E2E_EDITOR_PASSWORD, role: "editor" },
] as const;

const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

async function main() {
  const { data: list, error: listError } = await db.auth.admin.listUsers({ perPage: 1000 });
  if (listError) throw listError;
  for (const u of users) {
    if (!u.email || !u.password || u.password.length < 12) throw new Error("Set E2E_* emails and passwords (12+ characters) in .env.test.local.");
    const existing = list.users.find((x) => x.email === u.email);
    const res = existing
      ? await db.auth.admin.updateUserById(existing.id, { password: u.password, email_confirm: true })
      : await db.auth.admin.createUser({ email: u.email, password: u.password, email_confirm: true });
    if (res.error || !res.data.user) throw res.error ?? new Error("user not created");
    const { error } = await db.from("profiles").update({ role: u.role }).eq("id", res.data.user.id);
    if (error) throw error;
    console.log(`${u.role}: ${u.email} ready`);
  }
  await db.from("rate_limits").delete().neq("key", "");
  console.log("Rate limits cleared.");
}

main().catch((e: unknown) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
