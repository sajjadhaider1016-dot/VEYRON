"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { z } from "zod";
import { adminConfig, endSession, isAdmin, startSession } from "@/lib/admin/auth";
import { verifyPassword } from "@/lib/admin/crypto";
import { updateLead } from "@/lib/admin/leads";
import { LEAD_STATUSES } from "@/lib/contact/schema";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const cfg = adminConfig();
  if (!cfg.enabled) return { error: "The admin area is not configured on this deployment." };
  const ip = clientIp(await headers());
  const limit = rateLimit(`admin-login:${ip}`, 5, 15 * 60_000);
  if (!limit.ok) return { error: `Too many attempts. Try again in ${Math.ceil(limit.retryAfter / 60)} minutes.` };
  const password = String(formData.get("password") ?? "");
  if (!password || password.length > 512 || !verifyPassword(password, cfg.hash)) return { error: "Incorrect password." };
  await startSession();
  redirect("/admin/leads");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}

const updateSchema = z.object({
  id: z.uuid(),
  status: z.enum(LEAD_STATUSES),
  notes: z.string().max(5000).optional().default(""),
});

export type UpdateState = { ok?: boolean; error?: string };

export async function saveLead(_prev: UpdateState, formData: FormData): Promise<UpdateState> {
  if (!(await isAdmin())) return { error: "Your session has expired. Sign in again." };
  const parsed = updateSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
    notes: formData.get("notes") ?? "",
  });
  if (!parsed.success) return { error: "Invalid update." };
  try {
    const ok = await updateLead(parsed.data.id, parsed.data.status, parsed.data.notes.trim());
    if (!ok) return { error: "Lead not found." };
  } catch (e) {
    console.error("[admin] update failed:", e instanceof Error ? e.message : e);
    return { error: "Could not save. Check the database connection." };
  }
  refresh();
  return { ok: true };
}
