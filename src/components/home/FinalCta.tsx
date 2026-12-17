import { ButtonLink } from "@/components/ui/Button";
import { VyronMark } from "@/components/brand/Logo";
import { Reveal } from "@/components/motion/Reveal";

export function FinalCta({
  title = "Let's build something that moves your business",
  accent = "forward.",
  body = "Tell us what you're trying to build or fix. You'll get a considered reply from the person who would build it, not a sales sequence.",
}: {
  title?: string;
  accent?: string;
  body?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-ink-900 py-[clamp(6rem,14vw,12rem)]">
      <VyronMark
        variant="mono"
        className="pointer-events-none absolute -right-[8%] top-1/2 -z-10 size-[min(70vw,46rem)] -translate-y-1/2 text-white/[0.035]"
      />
      <div aria-hidden="true" className="absolute -left-40 bottom-0 -z-10 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(82,123,255,0.14),transparent)]" />
      <div className="container-x">
        <Reveal>
          <h2 id="cta-title" className="t-display-xl max-w-5xl">
            {title} <span className="serif-accent text-signal-300">{accent}</span>
          </h2>
          <p className="t-lead mt-8 max-w-xl text-fg-muted">{body}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg">
              Start a conversation
            </ButtonLink>
            <ButtonLink href="/work" variant="secondary" size="lg" icon="none">
              Explore our work
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
