import { cn } from "@/lib/utils";

const tones = {
  neutral: "border-white/15 text-fg-muted [.on-light_&]:border-graphite/15 [.on-light_&]:text-graphite-muted",
  signal: "border-signal-400/40 text-signal-300 [.on-light_&]:border-signal-600/40 [.on-light_&]:text-signal-700",
  ok: "border-ok/40 text-ok [.on-light_&]:text-[#137a4e]",
  warn: "border-warn/40 text-warn [.on-light_&]:text-[#8a5a00]",
} as const;

export function StatusBadge({ children, tone = "neutral", className }: { children: React.ReactNode; tone?: keyof typeof tones; className?: string }) {
  return (
    <span className={cn("t-label inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1", tones[tone], className)}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}
