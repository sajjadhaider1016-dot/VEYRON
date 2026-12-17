import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared admin styles: quiet, dense and legible. */
export const inputCls =
  "block w-full rounded-md border border-graphite/20 bg-white px-3 py-2 text-[0.95rem] text-graphite placeholder:text-graphite/40 hover:border-graphite/40 focus:border-signal-600 focus:outline-none focus:ring-2 focus:ring-signal-500/30 disabled:bg-paper-2";

export const btn = {
  primary:
    "inline-flex h-10 items-center justify-center gap-2 rounded-md bg-graphite px-4 text-[0.9rem] font-medium text-paper hover:bg-signal-600 disabled:cursor-wait disabled:opacity-60",
  secondary:
    "inline-flex h-10 items-center justify-center gap-2 rounded-md border border-graphite/20 bg-white px-4 text-[0.9rem] font-medium text-graphite hover:border-graphite/50 disabled:opacity-60",
  danger:
    "inline-flex h-10 items-center justify-center gap-2 rounded-md bg-danger-ink px-4 text-[0.9rem] font-medium text-white hover:bg-[#8f1b2a] disabled:opacity-60",
  link: "text-signal-600 underline-offset-4 hover:underline",
};

export function PageHeader({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-graphite/10 pb-6">
      <div>
        <h1 className="text-[1.75rem] font-medium tracking-[-0.03em]">{title}</h1>
        {description ? <p className="mt-1 max-w-2xl text-[0.92rem] text-graphite-muted">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

export function Panel({ title, children, className, actions }: { title?: string; children: ReactNode; className?: string; actions?: ReactNode }) {
  return (
    <section className={cn("rounded-lg border border-graphite/10 bg-white", className)}>
      {title ? (
        <div className="flex items-center justify-between gap-3 border-b border-graphite/10 px-5 py-3">
          <h2 className="text-[0.95rem] font-medium">{title}</h2>
          {actions}
        </div>
      ) : null}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Label({ htmlFor, children, hint }: { htmlFor: string; children: ReactNode; hint?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[0.85rem] font-medium text-graphite">
      {children}
      {hint ? <span className="ml-2 font-normal text-graphite-muted">{hint}</span> : null}
    </label>
  );
}

export function Notice({ tone = "info", children }: { tone?: "info" | "error" | "success" | "warn"; children: ReactNode }) {
  const tones = {
    info: "border-signal-500/30 bg-signal-500/5",
    error: "border-danger/40 bg-danger/5",
    success: "border-ok/40 bg-ok/10",
    warn: "border-warn/50 bg-warn/10",
  } as const;
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("rounded-md border px-4 py-3 text-[0.9rem] text-graphite", tones[tone])}>
      {children}
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-graphite/20 px-6 py-12 text-center">
      <p className="font-medium">{title}</p>
      {children ? <div className="mt-2 text-[0.9rem] text-graphite-muted">{children}</div> : null}
    </div>
  );
}
