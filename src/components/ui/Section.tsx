import type { ReactNode } from "react";

/** Numbered editorial section header: index + label on the left, heading on the right. */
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
    <div className={`grid gap-6 md:grid-cols-12 md:gap-10 ${className}`}>
      <div className="md:col-span-3">
        <p className="eyebrow flex items-center gap-3">
          {index && <span className="text-blue-soft">{index}</span>}
          <span className="h-px w-6 bg-line-strong" aria-hidden />
          <span>{label}</span>
        </p>
      </div>
      <div className="md:col-span-9">
        <Heading className="display text-[clamp(2rem,4.6vw,3.9rem)] text-fg">{title}</Heading>
        {intro && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</div>}
      </div>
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
    <section id={id} className={`relative ${bordered ? "border-t hairline" : ""} py-24 md:py-36 ${className}`} {...rest}>
      <div className="container-x">{children}</div>
    </section>
  );
}
