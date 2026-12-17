import { ButtonLink } from "@/components/ui/Button";
import { HeroCore } from "@/components/three/HeroCore";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-labelledby="hero-title">
      {/* Atmosphere */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,rgba(57,123,255,0.16),transparent_60%),radial-gradient(ellipse_50%_40%_at_10%_90%,rgba(83,215,242,0.07),transparent_70%)]" />
      <div aria-hidden className="grid-bg absolute inset-0 -z-20 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_60%_45%,black,transparent)]" />
      <HeroCore className="-z-10" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-ink to-transparent" />

      <div className="container-x relative flex flex-1 flex-col justify-end pb-14 pt-32 md:pb-20">
        <div className="max-w-[56rem]">
          <p className="eyebrow mb-7 flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 animate-[pulse-dot_2.4s_ease-in-out_infinite] rounded-full bg-cyan" aria-hidden />
            AI solutions &amp; products
          </p>
          <h1 id="hero-title" className="display text-[clamp(2.9rem,8.4vw,7.6rem)] text-fg">
            AI Systems That Move Business{" "}
            <span className="serif-accent text-gradient pr-2">Forward.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            We build intelligent products, autonomous agents, and business automation systems that transform how
            modern businesses operate.
          </p>
          <div className="mt-10 flex flex-col gap-3 xs:flex-row">
            <ButtonLink href="/solutions">Explore Our Solutions</ButtonLink>
            <ButtonLink href="/products/vyron-ops" variant="ghost">
              Discover VYRON Ops
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 hidden items-end justify-between border-t hairline pt-6 md:flex">
          <dl className="grid grid-cols-3 gap-12 text-sm">
            {[
              ["Solutions", "Automation · Agents · Documents"],
              ["Flagship product", "VYRON Ops — demo available"],
              ["Principle", "Human review by design"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-2 text-fg/90">{v}</dd>
              </div>
            ))}
          </dl>
          <a href="#introduction" className="eyebrow group flex items-center gap-3 hover:text-fg">
            Scroll
            <span className="relative block h-10 w-px overflow-hidden bg-line-strong" aria-hidden>
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scan_2.2s_ease-in-out_infinite] bg-cyan" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
