import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { Process } from "@/components/home/Process";
import { FinalCta } from "@/components/home/FinalCta";
import { VyronMark } from "@/components/brand/Logo";
import { company } from "@/content/site";
import { founder } from "@/content/founder";

export const metadata: Metadata = {
  title: "About",
  description:
    "VYRON is a founder-led AI technology and software company. We design and build AI-powered software, intelligent automation and digital systems for growing businesses.",
  alternates: { canonical: "/about" },
};

const principles = [
  { title: "Solve the real problem", body: "We start from the work your team does every day, not from a technology we want to use. Sometimes the right answer is not AI." },
  { title: "Engineer it properly", body: "Typed code, tests, documentation and monitoring. Software that a future developer can understand and extend." },
  { title: "Be honest about limits", body: "We say what a model can and cannot do, what a project will really take, and when something is not ready." },
  { title: "Keep people in control", body: "Review steps, approvals and audit trails are part of the design, so automation earns trust instead of demanding it." },
  { title: "Leave you independent", body: "You own the code, the data and the accounts. Handover includes documentation, so you are never locked in." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }]}
        eyebrow="About VYRON"
        size="xl"
        lines={[{ text: "Built to move" }, { text: "businesses", accent: false }, { text: "forward.", accent: true }]}
        lead={company.description}
      />

      <section aria-labelledby="philosophy-title" className="on-light section">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow index="01">Philosophy</Eyebrow>
            <h2 id="philosophy-title" className="t-display-m mt-6">
              Intelligence is only useful when it is <span className="serif-accent">engineered.</span>
            </h2>
          </div>
          <Reveal className="space-y-6 lg:col-span-6 lg:col-start-7 lg:pt-14">
            <p className="t-lead text-graphite">
              AI has made it possible to automate work that used to need a person to read, interpret and decide. That is a real change. But a
              model on its own is not a system your business can depend on.
            </p>
            <p className="text-[1rem] leading-relaxed text-graphite-muted">
              Dependable systems come from the unglamorous parts: clear data models, validation, error handling, permissions, monitoring and
              documentation. VYRON exists to do both halves well: applied AI where it earns its place, and solid software engineering
              everywhere else.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Mission and vision" className="bg-ink-900 section">
        <div className="container-x grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
          <div className="bg-ink-900 p-8 lg:p-14">
            <p className="t-label text-signal-300">Mission</p>
            <p className="mt-8 text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.03em]">
              Help growing businesses replace slow, manual work with intelligent software they understand and control.
            </p>
          </div>
          <div className="bg-ink-900 p-8 lg:p-14">
            <p className="t-label text-signal-300">Vision</p>
            <p className="mt-8 text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.03em]">
              A company where small teams can operate with the reach of large ones, because the right systems do the repetitive work.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="on-light section">
        <div className="container-x">
          <Eyebrow index="02">Principles</Eyebrow>
          <h2 id="principles-title" className="t-display-m mt-6 max-w-3xl">
            How we work, <span className="serif-accent">written down.</span>
          </h2>
          <Reveal as="ol" stagger={0.08} className="mt-14">
            {principles.map((p, i) => (
              <RevealItem as="li" key={p.title} className="grid gap-4 border-t border-graphite/15 py-8 md:grid-cols-12 md:gap-8">
                <span className="t-label text-signal-600 md:col-span-1">0{i + 1}</span>
                <h3 className="t-h3 md:col-span-4">{p.title}</h3>
                <p className="text-[1rem] leading-relaxed text-graphite-muted md:col-span-6 md:col-start-7">{p.body}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="founder-title" className="bg-ink-900 section relative overflow-hidden">
        <VyronMark variant="mono" className="pointer-events-none absolute -left-24 top-1/2 size-[30rem] -translate-y-1/2 text-white/[0.03]" />
        <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow index="03">Founder-led</Eyebrow>
            <h2 id="founder-title" className="t-display-m mt-6">
              You work with the person who <span className="serif-accent text-signal-300">builds it.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-14">
            {founder ? (
              <div>
                <p className="t-h3">{founder.name}</p>
                <p className="t-label mt-2 text-fg-muted">{founder.role}</p>
                {founder.bio.map((para) => (
                  <p key={para.slice(0, 32)} className="mt-5 text-[1rem] leading-relaxed text-fg-muted">
                    {para}
                  </p>
                ))}
              </div>
            ) : (
              <>
                <p className="t-lead text-fg-muted">
                  VYRON is a new, founder-led company. There is no account manager between you and the engineer: the person you speak to in the
                  first call is the person who designs and builds your system.
                </p>
                <p className="mt-5 text-[1rem] leading-relaxed text-fg-subtle">
                  We work with clients in the {company.markets.slice(0, -1).join(", ")} and {company.markets.at(-1)}, and with businesses in
                  other markets, remotely and in English.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <Process index="04" />
      <FinalCta />
    </>
  );
}
