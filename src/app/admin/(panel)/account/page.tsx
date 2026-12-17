import type { Metadata } from "next";
import { requireStaff } from "@/lib/auth/session";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { inputCls, Label, PageHeader } from "@/components/admin/ui";
import { changePassword } from "./actions";

export const metadata: Metadata = { title: "Account" };
export const instant = false;

export default async function AccountPage() {
  const session = await requireStaff();
  return (
    <div className="space-y-6">
      <PageHeader title="Account" description={`Signed in as ${session.email} (${session.role}).`} />
      <ActionForm action={changePassword} resetOnSuccess className="max-w-md rounded-lg border border-graphite/10 bg-white p-5">
        <h2 className="font-medium">Change password</h2>
        <div>
          <Label htmlFor="password" hint="At least 12 characters">
            New password
          </Label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={12} required className={inputCls} />
        </div>
        <div>
          <Label htmlFor="confirm">Repeat new password</Label>
          <input id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={12} required className={inputCls} />
        </div>
        <SubmitButton>Change password</SubmitButton>
      </ActionForm>
    </div>
  );
}
