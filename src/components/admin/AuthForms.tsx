"use client";

import { useActionState } from "react";
import Link from "next/link";
import { requestPasswordReset, signIn, type AuthFormState } from "@/app/admin/(auth)/actions";
import { btn, inputCls, Label, Notice } from "./ui";

export function LoginForm({ next, linkError }: { next: string; linkError: boolean }) {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(signIn, null);
  return (
    <form action={action} className="space-y-5" noValidate>
      {linkError && !state ? <Notice tone="error">That sign-in link is invalid or has expired. Request a new one.</Notice> : null}
      {state?.error ? <Notice tone="error">{state.error}</Notice> : null}
      <input type="hidden" name="next" value={next} />
      <div>
        <Label htmlFor="email">Email</Label>
        <input id="email" name="email" type="email" autoComplete="username" required defaultValue={state?.email ?? ""} className={inputCls} />
      </div>
      <div>
        <div className="flex items-baseline justify-between">
          <Label htmlFor="password">Password</Label>
          <Link href="/admin/forgot-password" className={`${btn.link} text-[0.82rem]`}>
            Forgot password?
          </Link>
        </div>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={inputCls} />
      </div>
      <button type="submit" disabled={pending} className={`${btn.primary} w-full`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(requestPasswordReset, null);
  if (state?.message) return <Notice tone="success">{state.message}</Notice>;
  return (
    <form action={action} className="space-y-5" noValidate>
      {state?.error ? <Notice tone="error">{state.error}</Notice> : null}
      <div>
        <Label htmlFor="email">Email</Label>
        <input id="email" name="email" type="email" autoComplete="username" required defaultValue={state?.email ?? ""} className={inputCls} />
      </div>
      <button type="submit" disabled={pending} className={`${btn.primary} w-full`}>
        {pending ? "Sending…" : "Send reset link"}
      </button>
    </form>
  );
}
