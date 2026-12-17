"use client";

import { createContext, useActionState, useContext, useEffect, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { ActionResult } from "@/lib/admin/action-result";
import { btn, Notice } from "./ui";
import { cn } from "@/lib/utils";

const ResultContext = createContext<ActionResult>(null);

/**
 * Form bound to a server action that returns an ActionResult. Shows success
 * and error messages, keeps the entered values on failure, and can reset on success.
 */
export function ActionForm({
  action,
  children,
  className,
  resetOnSuccess = false,
}: {
  action: (prev: ActionResult, formData: FormData) => Promise<ActionResult>;
  children: ReactNode;
  className?: string;
  resetOnSuccess?: boolean;
}) {
  const [state, formAction] = useActionState(action, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok && resetOnSuccess) ref.current?.reset();
  }, [state, resetOnSuccess]);
  return (
    <ResultContext value={state}>
    <form ref={ref} action={formAction} className={cn("space-y-4", className)} noValidate>
      {state?.error ? <Notice tone="error">{state.error}</Notice> : null}
      {state?.ok && state.message ? <Notice tone="success">{state.message}</Notice> : null}
      {children}
      {state?.fieldErrors ? (
        <ul className="sr-only" aria-live="polite">
          {Object.entries(state.fieldErrors).map(([k, v]) => (
            <li key={k}>{v}</li>
          ))}
        </ul>
      ) : null}
    </form>
    </ResultContext>
  );
}

export function SubmitButton({ children, pendingLabel = "Saving…", variant = "primary", className }: { children: ReactNode; pendingLabel?: string; variant?: keyof typeof btn; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} aria-disabled={pending} className={cn(btn[variant], className)}>
      {pending ? pendingLabel : children}
    </button>
  );
}

/** Shows the server's message for one field, inside an ActionForm. */
export function FieldError({ name }: { name: string }) {
  const result = useContext(ResultContext);
  const m = result?.fieldErrors?.[name];
  return m ? <p className="mt-1 text-[0.82rem] text-danger-ink">{m}</p> : null;
}
