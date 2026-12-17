import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/session";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { FormSection, TextArea, TextField } from "@/components/admin/fields";
import { PageHeader, Panel } from "@/components/admin/ui";
import { isEmailConfigured, serverEnv } from "@/lib/env.server";
import { bookingUrl } from "@/lib/env";
import { saveSettings } from "./actions";

export const metadata: Metadata = { title: "Settings" };
export const instant = false;

function Status({ ok, label, detail }: { ok: boolean; label: string; detail: string }) {
  return (
    <li className="flex items-start gap-3 py-2">
      <span aria-hidden="true" className={`mt-1.5 size-2 shrink-0 rounded-full ${ok ? "bg-ok" : "bg-warn"}`} />
      <span>
        <span className="font-medium">{label}</span>
        <span className="sr-only">{ok ? " (configured)" : " (not configured)"}</span>
        <span className="block text-[0.85rem] text-graphite-muted">{detail}</span>
      </span>
    </li>
  );
}

export default async function SettingsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("site_settings").select("key, value");
  const map = new Map((data ?? []).map((r) => [r.key as string, r.value as unknown]));
  const email = typeof map.get("contact_email") === "string" ? (map.get("contact_email") as string) : "";
  const social = Array.isArray(map.get("social_links")) ? (map.get("social_links") as { label: string; href: string }[]) : [];

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Public contact details shown in the footer and contact page." />
      <ActionForm action={saveSettings} className="max-w-3xl">
        <FormSection title="Public details">
          <TextField name="contact_email" label="Contact email" type="email" hint="Leave empty to hide" defaultValue={email} className="md:col-span-2" />
          <TextArea
            name="social_links"
            label="Social links"
            hint={'One per line: Label | https://address'}
            defaultValue={social.map((s) => `${s.label} | ${s.href}`).join("\n")}
            rows={4}
            mono
            className="md:col-span-2"
          />
        </FormSection>
        <SubmitButton>Save settings</SubmitButton>
      </ActionForm>

      <Panel title="Configuration" className="max-w-3xl">
        <p className="mb-2 text-[0.85rem] text-graphite-muted">Set in the hosting environment, not here. Secret values are never shown.</p>
        <ul className="divide-y divide-graphite/10 text-[0.9rem]">
          <Status ok={isEmailConfigured} label="Email notifications (Resend)" detail={isEmailConfigured ? `New leads are emailed to the notification address.` : "RESEND_API_KEY, FROM_EMAIL and CONTACT_NOTIFICATION_EMAIL are needed. Leads are still saved."} />
          <Status ok={Boolean(bookingUrl)} label="Booking link" detail={bookingUrl ? "Discovery call buttons open your booking page." : "NEXT_PUBLIC_BOOKING_URL is not set. Buttons fall back to the contact form."} />
          <Status ok={Boolean(serverEnv.supabaseServiceRoleKey)} label="Contact form storage" detail={serverEnv.supabaseServiceRoleKey ? "Enquiries are stored in Supabase." : "SUPABASE_SERVICE_ROLE_KEY is missing, so the form cannot save enquiries."} />
          <Status ok={serverEnv.rateLimitSalt !== "vyron"} label="Rate-limit salt" detail="RATE_LIMIT_SALT should be a long random value in production." />
        </ul>
      </Panel>
    </div>
  );
}
