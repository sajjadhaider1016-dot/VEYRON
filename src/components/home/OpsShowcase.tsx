import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TiltStage } from "@/components/ui/TiltStage";
import { OpsInterface } from "@/components/ops/OpsInterface";
import { products } from "@/content/products";

const callouts = [
  { k: "Reads", v: "Emails and attachments are classified: requests, invoices, deals, scheduling." },
  { k: "Extracts", v: "Every value keeps a reference to the line it came from." },
  { k: "Calculates", v: "Totals, margins and deal metrics come from tested code, never a model." },
  { k: "Asks", v: "A person reviews and approves before anything moves." },
];

/**
 * Featured products on a dark plate: VYRON Ops with its real demo interface,
 * then the two in-development products with their honest status.
 */
export function OpsShowcase() {
  const others = products.filter((p) => p.href && p.slug !== "vyron-ops");
  return (
    <section aria-labelledby="ops-title" className="theme-dark relative isolate overflow-hidden pb-28 pt-28 md:pb-40 md:pt-36">

      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-12">
            <p className="label flex items-center gap-3 border-t border-fg pt-4 text-muted">
              <span className="text-blue">02</span>
              Flagship product · Interactive demo
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <h2 id="ops-title" className="mega whitespace-nowrap text-[clamp(3.4rem,9vw,8.6rem)] text-fg">
              VYRON Ops
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:self-end">
            <p className="max-w-md text-[clamp(1.1rem,1.6vw,1.3rem)] leading-relaxed text-silver">
              One inbox for every kind of business document. Read, extract, calculate and approve, with every figure traced to its source.
            </p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row">
              <ButtonLink href="/products/vyron-ops#demo">Try the live demo</ButtonLink>
              <ButtonLink href="/products/vyron-ops" variant="ghost">
                Product overview
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <div className="relative mt-16 md:mt-24">
          {/* Floating spec tags around the interface (desktop) */}
          <ul aria-label="What the demo does" className="pointer-events-none absolute inset-0 z-10 hidden xl:block">
            {callouts.map((c, i) => (
              <li
                key={c.k}
                className={`absolute w-56 rounded-[3px] border border-line-strong bg-ink/90 p-4 backdrop-blur-md ${
                  ["-left-6 top-[12%]", "-right-6 top-[20%]", "-left-10 bottom-[18%]", "-right-10 bottom-[10%]"][i]
                }`}
              >
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-blue">0{i + 1} / {c.k}</p>
                <p className="mt-1.5 text-sm leading-snug text-silver">{c.v}</p>
              </li>
            ))}
          </ul>
          <TiltStage className="mx-auto max-w-6xl">
            <OpsInterface />
          </TiltStage>
          <p className="label mt-6 text-dim">
            Shown with one of the demo&apos;s fictional sample scenarios (a property deal). Deterministic processing, no AI model.
          </p>
          <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:hidden">
            {callouts.map((c, i) => (
              <div key={c.k}>
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-blue">0{i + 1} / {c.k}</dt>
                <dd className="mt-1.5 text-muted">{c.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Product plinths */}
        <div className="mt-28 grid gap-6 md:mt-36 md:grid-cols-2">
          {others.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link href={p.href!} className="group relative block overflow-hidden rounded-[3px] border border-line bg-ink-2 p-8 transition-colors duration-500 hover:bg-ink-3 md:p-12">
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-blue transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
                <div className="relative flex flex-wrap items-center justify-between gap-3">
                  <span className="label rounded-[2px] border border-line-strong px-2.5 py-1 text-fg">{p.status}</span>
                  <span className="text-[0.78rem] text-dim">{p.origin}</span>
                </div>
                <h3 className="relative mt-16 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-medium tracking-[-0.04em] text-fg">
                  {p.name}
                </h3>
                <p className="relative mt-3 text-lg text-silver">{p.positioning}</p>
                <p className="relative mt-4 max-w-md leading-relaxed text-muted">{p.summary}</p>
                <span className="relative mt-10 inline-flex items-center gap-2 text-[0.9rem] text-fg">
                  Product overview
                  <span aria-hidden className="text-blue transition-transform duration-500 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
