import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";

const principles = [
  {
    title: "Engineering first",
    body: "Typed code, tested integrations, documented systems. The same discipline whether the feature uses AI or not.",
  },
  {
    title: "AI where it earns its place",
    body: "Language models are used for the messy parts of a process: unstructured text, documents, judgement calls that need context. Everything else stays deterministic.",
  },
  {
    title: "People stay in control",
    body: "Review queues, approval steps and audit trails are designed in from the start, so automation supports your team instead of surprising it.",
  },
];

export function Introduction() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="on-light section relative overflow-hidden">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Eyebrow index="01">Company</Eyebrow>
          <SplitHeading
            as="h2"
            className="t-display-l mt-6"
            lines={[{ text: "Technology should" }, { text: "move your business" }, { text: "forward.", accent: true }]}
          />
        </div>
        <div className="lg:col-span-5 lg:pt-16">
          <Reveal>
            <p className="t-lead text-graphite">
              VYRON combines software engineering, applied AI and automation to solve real operational problems: the inbox nobody can keep
              up with, the report rebuilt every month, the knowledge that only lives in a few people&apos;s heads.
            </p>
            <p className="t-body mt-5 text-graphite-muted">
              We are a founder-led company. You work directly with the person who designs and builds your system, from the first
              conversation to the day it is running in your business.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="container-x mt-20">
      <Reveal as="ol" stagger={0.12} className="grid gap-px overflow-hidden rounded-2xl border border-graphite/10 bg-graphite/10 md:grid-cols-3">
        {principles.map((p, i) => (
          <RevealItem as="li" key={p.title} className="bg-paper p-8 lg:p-10">
            <span className="t-label text-signal-600">0{i + 1}</span>
            <h3 className="t-h3 mt-10">{p.title}</h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-graphite-muted">{p.body}</p>
          </RevealItem>
        ))}
      </Reveal>
      </div>
    </section>
  );
}
