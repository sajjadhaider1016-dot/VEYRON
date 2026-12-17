"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { authorize } from "@/lib/auth/session";
import { CONTENT_TAGS } from "@/lib/content/queries";
import type { ActionResult } from "@/lib/admin/action-result";

const schema = z.object({
  contact_email: z.union([z.literal(""), z.email("Enter a valid email address.").max(254)]),
  social_links: z
    .string()
    .max(3000)
    .transform((v, ctx) => {
      const out: { label: string; href: string }[] = [];
      for (const [i, raw] of v.split(/\r?\n/).entries()) {
        const line = raw.trim();
        if (!line) continue;
        const [label = "", href = ""] = line.split("|").map((s) => s.trim());
        if (!label || label.length > 40 || !/^https:\/\/[^\s<>"']+$/.test(href)) {
          ctx.addIssue({ code: "custom", path: ["social_links"], message: `Line ${i + 1}: use "Label | https://address".` });
          continue;
        }
        out.push({ label, href });
      }
      return out.slice(0, 8);
    }),
});

export async function saveSettings(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const auth = await authorize("admin");
  if (!auth.ok) return { ok: false, error: auth.error };
  const parsed = schema.safeParse({ contact_email: String(formData.get("contact_email") ?? "").trim(), social_links: String(formData.get("social_links") ?? "") });
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Check the values." };
  const rows = [
    { key: "contact_email", value: parsed.data.contact_email || null, is_public: true, updated_by: auth.session.userId },
    { key: "social_links", value: parsed.data.social_links, is_public: true, updated_by: auth.session.userId },
  ];
  const { error } = await auth.session.supabase.from("site_settings").upsert(rows, { onConflict: "key" });
  if (error) return { ok: false, error: "Settings could not be saved. Please try again." };
  updateTag(CONTENT_TAGS.settings);
  return { ok: true, message: "Settings saved. The website now uses these values." };
}
