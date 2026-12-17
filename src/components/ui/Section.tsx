import type { ReactNode } from "react";

/**
 * Editorial section header: a numbered label with a light bar, a large light-weight
 * heading and an optional intro set in the right-hand columns.
 */
export function SectionHeader({
  index,
  label,
  title,
  intro,
  className = "",
  as: Heading = "h2",
}: {
  index?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:gap-10 ${className}`}>
      <div className="lg:col-span-12">
        <p className="label flex items-center gap-3 text-silver">
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
          {index ? <span className="text-cyan">{index}</span> : null}
          {label}
        </p>
      </div>
      <div className="lg:col-span-8">
        <Heading className="display text-[clamp(2.3rem,5.2vw,5rem)] text-fg">{title}</Heading>
      </div>
      {intro && <div className="max-w-xl text-lg leading-relaxed text-muted lg:col-span-4 lg:self-end">{intro}</div>}
    </div>
  );
}

export function Section({
  children,
  className = "",
  id,
  bordered = true,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  bordered?: boolean;
  "aria-labelledby"?: string;
}) {
  return (
    <section id={id} className={`relative py-24 md:py-36 ${className}`} {...rest}>
      {bordered && (
        <div aria-hidden className="container-x absolute inset-x-0 top-0">
          <div className="h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
        </div>
      )}
      <div className="container-x">{children}</div>
    </section>
  );
}
