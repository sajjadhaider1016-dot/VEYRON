import { ButtonLink } from "@/components/ui/Button";

/** Closing call-to-action: a vertical light shaft over an architectural floor. */
export function CtaBand({
  title = (
    <>
      Let&rsquo;s build something <span className="serif-accent text-ice">intelligent.</span>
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
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan/70 to-transparent shadow-[0_0_40px_6px_rgba(47,107,255,0.5)]" />
        <div className="absolute left-1/2 top-1/2 h-[36rem] w-[90rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(47,107,255,0.22),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 [background-image:linear-gradient(to_right,rgba(148,170,214,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,170,214,0.08)_1px,transparent_1px)] [background-size:80px_40px] [mask-image:linear-gradient(to_top,black,transparent)] [transform:perspective(600px)_rotateX(55deg)] origin-bottom" />
      </div>
      <div className="container-x relative py-32 text-center md:py-48">
        <h2 className="display mx-auto max-w-5xl text-[clamp(2.6rem,7vw,6.8rem)] text-fg">{title}</h2>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">{body}</p>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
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
