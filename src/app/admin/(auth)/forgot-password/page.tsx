import type { Metadata } from "next";
import Link from "next/link";
import { ForgotPasswordForm } from "@/components/admin/AuthForms";

export const metadata: Metadata = { title: "Reset password" };

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="text-[1.4rem] font-medium tracking-[-0.02em]">Reset your password</h1>
      <p className="mb-6 mt-1 text-[0.9rem] text-graphite-muted">We&apos;ll email a one-time link to set a new password.</p>
      <ForgotPasswordForm />
      <p className="mt-6 text-[0.85rem]">
        <Link href="/admin/login" className="text-signal-600 underline-offset-4 hover:underline">
          Back to sign in
        </Link>
      </p>
    </>
  );
}
