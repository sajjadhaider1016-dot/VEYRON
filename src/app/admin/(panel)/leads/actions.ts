"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { authorize } from "@/lib/auth/session";
import { leadPriorityValues, leadStatusValues } from "@/lib/admin/leads";
import type { ActionResult } from "@/lib/admin/action-result";
import { cleanMultiline } from "@/lib/validation/text";

const idSchema = z.uuid();

const updateSchema = z.object({
  status: z.enum(leadStatusValues),
  priority: z.enum(leadPriorityValues),
  next_follow_up: z.union([z.literal(""), z.iso.date()]).transform((v) => v || null),
  estimated_value: z
    .string()
    .trim()
    .transform((v) => (v === "" ? null : Number(v.replace(/[, ]/g, ""))))
    .refine((v) => v === null || (Number.isFinite(v) && v >= 0 && v < 1e10), "Enter a positive number, or leave it empty."),
});

export async function updateLead(id: string, _prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const auth = await authorize("admin");
  if (!auth.ok) return { ok: false, error: auth.error };
  if (!idSchema.safeParse(id).success) return { ok: false, error: "Unknown lead." };
  const parsed = updateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check the values and try again." };
  const { error } = await auth.session.supabase.from("leads").update(parsed.data).eq("id", id);
  if (error) return { ok: false, error: "The lead could not be saved. Please try again." };
  revalidatePath(`/admin/leads/${id}`);
  return { ok: true, message: "Lead updated." };
}

export async function addNote(id: string, _prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const auth = await authorize("admin");
  if (!auth.ok) return { ok: false, error: auth.error };
  if (!idSchema.safeParse(id).success) return { ok: false, error: "Unknown lead." };
  const body = cleanMultiline(formData.get("body"));
  if (body.length < 1 || body.length > 5000) return { ok: false, error: "Notes must be between 1 and 5,000 characters." };
  const { error } = await auth.session.supabase.from("lead_notes").insert({ lead_id: id, body, author_id: auth.session.userId });
  if (error) return { ok: false, error: "The note could not be saved. Please try again." };
  revalidatePath(`/admin/leads/${id}`);
  return { ok: true, message: "Note added." };
}

export async function setArchived(formData: FormData) {
  const auth = await authorize("admin");
  if (!auth.ok) redirect("/admin/login");
  const id = String(formData.get("id") ?? "");
  if (!idSchema.safeParse(id).success) return;
  const archive = formData.get("archive") === "1";
  await auth.session.supabase
    .from("leads")
    .update({ archived_at: archive ? new Date().toISOString() : null })
    .eq("id", id);
  revalidatePath(`/admin/leads/${id}`);
  revalidatePath("/admin/leads");
}

export async function deleteLead(formData: FormData) {
  const auth = await authorize("admin");
  if (!auth.ok) redirect("/admin/login");
  const id = String(formData.get("id") ?? "");
  if (!idSchema.safeParse(id).success || formData.get("confirm") !== "DELETE") return;
  const { error } = await auth.session.supabase.from("leads").delete().eq("id", id);
  if (error) {
    console.error("[admin] lead delete failed:", error.code);
    return;
  }
  revalidatePath("/admin/leads");
  redirect("/admin/leads?deleted=1");
}
