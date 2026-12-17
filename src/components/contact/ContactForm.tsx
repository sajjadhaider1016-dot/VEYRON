"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useForm, type FieldErrors, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { Check, Loader2 } from "lucide-react";
import {
  budgetOptions,
  contactFieldsSchema,
  LIMITS,
  serviceOptions,
  timelineOptions,
} from "@/lib/validation/contact";
import { cn } from "@/lib/utils";

type Input = z.input<typeof contactFieldsSchema>;
type Output = z.output<typeof contactFieldsSchema>;
type FieldName = keyof Output;

type SubmitState =
  | { kind: "idle" }
  | { kind: "error"; message: string }
  | { kind: "success"; reference: string; acknowledged: boolean };

const defaults = {
  fullName: "",
  email: "",
  company: "",
  website: "",
  country: "",
  service: "",
  budget: "",
  timeline: "",
  description: "",
  consent: false,
} satisfies Record<FieldName, unknown>;

const serviceValues = new Set<string>(serviceOptions.map((o) => o.value));

function newSubmissionId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
        (Number(c) ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (Number(c) / 4)))).toString(16),
      );
}

/**
 * Anti-spam timing and idempotency key, kept as data attributes on the form
 * (outside React state) and filled on first use. The submission id is reused
 * for retries so the server can recognise a repeated submission.
 */
function stampMeta(form: HTMLFormElement): { startedAt: number; submissionId: string; fax: string } {
  form.dataset.startedAt ||= String(Date.now());
  form.dataset.submissionId ||= newSubmissionId();
  const fax = form.elements.namedItem("fax") as HTMLInputElement | null;
  return { startedAt: Number(form.dataset.startedAt) || 0, submissionId: form.dataset.submissionId, fax: fax?.value ?? "" };
}

/** Optional context from the link that opened the page, such as a product the visitor came from. */
function readContext(): string | null {
  const params = new URLSearchParams(window.location.search);
  if (params.get("intent") === "discovery-call") return "discovery-call";
  const ref = params.get("ref");
  return ref && /^[a-z0-9-]{1,40}$/.test(ref) ? ref : null;
}

const inputCls =
  "mt-2 block w-full rounded-lg border border-graphite/20 bg-white px-4 py-3 text-[1rem] text-graphite placeholder:text-graphite/40 transition-colors hover:border-graphite/40 focus:border-signal-600 focus:outline-none focus:ring-2 focus:ring-signal-500/30 aria-[invalid=true]:border-danger-ink";

function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[0.92rem] font-medium text-graphite">
        <span>{label}</span>
        {optional ? <span className="t-label text-graphite-muted">Optional</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-[0.82rem] text-graphite-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-[0.85rem] font-medium text-danger-ink">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: boolean) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
}

function msg(errors: FieldErrors<Input>, name: FieldName): string | undefined {
  const e = errors[name];
  return typeof e?.message === "string" ? e.message : undefined;
}

