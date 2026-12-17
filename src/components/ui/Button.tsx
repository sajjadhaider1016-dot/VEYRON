import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost" | "link";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap text-sm font-medium transition-[color,background-color,border-color,transform] duration-300 ease-out-expo focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "h-12 rounded-full bg-fg px-6 text-ink hover:bg-white active:scale-[0.98] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_10px_40px_-12px_rgba(57,123,255,0.55)]",
  ghost:
    "h-12 rounded-full border border-line-strong px-6 text-fg hover:border-fg/60 hover:bg-white/[0.03] active:scale-[0.98]",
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
      <span>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; arrow?: boolean };

export function Button({ variant = "primary", arrow = false, className = "", children, ...props }: ButtonProps) {
  return (
    <button {...props} className={`${base} ${variants[variant]} ${className}`}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </button>
  );
}
