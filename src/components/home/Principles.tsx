import { Icon, type IconName } from "@/components/ui/Icon";

export const principles: { title: string; body: string; icon: IconName }[] = [
  { title: "Deterministic where it matters", body: "Models read and classify. Calculations, validation and business rules run in tested code, so figures are reproducible.", icon: "code" },
  { title: "Human review by design", body: "Review and approval steps are part of the architecture, not an afterthought. People decide what is sent, paid or published.", icon: "approval" },
  { title: "Source-referenced output", body: "Extracted values and answers stay linked to the text they came from, so anyone can check them.", icon: "link" },
  { title: "Model-agnostic architecture", body: "AI providers sit behind interfaces. Models can be compared, swapped or run in a preferred environment without a rebuild.", icon: "layers" },
  { title: "Security and data minimisation", body: "Least-privilege access, secrets kept server-side, and only the data a workflow needs, for as long as it needs it.", icon: "lock" },
  { title: "Measured rollout", body: "Every system is tested on real examples before launch and monitored afterwards. Scope grows when results justify it.", icon: "target" },
];

export function Principles() {
  return (
    <div className="mt-16 grid border-l border-t hairline sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
      {principles.map((p) => (
        <div key={p.title} className="group relative border-b border-r hairline p-7 transition-colors duration-500 hover:bg-white/[0.015] md:p-9">
          <Icon name={p.icon} className="h-6 w-6 text-cyan" />
          <h3 className="mt-8 text-xl font-medium tracking-tight text-fg">{p.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
          <span aria-hidden className="absolute left-0 top-0 h-px w-0 bg-gradient-to-r from-blue to-cyan transition-all duration-700 ease-out-expo group-hover:w-full" />
        </div>
      ))}
    </div>
  );
}
