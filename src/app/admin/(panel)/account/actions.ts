"use server";

import { getStaffSession } from "@/lib/auth/session";
import type { ActionResult } from "@/lib/admin/action-result";

export async function changePassword(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  // Any signed-in user may change their own password, including one with no role yet.
  const session = await getStaffSession();
  if (!session) return { ok: false, error: "Your session has expired. Please sign in again." };
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (password.length < 12) return { ok: false, error: "Use at least 12 characters." };
  if (password.length > 128) return { ok: false, error: "Use 128 characters or fewer." };
  if (password !== confirm) return { ok: false, error: "The two passwords do not match." };
  const { error } = await session.supabase.auth.updateUser({ password });
  if (error) return { ok: false, error: error.code === "same_password" ? "Choose a password you have not used here before." : "The password could not be changed. Try a stronger password." };
  return { ok: true, message: "Password changed." };
}
