import "server-only";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";

export type StaffRole = "none" | "editor" | "admin";
export type StaffSession = {
  userId: string;
  email: string;
  fullName: string | null;
  role: StaffRole;
  supabase: NonNullable<Awaited<ReturnType<typeof createServerSupabase>>>;
};

/**
 * Reads the signed-in user and their role from the database. The role comes
 * from public.profiles (which only the service role or an admin can change),
 * never from the client, a cookie or user metadata.
 */
export async function getStaffSession(): Promise<StaffSession | null> {
  // Session checks read the clock (token expiry), so they always run at request time.
  await io();
  const supabase = await createServerSupabase();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from("profiles").select("email, full_name, role").eq("id", user.id).maybeSingle();
  return {
    userId: user.id,
    email: profile?.email ?? user.email ?? "",
    fullName: profile?.full_name ?? null,
    role: (profile?.role as StaffRole | undefined) ?? "none",
    supabase,
  };
}

/** For admin pages: editors and admins. Redirects everyone else. */
export async function requireStaff(): Promise<StaffSession> {
  const session = await getStaffSession();
  if (!session) redirect("/admin/login");
  if (session.role === "none") redirect("/admin/no-access");
  return session;
}

/** For admin-only pages (leads, settings). Editors are redirected to the overview. */
export async function requireAdmin(): Promise<StaffSession> {
  const session = await requireStaff();
  if (session.role !== "admin") redirect("/admin?denied=1");
  return session;
}

/**
 * For server actions: returns the session or an error result instead of
 * redirecting, so forms can show a message. Always call this first.
 */
export async function authorize(level: "staff" | "admin"): Promise<{ ok: true; session: StaffSession } | { ok: false; error: string }> {
  const session = await getStaffSession();
  if (!session) return { ok: false, error: "Your session has expired. Please sign in again." };
  if (session.role === "none" || (level === "admin" && session.role !== "admin")) {
    return { ok: false, error: "You do not have permission to do that." };
  }
  return { ok: true, session };
}
