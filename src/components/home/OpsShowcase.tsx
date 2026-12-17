import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TiltStage } from "@/components/ui/TiltStage";
import { OpsInterface } from "@/components/ops/OpsInterface";

const callouts = [
  { k: "Reads", v: "Emails and attachments are classified and routed automatically." },
  { k: "Extracts", v: "Every value keeps a reference to the exact line it came from." },
  { k: "Calculates", v: "NOI, cap rate and DSCR come from tested code, never from a model." },
  { k: "Asks", v: "A person reviews and approves before anything moves." },
];

/** Section 4: VYRON Ops presented like a product launch. */
export function OpsShowcase() {
  return (
    <section aria-labelledby="ops-title" className="relative isolate overflow-hidden border-t hairline pb-24 pt-24 md:pb-36 md:pt-36">
      <div aria-hidden className="absolute inset-x-0 top-[38%] -z-10 h-[60rem] bg-[radial-gradient(ellipse_55%_45%_at_50%_40%,rgba(57,123,255,0.2),transparent_70%)]" />
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="container-x">
        <Reveal className="text-center">
          <p className="label text-dim">[ 05 ] — Products · Flagship · Interactive demo</p>
          <h2 id="ops-title" className="mega mx-auto mt-8 text-[clamp(3.6rem,13vw,12rem)] text-fg">
            VYRON <span className="silver">Ops</span>
          </h2>
          <p className="display mx-auto mt-6 max-w-3xl text-[clamp(1.3rem,2.4vw,2rem)] text-silver">
            Turn business information into actionable intelligence.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 xs:flex-row">
            <ButtonLink href="/products/vyron-ops#demo">Try the live demo</ButtonLink>
            <ButtonLink href="/products/vyron-ops" variant="ghost">
              Product overview
            </ButtonLink>
          </div>
        </Reveal>

        <TiltStage className="mt-16 md:mt-24">
          <OpsInterface />
        </TiltStage>
        <p className="label mt-5 text-center text-dim">
          Rendered from the demo&apos;s fictional sample listing · deterministic processing, no AI model
        </p>

        <dl className="mt-16 grid gap-px border hairline bg-line sm:grid-cols-2 lg:grid-cols-4">
          {callouts.map((c, i) => (
            <Reveal key={c.k} delay={i * 0.06} className="bg-ink p-6 md:p-8">
              <dt className="label flex items-center gap-3 text-fg">
                <span className="font-mono text-cyan">0{i + 1}</span>
                {c.k}
              </dt>
              <dd className="mt-3 leading-relaxed text-muted">{c.v}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
