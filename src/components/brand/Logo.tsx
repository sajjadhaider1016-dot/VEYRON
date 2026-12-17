import { useId } from "react";

/** Path data for the VYRON mark, drawn on a 32×32 grid. */
export const MARK_V = "M4.5 6.5h5.8L16 19.4l5.7-12.9h5.8L18.6 26h-5.2z";
export const MARK_NODE = { cx: 16, cy: 8.6, r: 2.15 };

type MarkProps = {
  className?: string;
  /** "color" = ink with a cobalt node, "mono" = currentColor */
  variant?: "color" | "mono";
  title?: string;
};

/** The geometric VYRON symbol: a forward vector (V) holding a single node. */
export function Mark({ className, variant = "color", title }: MarkProps) {
  const id = useId().replace(/:/g, "");
  const gradient = `vm-${id}`;
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {variant === "color" && (
        <defs>
          <linearGradient id={gradient} x1="4" y1="6" x2="28" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#121210" />
            <stop offset="1" stopColor="#34332f" />
          </linearGradient>
        </defs>
      )}
      <path d={MARK_V} fill={variant === "color" ? `url(#${gradient})` : "currentColor"} />
      <circle
        cx={MARK_NODE.cx}
        cy={MARK_NODE.cy}
        r={MARK_NODE.r}
        fill={variant === "color" ? "#2340ff" : "currentColor"}
      />
    </svg>
  );
}

/** Mark + wordmark lockup. */
export function Logo({ className = "", variant = "color" }: { className?: string; variant?: "color" | "mono" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark className="h-6 w-6 shrink-0" variant={variant} />
      <span className="font-display text-[0.95rem] font-semibold tracking-[0.32em] text-fg">VYRON</span>
    </span>
  );
}
