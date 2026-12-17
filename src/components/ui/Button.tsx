import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-dark";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  /** Main call to action on dark surfaces. */
  primary:
    "bg-signal-500 text-white hover:bg-signal-400 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_10px_30px_-12px_rgba(82,123,255,0.7)]",
  /** Secondary action on dark surfaces. */
  secondary: "border border-white/16 text-fg hover:border-white/40 hover:bg-white/[0.04]",
  /** Text-weight action. */
  ghost: "text-fg hover:text-signal-300 px-0!",
  /** Main action on light surfaces. */
  light: "bg-graphite text-paper hover:bg-signal-600",
  /** Secondary action on light surfaces. */
  "outline-dark": "border border-graphite/20 text-graphite hover:border-graphite/60",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-6 text-base",
};

type CommonProps = { variant?: Variant; size?: Size; icon?: "arrow" | "external" | "none"; children: ReactNode; className?: string };

function Icon({ icon }: { icon: CommonProps["icon"] }) {
  if (icon === "none") return null;
  const Cmp = icon === "external" ? ArrowUpRight : ArrowRight;
  return (
    <Cmp
      aria-hidden="true"
      className="size-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-0.5"
      strokeWidth={1.75}
    />
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  icon = "arrow",
  children,
  className,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const external = typeof href === "string" && /^https?:\/\//.test(href);
  const cls = cn(base, variants[variant], sizes[size], className);
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <Icon icon={icon === "arrow" ? "external" : icon} />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
      <Icon icon={icon} />
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  icon = "none",
  children,
  className,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
      <Icon icon={icon} />
    </button>
  );
}

/** Inline text link with an arrow, for "Read more" style actions. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group/al inline-flex items-center gap-1.5 text-[0.9375rem] font-medium underline decoration-current/25 underline-offset-[6px] transition-colors hover:decoration-current",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/al:translate-x-0.5" strokeWidth={1.75} />
    </Link>
  );
}
