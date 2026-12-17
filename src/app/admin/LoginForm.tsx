"use client";

import { useActionState } from "react";
import { login, type LoginState } from "./actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="mt-10 max-w-sm space-y-6">
      <div>
        <label htmlFor="password" className="label text-silver">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-1 block w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-lg text-fg focus:border-blue focus:outline-none focus:ring-0"
          aria-describedby={state.error ? "login-error" : undefined}
        />
      </div>
      {state.error && (
        <p id="login-error" role="alert" className="text-sm text-bad">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center bg-fg px-7 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink hover:bg-white disabled:opacity-60"
      >
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
