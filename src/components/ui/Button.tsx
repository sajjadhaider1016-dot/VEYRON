import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost" | "link";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap font-mono text-[0.72rem] uppercase tracking-[0.16em] transition-[color,background-color,border-color,transform] duration-500 ease-out-expo focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "h-13 bg-fg pl-6 pr-5 text-ink hover:bg-white active:scale-[0.98] shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_18px_50px_-18px_rgba(57,123,255,0.7)] before:absolute before:inset-y-0 before:left-0 before:w-1/3 before:-translate-x-[120%] before:bg-gradient-to-r before:from-transparent before:via-white/70 before:to-transparent hover:before:animate-[sweep_0.9s_ease-out]",
  ghost:
    "h-13 border border-line-strong pl-6 pr-5 text-fg backdrop-blur-sm hover:border-silver/70 hover:bg-white/[0.04] active:scale-[0.98]",
  link: "h-auto px-0 text-fg underline-offset-[6px] hover:underline",
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className="h-3.5 w-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
    >
      <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", arrow = true, className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link {...props} className={`${base} ${variants[variant]} ${className}`}>
      <span className="relative">{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; arrow?: boolean };

export function Button({ variant = "primary", arrow = false, className = "", children, ...props }: ButtonProps) {
  return (
    <button {...props} className={`${base} ${variants[variant]} ${className}`}>
      <span className="relative">{children}</span>
      {arrow && <Arrow />}
    </button>
  );
}
