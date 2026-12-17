"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { BUDGETS, CONTACT_METHODS, fieldErrors, INDUSTRIES, inquirySchema, SERVICES, type FieldErrors, type Inquiry } from "@/lib/contact/schema";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; reference: string; call: boolean }
  | { kind: "error"; message: string; code?: string };

const selectCls = `appearance-none bg-[url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'><path d='M2 4l4 4 4-4' fill='none' stroke='%239AA7BD' stroke-width='1.5'/></svg>")] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`;

const inputCls =
  "mt-1 block w-full border-0 border-b bg-transparent px-0 py-3 text-lg text-fg placeholder:text-dim transition-colors focus:outline-none focus:ring-0";

export function ContactForm({ publicEmail }: { publicEmail: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [method, setMethod] = useState<string>("Email");
  const [wantsCall, setWantsCall] = useState(false);
  const [estimate, setEstimate] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    // Preselect a service from ?service=… links on solution pages.
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get("service");
    const select = formRef.current?.elements.namedItem("service") as HTMLSelectElement | null;
    if (wanted && select) {
      const match = SERVICES.find((s) => s.toLowerCase().startsWith(wanted.toLowerCase()));
      if (match) select.value = match;
    }
    // Discovery-call links (?call=1) and estimates from /pricing (?estimate=…) prefill the form.
    // Reading the URL is only possible after mount, so these are synced here once.
    const est = params.get("estimate")?.slice(0, 500) ?? "";
    const call = params.get("call") === "1";
    if (est || call)
      requestAnimationFrame(() => {
        if (est) setEstimate(est);
        if (call) setWantsCall(true);
      });
  }, []);

  const read = (form: HTMLFormElement) => {
    const fd = new FormData(form);
    return {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      website: String(fd.get("website") ?? ""),
      industry: String(fd.get("industry") ?? ""),
      service: String(fd.get("service") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
      preferredContact: String(fd.get("preferredContact") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      discoveryCall: fd.get("discoveryCall") === "on",
      availability: String(fd.get("availability") ?? ""),
      estimate: String(fd.get("estimate") ?? ""),
      consent: fd.get("consent") === "on",
      fax: String(fd.get("fax") ?? ""),
    };
  };

  const validateField = (name: keyof Inquiry, form: HTMLFormElement | null) => {
    if (!form) return;
    const data = read(form);
    const res = inquirySchema.safeParse(data);
    const errs = res.success ? {} : fieldErrors(res.error);
    setErrors((prev) => ({ ...prev, [name]: errs[name] }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = read(form);
    const parsed = inquirySchema.safeParse(data);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, fax: data.fax, startedAt: startedAt.current }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus({ kind: "success", reference: json.reference, call: !!parsed.data.discoveryCall });
        form.reset();
        setWantsCall(false);
        setEstimate("");
        setMethod("Email");
      } else {
        if (json.fields) setErrors(json.fields);
        setStatus({ kind: "error", message: json.error || "Something went wrong. Your message was not sent.", code: json.code });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Please check your connection and try again. Your message was not sent." });
    }
    requestAnimationFrame(() => (statusRef.current ?? errorRef.current)?.focus());
  };

  if (status.kind === "success")
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="ticks border hairline bg-ink-2/70 p-8 md:p-10">
        <span className="flex h-12 w-12 items-center justify-center border border-ok/50 text-ok">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 className="display mt-6 text-3xl text-fg">Thank you. Your inquiry was received.</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Reference <span className="font-mono text-fg">{status.reference}</span>. We read every inquiry personally and aim to reply within two business
          days.
          {status.call
            ? " You asked for a discovery call: we will reply by email with suggested times. Nothing has been booked automatically."
            : ""}
        </p>
        <button onClick={() => setStatus({ kind: "idle" })} className="mt-8 text-sm text-fg underline underline-offset-4 hover:text-cyan">
          Send another inquiry
        </button>
      </div>
    );

  const err = (k: keyof Inquiry) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-sm text-bad">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Inquiry) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => validateField(k, e.currentTarget.form),
    // Clear a shown error as soon as the input becomes valid, so the layout does not
    // shift under the pointer when the visitor moves straight to the submit button.
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      if (errors[k]) validateField(k, e.currentTarget.form);
    },
  });
  const border = (k: keyof Inquiry) => (errors[k] ? "border-bad" : "border-line-strong focus:border-cyan");

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="" aria-describedby="form-note">
      <div className="grid gap-x-10 gap-y-9 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="label text-silver">
            Full name <span className="text-dim">(required)</span>
          </label>
          <input id="name" name="name" autoComplete="name" required className={`${inputCls} ${border("name")}`} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="label text-silver">
            Work email <span className="text-dim">(required)</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required className={`${inputCls} ${border("email")}`} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="company" className="label text-silver">
            Company <span className="text-dim">(required)</span>
          </label>
          <input id="company" name="company" autoComplete="organization" required className={`${inputCls} ${border("company")}`} {...aria("company")} />
          {err("company")}
        </div>
        <div>
          <label htmlFor="website" className="label text-silver">
            Website <span className="text-dim">(optional)</span>
          </label>
          <input id="website" name="website" inputMode="url" autoComplete="url" placeholder="example.com" className={`${inputCls} ${border("website")}`} {...aria("website")} />
          {err("website")}
        </div>
        <div>
          <label htmlFor="industry" className="label text-silver">
            Industry <span className="text-dim">(optional)</span>
          </label>
          <select id="industry" name="industry" defaultValue="" className={`${inputCls} ${border("industry")} ${selectCls}`} {...aria("industry")}>
            <option value="">Select an industry</option>
            {INDUSTRIES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {err("industry")}
        </div>
        <div>
          <label htmlFor="service" className="label text-silver">
            Service required <span className="text-dim">(required)</span>
          </label>
          <select
            id="service"
            name="service"
            required
            defaultValue=""
            className={`${inputCls} ${border("service")} ${selectCls}`}
            {...aria("service")}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {err("service")}
        </div>
        <fieldset className="md:col-span-2">
          <legend className="label text-silver">
            Project budget <span className="text-dim">(optional)</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {BUDGETS.map((b) => (
              <label key={b} className="cursor-pointer">
                <input type="radio" name="budget" value={b} className="peer sr-only" />
                <span className="inline-block border border-line-strong px-4 py-2 text-sm text-muted transition-colors peer-checked:border-cyan peer-checked:bg-cyan/10 peer-checked:text-fg peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan hover:text-fg">
                  {b}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="md:col-span-2">
          <label htmlFor="message" className="label text-silver">
            Message <span className="text-dim">(required)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            placeholder="What process, documents or decisions do you want to improve? What tools do you use today?"
            className={`${inputCls} ${border("message")} resize-y`}
            {...aria("message")}
          />
          {err("message")}
        </div>

        <fieldset className="md:col-span-2" aria-describedby={errors.preferredContact ? "preferredContact-error" : undefined}>
          <legend className="label text-silver">
            Preferred contact method <span className="text-dim">(required)</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {CONTACT_METHODS.map((m) => (
              <label key={m} className="cursor-pointer">
                <input type="radio" name="preferredContact" value={m} checked={method === m} onChange={() => setMethod(m)} className="peer sr-only" />
                <span className="inline-block border border-line-strong px-4 py-2 text-sm text-muted transition-colors peer-checked:border-cyan peer-checked:bg-cyan/10 peer-checked:text-fg peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan hover:text-fg">
                  {m}
                </span>
              </label>
            ))}
          </div>
          {err("preferredContact")}
          {method === "Phone or WhatsApp" && (
            <div className="mt-6 max-w-sm">
              <label htmlFor="phone" className="label text-silver">
                Phone number <span className="text-dim">(with country code)</span>
              </label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" className={`${inputCls} ${border("phone")}`} {...aria("phone")} />
              {err("phone")}
            </div>
          )}
        </fieldset>

        <div className="md:col-span-2 border hairline bg-ink-2/50 p-5 md:p-6">
          <label className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-fg/90">
            <input
              type="checkbox"
              name="discoveryCall"
              checked={wantsCall}
              onChange={(e) => setWantsCall(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#53D7F2]"
            />
            <span>
              Request a free 30-minute discovery call
              <span className="block text-sm text-muted">
                There is no automatic booking. We reply by email with times that suit your availability.
              </span>
            </span>
          </label>
          {wantsCall && (
            <div className="mt-5">
              <label htmlFor="availability" className="label text-silver">
                Your availability and time zone <span className="text-dim">(optional)</span>
              </label>
              <input
                id="availability"
                name="availability"
                placeholder="e.g. Tue–Thu afternoons, GMT+5"
                className={`${inputCls} ${border("availability")}`}
                {...aria("availability")}
              />
              {err("availability")}
            </div>
          )}
        </div>

        {estimate && (
          <div className="md:col-span-2">
            <p className="label text-silver">Estimate from the pricing page</p>
            <input type="hidden" name="estimate" value={estimate} />
            <p className="mt-2 border-l border-cyan/60 pl-4 text-sm leading-relaxed text-muted">{estimate}</p>
            <button type="button" onClick={() => setEstimate("")} className="mt-2 text-xs text-dim underline underline-offset-4 hover:text-fg">
              Remove estimate
            </button>
          </div>
        )}

        {/* Honeypot: invisible to people, attractive to bots. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="fax">Fax</label>
          <input id="fax" name="fax" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="md:col-span-2">
          <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
            <input
              type="checkbox"
              name="consent"
              className="mt-1 h-4 w-4 shrink-0 accent-[#53D7F2]"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "consent-error" : undefined}
            />
            <span>
              I agree that VYRON may use these details to respond to my inquiry, as described in the{" "}
              <Link href="/privacy" className="text-fg underline underline-offset-4 hover:text-cyan">
                privacy policy
              </Link>
              .
            </span>
          </label>
          {err("consent")}
        </div>
      </div>

      <div ref={errorRef} tabIndex={-1} aria-live="polite" className="mt-6 outline-none">
        {status.kind === "error" && (
          <div role="alert" className=" border border-bad/50 bg-bad/5 p-4 text-sm leading-relaxed text-bad">
            <p>{status.message}</p>
            {status.code === "not_configured" || status.code === "server_error" ? (
              publicEmail ? (
                <p className="mt-2 text-fg/90">
                  Please email us directly at{" "}
                  <a href={`mailto:${publicEmail}`} className="underline underline-offset-4">
                    {publicEmail}
                  </a>
                  .
                </p>
              ) : null
            ) : null}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="max-w-md text-xs leading-relaxed text-dim">
          We only use these details to reply to you. No newsletters, no sharing with third parties for marketing.
        </p>
        <button
          type="submit"
          disabled={status.kind === "submitting"}
          className="inline-flex h-13 min-w-52 items-center justify-center gap-3 bg-fg px-7 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink shadow-[0_18px_50px_-18px_rgba(57,123,255,0.7)] transition-colors hover:bg-white disabled:opacity-60"
        >
          {status.kind === "submitting" ? (
            <>
              <span className="h-4 w-4 animate-spin border-2 border-ink/30 border-t-ink" aria-hidden />
              Sending…
            </>
          ) : (
            wantsCall ? "Send and request call" : "Send inquiry"
          )}
        </button>
      </div>
    </form>
  );
}