export function ContactForm({ bookingUrl }: { bookingUrl: string | null }) {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [state, setState] = useState<SubmitState>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<Input, unknown, Output>({
    resolver: zodResolver(contactFieldsSchema),
    // Empty strings are valid starting values for selects; the schema rejects them on submit.
    defaultValues: defaults as unknown as Input,
    mode: "onTouched",
    shouldFocusError: true,
  });

  useEffect(() => {
    // Stamped after mount so the prerendered HTML stays static.
    if (formRef.current) stampMeta(formRef.current);
    const service = new URLSearchParams(window.location.search).get("service");
    if (service && serviceValues.has(service)) setValue("service", service as Output["service"]);
  }, [setValue]);

  useEffect(() => {
    if (state.kind !== "idle") statusRef.current?.focus();
  }, [state]);

  const onSubmit = async (values: Output, event?: React.BaseSyntheticEvent) => {
    const form = event?.target instanceof HTMLFormElement ? event.target : null;
    const meta = form ? stampMeta(form) : { startedAt: 0, submissionId: newSubmissionId(), fax: "" };
    const context = readContext();
    setState({ kind: "idle" });
    try {
      const description =
        context && !values.description.includes("[Context:")
          ? `${values.description}\n\n[Context: ${context === "discovery-call" ? "asked for a discovery call" : `interested in ${context}`}]`
          : values.description;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...values,
          description,
          submissionId: meta.submissionId,
          startedAt: meta.startedAt,
          fax: meta.fax,
        }),
      });
      const body = (await res.json().catch(() => null)) as
        | { ok: true; reference: string; acknowledged?: boolean }
        | { ok: false; error: string; fieldErrors?: Record<string, string> }
        | null;

      if (res.ok && body?.ok) {
        setState({ kind: "success", reference: body.reference, acknowledged: Boolean(body.acknowledged) });
        return;
      }
      if (body && !body.ok && body.fieldErrors) {
        let first: FieldName | null = null;
        for (const [name, message] of Object.entries(body.fieldErrors)) {
          if (name in defaults) {
            setError(name as FieldName, { type: "server", message });
            first ??= name as FieldName;
          }
        }
        if (first) setFocus(first);
      }
      setState({
        kind: "error",
        message:
          body && !body.ok && body.error
            ? body.error
            : "We couldn't send your message. Please check your connection and try again. Your answers are still here.",
      });
    } catch {
      setState({
        kind: "error",
        message: "We couldn't reach the server. Please check your connection and try again. Your answers are still here.",
      });
    }
  };

  if (state.kind === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border border-graphite/15 bg-white p-8 outline-none lg:p-12">
        <span className="flex size-12 items-center justify-center rounded-full bg-signal-600 text-white">
          <Check aria-hidden="true" className="size-6" strokeWidth={2} />
        </span>
        <h2 className="t-display-m mt-8">Thank you. Your message has arrived.</h2>
        <p className="t-lead mt-5 max-w-xl text-graphite-muted">
          Every enquiry is read personally, and you will get a reply by email from the person who would build it.
          {state.acknowledged ? " A confirmation has been sent to your email address." : ""}
        </p>
        <p className="mt-8 text-[0.95rem] text-graphite">
          Your reference: <span className="font-mono font-medium tracking-wider">{state.reference}</span>
        </p>
        {bookingUrl ? (
          <p className="mt-6 text-[0.95rem] text-graphite-muted">
            Prefer to talk now?{" "}
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="text-graphite underline decoration-signal-500 underline-offset-4">
              Book a discovery call<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        ) : null}
      </div>
    );
  }

  const reg = (name: FieldName): UseFormRegisterReturn => register(name);
  const e = (name: FieldName) => msg(errors, name);

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit(onSubmit)} aria-describedby={id("required-note")} className="relative">
      <p id={id("required-note")} className="text-[0.88rem] text-graphite-muted">
        All fields are required unless marked optional.
      </p>

      {state.kind === "error" ? (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-6 rounded-lg border border-danger/40 bg-danger/5 px-5 py-4 text-[0.95rem] text-graphite outline-none">
          {state.message}
        </div>
      ) : null}

      <div className="mt-8 grid gap-7 md:grid-cols-2">
        <Field id={id("fullName")} label="Full name" error={e("fullName")}>
          <input id={id("fullName")} type="text" autoComplete="name" maxLength={LIMITS.fullName} className={inputCls} aria-invalid={!!e("fullName")} aria-describedby={describedBy(id("fullName"), e("fullName"))} {...reg("fullName")} />
        </Field>
        <Field id={id("email")} label="Work email" error={e("email")}>
          <input id={id("email")} type="email" inputMode="email" autoComplete="email" maxLength={LIMITS.email} className={inputCls} aria-invalid={!!e("email")} aria-describedby={describedBy(id("email"), e("email"))} {...reg("email")} />
        </Field>
        <Field id={id("company")} label="Company" error={e("company")}>
          <input id={id("company")} type="text" autoComplete="organization" maxLength={LIMITS.company} className={inputCls} aria-invalid={!!e("company")} aria-describedby={describedBy(id("company"), e("company"))} {...reg("company")} />
        </Field>
        <Field id={id("website")} label="Website" optional error={e("website")}>
          <input id={id("website")} type="text" inputMode="url" autoComplete="url" placeholder="example.com" maxLength={LIMITS.website} className={inputCls} aria-invalid={!!e("website")} aria-describedby={describedBy(id("website"), e("website"))} {...reg("website")} />
        </Field>
        <Field id={id("country")} label="Country" error={e("country")}>
          <input id={id("country")} type="text" autoComplete="country-name" maxLength={LIMITS.country} className={inputCls} aria-invalid={!!e("country")} aria-describedby={describedBy(id("country"), e("country"))} {...reg("country")} />
        </Field>
        <Field id={id("service")} label="What do you need?" error={e("service")}>
          <select id={id("service")} className={cn(inputCls, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22 fill=%22none%22 stroke=%22%2315181f%22 stroke-width=%221.5%22><path d=%22M4 6l4 4 4-4%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10")} aria-invalid={!!e("service")} aria-describedby={describedBy(id("service"), e("service"))} {...reg("service")}>
            <option value="">Choose a service</option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id={id("budget")} label="Budget" optional error={e("budget")}>
          <select id={id("budget")} className={cn(inputCls, "appearance-none")} aria-invalid={!!e("budget")} {...reg("budget")}>
            <option value="">Prefer not to say</option>
            {budgetOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id={id("timeline")} label="Timeline" optional error={e("timeline")}>
          <select id={id("timeline")} className={cn(inputCls, "appearance-none")} aria-invalid={!!e("timeline")} {...reg("timeline")}>
            <option value="">Prefer not to say</option>
            {timelineOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <div className="md:col-span-2">
          <Field
            id={id("description")}
            label="What are you trying to build or fix?"
            hint="The process today, what slows it down, and what a good result would look like. No confidential data, please."
            error={e("description")}
          >
            <textarea id={id("description")} rows={7} maxLength={LIMITS.description} className={cn(inputCls, "min-h-40 resize-y")} aria-invalid={!!e("description")} aria-describedby={describedBy(id("description"), e("description"), true)} {...reg("description")} />
          </Field>
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive technology. Bots that fill every field are ignored. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={id("fax")}>Fax number</label>
        <input id={id("fax")} name="fax" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="mt-8">
        <div className="flex items-start gap-3">
          <input
            id={id("consent")}
            type="checkbox"
            className="mt-1 size-5 shrink-0 cursor-pointer rounded border-graphite/40 accent-signal-600"
            aria-invalid={!!e("consent")}
            aria-describedby={describedBy(id("consent"), e("consent"))}
            {...reg("consent")}
          />
          <label htmlFor={id("consent")} className="cursor-pointer text-[0.92rem] leading-relaxed text-graphite">
            I agree that VYRON may store these details and contact me about this enquiry, as described in the{" "}
            <a href="/privacy" className="underline decoration-signal-500 underline-offset-4">
              privacy policy
            </a>
            .
          </label>
        </div>
        {e("consent") ? (
          <p id={`${id("consent")}-error`} className="mt-2 text-[0.85rem] font-medium text-danger-ink">
            {e("consent")}
          </p>
        ) : null}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={isSubmitting}
          aria-disabled={isSubmitting}
          className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-graphite px-7 text-base font-medium text-paper transition-colors hover:bg-signal-600 disabled:cursor-wait disabled:opacity-70"
        >
          {isSubmitting ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : null}
          {isSubmitting ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-[0.85rem] text-graphite-muted">Read personally. No mailing lists.</p>
      </div>
    </form>
  );
}
