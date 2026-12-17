import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost" | "link";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-[3px] text-[0.9rem] font-medium tracking-[-0.005em] transition-[color,background-color,border-color,transform] duration-500 ease-out-expo focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-50";

/*
 * Primary: solid ink that floods cobalt from the bottom on hover.
 * Ghost: hairline frame that fills with ink.
 */
const variants: Record<Variant, string> = {
  primary:
    "h-12 bg-fg px-6 text-ink before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-blue before:transition-transform before:duration-500 before:ease-out-expo hover:before:scale-y-100 active:scale-[0.98]",
  ghost:
    "h-12 px-6 text-fg shadow-[inset_0_0_0_1px_var(--color-line-strong)] before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-fg before:transition-transform before:duration-500 before:ease-out-expo hover:text-ink hover:before:scale-y-100 active:scale-[0.98]",
  link: "h-auto px-0 text-fg link-draw",
};

function Arrow() {
  return (
    <span aria-hidden className="relative flex h-3.5 w-3.5 overflow-hidden">
      <svg viewBox="0 0 16 16" className="absolute inset-0 h-3.5 w-3.5 transition-transform duration-500 ease-out-expo group-hover:translate-x-4">
        <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <svg viewBox="0 0 16 16" className="absolute inset-0 h-3.5 w-3.5 -translate-x-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0">
        <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </span>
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
      {arrow && (
        <span className="relative">
          <Arrow />
        </span>
      )}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; arrow?: boolean };

export function Button({ variant = "primary", arrow = false, className = "", children, ...props }: ButtonProps) {
  return (
    <button {...props} className={`${base} ${variants[variant]} ${className}`}>
      <span className="relative">{children}</span>
      {arrow && (
        <span className="relative">
          <Arrow />
        </span>
      )}
    </button>
  );
}
