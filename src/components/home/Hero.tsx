import { ButtonLink } from "@/components/ui/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { HeroVisual } from "@/components/three/HeroVisual";
import { Reveal } from "@/components/motion/Reveal";

const facts = [
  { label: "What we build", value: "AI automation, custom software, AI integration" },
  { label: "Who it's for", value: "Professional services, consulting firms, agencies" },
  { label: "Where", value: "US · UK · UAE · Pakistan · remote worldwide" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-900 pt-[var(--header-h)]">
      {/* Atmosphere: a single low light source behind the sculpture, not a gradient wash. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[8%] h-[80%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(82,123,255,0.16),transparent)]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-ink-900 to-transparent" />
      </div>

      <HeroVisual className="absolute inset-x-0 top-[var(--header-h)] h-[48svh] sm:h-[52svh] lg:inset-y-0 lg:left-auto lg:right-[-4%] lg:top-0 lg:h-full lg:w-[64%]" />

      <div className="container-x relative flex flex-1 flex-col justify-end pb-10 pt-[44svh] sm:pt-[48svh] lg:justify-center lg:pb-16 lg:pt-12">
        <div className="max-w-[44rem]">
          <Reveal>
            <p className="t-label flex items-center gap-3 text-fg-muted">
              <span className="text-signal-400">VYRON</span>
              <span aria-hidden="true" className="h-px w-6 bg-white/30" />
              AI technology &amp; software
            </p>
          </Reveal>
          <SplitHeading
            animateOnMount
            className="t-display-xl mt-6 text-fg"
            lines={[{ text: "Intelligence." }, { text: "Engineered for", accent: false }, { text: "impact.", accent: true }]}
            delay={0.15}
          />
          <Reveal delay={0.45}>
            <p className="t-lead mt-7 max-w-[36rem] text-fg-muted">
              We build intelligent software, AI-powered automation and digital systems that turn complex business challenges into practical
              solutions.
            </p>
          </Reveal>
          <Reveal delay={0.6} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/contact" size="lg">
              Discuss your project
            </ButtonLink>
            <ButtonLink href="#capabilities" variant="secondary" size="lg" icon="none">
              Explore our capabilities
            </ButtonLink>
          </Reveal>
        </div>
      </div>

      <div className="relative border-t border-white/8">
        <div className="container-x grid grid-cols-1 gap-4 py-5 sm:grid-cols-3 sm:gap-8">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 max-sm:[&:nth-child(n+2)]:hidden">
              <span className="t-label text-fg-subtle">{f.label}</span>
              <span className="text-[0.9375rem] text-fg-muted">{f.value}</span>
            </div>
          ))}
        </div>
        <a
          href="#intro"
          className="absolute bottom-6 right-[var(--gutter)] hidden h-12 w-7 items-start justify-center overflow-hidden rounded-full border border-white/20 pt-2 lg:flex"
          aria-label="Scroll to the next section"
        >
          <span aria-hidden="true" className="block h-3 w-px bg-fg/80 motion-safe:animate-[vy-scroll-cue_2.2s_var(--ease-in-out-quart)_infinite]" />
        </a>
      </div>
    </section>
  );
}
