import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

const models = [
  {
    name: "Custom Development Projects",
    tag: "Fixed scope or custom quote",
    body: "A defined workflow, product or feature with agreed inputs, outputs and milestones. Scope and price are agreed in writing before work starts.",
    points: ["Written scope and milestones", "Demo at each milestone", "You own the code"],
    price: "Quoted after discovery",
  },
  {
    name: "Ongoing AI Engineering Retainers",
    tag: "Monthly",
    body: "A monthly plan for systems already in production: monitoring, fixes, model updates and a set number of improvements each month.",
    points: ["Agreed response times", "Model and prompt updates", "Cancel with notice"],
    price: "Quoted after discovery",
  },
  {
    name: "Product Subscriptions",
    tag: "Planned",
    body: "Monthly or annual plans for VYRON software with usage limits per tier. VYRON Ops is a working demo today; no product is on sale yet.",
    points: ["Free, Pro, Business and Enterprise tiers planned", "Usage-based limits", "Early access on request"],
    price: "Not yet on sale",
  },
];

/** Section 09: engagement models. Three ways to work together, with honest pricing status. */
export function EngagementModels() {
  return (
    <section aria-labelledby="models-title" className="relative border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          index="09"
          label="Engagement models"
          title={<span id="models-title">Three ways to work with us.</span>}
          intro="No invented price lists. Projects are priced after a free discovery call, and the estimator gives you an indication of effort before you ask."
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {models.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08} className="flex">
              <article className="group relative flex w-full flex-col border border-line bg-ink-2/60 p-8 transition-colors duration-500 hover:border-line-strong md:p-10">
                <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-cyan transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
                <p className="label text-cyan">{m.tag}</p>
                <h3 className="display mt-8 text-[1.9rem] leading-[1.05] text-fg">{m.name}</h3>
                <p className="mt-5 leading-relaxed text-muted">{m.body}</p>
                <ul className="mt-8 space-y-2.5 border-t border-line pt-6 text-[0.92rem] text-silver">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-cyan" />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-10 font-mono text-[0.75rem] uppercase tracking-[0.14em] text-dim">{m.price}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-muted">
            Want a rough idea of effort first? The project estimator gives an indication in a minute and passes it to your inquiry.
          </p>
          <div className="flex flex-col gap-3 xs:flex-row">
            <ButtonLink href="/pricing#estimator">Open the estimator</ButtonLink>
            <Link href="/pricing" className="inline-flex h-13 items-center px-2 text-[0.92rem] text-fg underline-offset-4 hover:underline">
              How pricing works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
