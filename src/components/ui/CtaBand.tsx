import { ButtonLink } from "@/components/ui/Button";

/** Closing call-to-action used across pages. */
export function CtaBand({
  title = (
    <>
      Let&rsquo;s build something <span className="serif-accent text-cyan">intelligent.</span>
    </>
  ),
  body = "Tell us about the workflow, the documents or the decision you want to improve. We will reply with honest feedback on whether AI is the right fit.",
  primary = { label: "Start a conversation", href: "/contact" },
  secondary,
}: {
  title?: React.ReactNode;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden border-t hairline">
      <div
        aria-hidden
        className="absolute left-1/2 top-full h-[60rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue/20 [box-shadow:0_0_160px_20px_rgba(57,123,255,0.18),inset_0_0_120px_rgba(83,215,242,0.08)]"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-full h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/15"
      />
      <div className="container-x relative py-28 text-center md:py-40">
        <h2 className="display mx-auto max-w-4xl text-[clamp(2.4rem,6vw,5.2rem)] text-fg">{title}</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">{body}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} variant="ghost">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
