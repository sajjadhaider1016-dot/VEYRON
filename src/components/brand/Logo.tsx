import { cn } from "@/lib/utils";

/**
 * The VYRON mark: two offset blades forming a V. The left blade is grounded;
 * the right blade rises above it (forward movement) and never touches it
 * (precision). Colours: "duo" uses the signal accent on the rising blade.
 */
export function VyronMark({
  className,
  variant = "duo",
  title,
}: {
  className?: string;
  variant?: "duo" | "mono";
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path fill="currentColor" d="M2.5 5h6.6l7.4 20.2-1.7 4.3z" />
      <path fill={variant === "duo" ? "var(--color-signal-500)" : "currentColor"} d="M23 3h6.6l-9.3 24.6-3.3-8.9z" />
    </svg>
  );
}

export function VyronWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-sans text-[0.95rem] font-semibold tracking-[0.28em]", className)} aria-hidden="true">
      VYRON
    </span>
  );
}

/** Symbol + wordmark lock-up used in the header and footer. */
export function VyronLogo({ className, variant = "duo" }: { className?: string; variant?: "duo" | "mono" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <VyronMark className="size-7" variant={variant} />
      <VyronWordmark />
      <span className="sr-only">VYRON</span>
    </span>
  );
}
