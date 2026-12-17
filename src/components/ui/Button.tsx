import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost" | "link";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-full text-[0.9rem] font-medium tracking-[-0.005em] transition-[color,background-color,border-color,box-shadow,transform] duration-500 ease-out-expo focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "h-13 bg-volt pl-7 pr-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_0_0_1px_rgba(143,179,255,0.45),0_14px_44px_-10px_rgba(47,107,255,0.85)] hover:bg-[#4f88ff] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_0_1px_rgba(207,224,255,0.7),0_18px_60px_-8px_rgba(47,107,255,1)] active:scale-[0.98] before:absolute before:inset-y-0 before:left-0 before:w-1/3 before:-translate-x-[120%] before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent hover:before:animate-[sweep_0.9s_ease-out]",
  ghost:
    "h-13 bg-white/[0.03] pl-7 pr-3 text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_0_1px_rgba(178,196,232,0.28)] backdrop-blur-md hover:bg-white/[0.07] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_0_1px_rgba(207,224,255,0.6)] active:scale-[0.98]",
  link: "h-auto px-0 text-fg underline-offset-[6px] hover:underline",
};

function Arrow({ variant }: { variant: Variant }) {
  if (variant === "link")
    return (
      <svg viewBox="0 0 16 16" aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5">
        <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  return (
    <span
      aria-hidden
      className={`relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 ${variant === "primary" ? "bg-white text-volt" : "bg-white/10 text-fg"}`}
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 -rotate-45 transition-transform duration-500 ease-out-expo group-hover:rotate-0">
        <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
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
    <Link {...props} className={`${base} ${variants[variant]} ${arrow || variant === "link" ? "" : "!pr-7"} ${className}`}>
      <span className="relative">{children}</span>
      {arrow && <Arrow variant={variant} />}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; arrow?: boolean };

export function Button({ variant = "primary", arrow = false, className = "", children, ...props }: ButtonProps) {
  return (
    <button {...props} className={`${base} ${variants[variant]} ${arrow || variant === "link" ? "" : "!pr-7"} ${className}`}>
      <span className="relative">{children}</span>
      {arrow && <Arrow variant={variant} />}
    </button>
  );
}
