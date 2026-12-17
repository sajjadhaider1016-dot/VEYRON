import { Check, Circle, PauseCircle, FileText, Database, Globe, Lock, Server, Workflow, Mail, Users, Receipt } from "lucide-react";

/**
 * Original illustrations of the three capability areas. They depict the
 * kind of interface VYRON builds and are labelled as illustrations; none of
 * them claims to be a client system.
 */

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-850 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
        </div>
        <span className="t-label text-fg-subtle">{label}</span>
      </div>
      <div className="relative flex-1 p-5 sm:p-6">{children}</div>
    </div>
  );
}

export function AgentRunVisual() {
  const steps = [
    { icon: Check, state: "done", title: "Read new enquiry", meta: "Inbox · 09:41" },
    { icon: Check, state: "done", title: "Identified request type", meta: "Onboarding · confidence 0.92" },
    { icon: Check, state: "done", title: "Looked up company in CRM", meta: "No existing record" },
    { icon: Circle, state: "active", title: "Drafting welcome reply", meta: "Using onboarding template v3" },
    { icon: PauseCircle, state: "wait", title: "Send reply and create CRM record", meta: "Waiting for approval" },
  ] as const;
  return (
    <Frame label="Illustration · agent run">
      <p className="t-label text-fg-subtle">Run #2048 · Client onboarding agent</p>
      <ol className="mt-5 space-y-0">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 pb-5 last:pb-0">
            {i < steps.length - 1 ? <span aria-hidden="true" className="absolute left-[9px] top-6 h-[calc(100%-12px)] w-px bg-white/10" /> : null}
            <s.icon
              aria-hidden="true"
              className={
                s.state === "done" ? "mt-0.5 size-[19px] text-ok" : s.state === "active" ? "mt-0.5 size-[19px] text-signal-400" : "mt-0.5 size-[19px] text-warn"
              }
              strokeWidth={1.75}
            />
            <div>
              <p className="text-[0.95rem] text-fg">{s.title}</p>
              <p className="t-label mt-1 text-fg-subtle">{s.meta}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex items-center justify-between rounded-lg border border-warn/25 bg-warn/[0.06] px-4 py-3">
        <p className="text-[0.85rem] text-fg-muted">External action needs a person</p>
        <span className="rounded-md bg-fg px-3 py-1.5 text-[0.8rem] font-medium text-ink-900">Review &amp; approve</span>
      </div>
    </Frame>
  );
}

export function SystemArchitectureVisual() {
  const layers = [
    { name: "Interfaces", items: [{ icon: Globe, t: "Client portal" }, { icon: Users, t: "Admin" }] },
    { name: "Services", items: [{ icon: Server, t: "REST API" }, { icon: Lock, t: "Auth & roles" }, { icon: Workflow, t: "Job queue" }] },
    { name: "Data & integrations", items: [{ icon: Database, t: "PostgreSQL" }, { icon: Mail, t: "Email" }, { icon: Receipt, t: "Accounting" }] },
  ];
  return (
    <Frame label="Illustration · system architecture">
      <div className="blueprint absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative space-y-4">
        {layers.map((layer, li) => (
          <div key={layer.name}>
            <p className="t-label text-fg-subtle">
              L{li + 1} · {layer.name}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {layer.items.map((it) => (
                <div key={it.t} className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-ink-800 px-3 py-2.5">
                  <it.icon aria-hidden="true" className="size-4 text-signal-400" strokeWidth={1.75} />
                  <span className="text-[0.85rem] text-fg">{it.t}</span>
                </div>
              ))}
            </div>
            {li < layers.length - 1 ? (
              <div aria-hidden="true" className="mx-auto mt-3 flex w-2/3 justify-between">
                {[0, 1, 2].map((k) => (
                  <span key={k} className="h-4 w-px bg-gradient-to-b from-signal-400/70 to-transparent" />
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function DocumentIntelligenceVisual() {
  return (
    <Frame label="Illustration · document intelligence">
      <div className="grid h-full gap-4 sm:grid-cols-[1.1fr_1fr]">
        <div className="rounded-lg bg-paper p-4 text-graphite">
          <div className="flex items-center gap-2">
            <FileText aria-hidden="true" className="size-4 text-graphite-muted" strokeWidth={1.75} />
            <span className="t-label text-graphite-muted">service-agreement.pdf · p.2</span>
          </div>
          <div className="mt-4 space-y-2 text-[0.72rem] leading-relaxed">
            <p className="h-2 w-11/12 rounded bg-graphite/10" />
            <p>
              The term of this Agreement is{" "}
              <mark className="rounded bg-signal-500/20 px-0.5 text-graphite [box-shadow:inset_0_-2px_0_var(--color-signal-600)]">twelve (12) months</mark>{" "}
              from the Effective Date.
            </p>
            <p className="h-2 w-10/12 rounded bg-graphite/10" />
            <p>
              Either party may terminate with{" "}
              <mark className="rounded bg-signal-500/20 px-0.5 text-graphite [box-shadow:inset_0_-2px_0_var(--color-signal-600)]">thirty (30) days&apos; written notice</mark>.
            </p>
            <p className="h-2 w-9/12 rounded bg-graphite/10" />
            <p className="h-2 w-11/12 rounded bg-graphite/10" />
          </div>
        </div>
        <div className="space-y-2.5">
          <p className="t-label text-fg-subtle">Extracted fields</p>
          {[
            { k: "Term", v: "12 months", src: "p.2 ¶1" },
            { k: "Notice period", v: "30 days", src: "p.2 ¶3" },
            { k: "Auto-renewal", v: "Not found", src: "abstained" },
          ].map((f) => (
            <div key={f.k} className="rounded-lg border border-white/10 bg-ink-800 px-3 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[0.78rem] text-fg-subtle">{f.k}</span>
                <span className={f.src === "abstained" ? "t-label text-warn" : "t-label text-signal-300"}>{f.src}</span>
              </div>
              <p className="mt-0.5 text-[0.95rem] text-fg">{f.v}</p>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}
