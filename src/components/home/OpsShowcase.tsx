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
 * Section 4: featured products. VYRON Ops is staged like a launch: the real
 * demo interface stands on a lit floor. The two in-development products sit
 * beneath it as a pair of plinths with their honest status.
 */
export function OpsShowcase() {
  const others = products.filter((p) => p.href && p.slug !== "vyron-ops");
  return (
    <section aria-labelledby="ops-title" className="relative isolate overflow-hidden pb-28 pt-28 md:pb-40 md:pt-40">
      {/* Light shaft and floor */}
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-[46rem] w-[min(70rem,140vw)] -translate-x-1/2 bg-[conic-gradient(from_180deg_at_50%_0%,transparent_160deg,rgba(111,184,255,0.16)_175deg,rgba(207,224,255,0.22)_180deg,rgba(111,184,255,0.16)_185deg,transparent_200deg)] blur-xl" />
      <div aria-hidden className="absolute inset-x-0 top-[44%] -z-10 h-[40rem] [background:linear-gradient(to_bottom,transparent,rgba(3,5,10,1)),repeating-linear-gradient(90deg,rgba(148,170,214,0.08)_0_1px,transparent_1px_80px)] [transform:perspective(800px)_rotateX(62deg)] origin-top" />

      <div className="container-x">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-3 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 text-[0.8rem] text-silver">
            <span className="h-1.5 w-1.5 rounded-full bg-ok shadow-[0_0_10px_#5ee0a8]" aria-hidden />
            Flagship product · Interactive demo
          </p>
          <h2 id="ops-title" className="mt-8 font-display text-[clamp(3.4rem,11vw,10rem)] font-extralight leading-[0.9] tracking-[-0.06em] text-fg">
            VYRON <span className="volt">Ops</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[clamp(1.1rem,1.8vw,1.4rem)] font-light text-silver">
            One inbox for every kind of business document. Read, extract, calculate and approve, with every figure traced to its source.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 xs:flex-row">
            <ButtonLink href="/products/vyron-ops#demo">Try the live demo</ButtonLink>
            <ButtonLink href="/products/vyron-ops" variant="ghost">
              Product overview
            </ButtonLink>
          </div>
        </Reveal>

        <div className="relative mt-16 md:mt-24">
          {/* Floating spec tags around the interface (desktop) */}
          <ul aria-label="What the demo does" className="pointer-events-none absolute inset-0 z-10 hidden xl:block">
            {callouts.map((c, i) => (
              <li
                key={c.k}
                className={`absolute w-56 rounded-2xl border border-line-strong bg-ink/80 p-4 backdrop-blur-md ${
                  ["-left-6 top-[12%]", "-right-6 top-[20%]", "-left-10 bottom-[18%]", "-right-10 bottom-[10%]"][i]
                }`}
              >
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-blue-soft">0{i + 1} / {c.k}</p>
                <p className="mt-1.5 text-sm leading-snug text-silver">{c.v}</p>
              </li>
            ))}
          </ul>
          <TiltStage className="mx-auto max-w-6xl">
            <OpsInterface />
          </TiltStage>
          <p className="mt-6 text-center text-[0.8rem] text-dim">
            Shown with one of the demo&apos;s fictional sample scenarios (a property deal). Deterministic processing, no AI model.
          </p>
          <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:hidden">
            {callouts.map((c, i) => (
              <div key={c.k}>
                <dt className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-blue-soft">0{i + 1} / {c.k}</dt>
                <dd className="mt-1.5 text-muted">{c.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Product plinths */}
        <div className="mt-28 grid gap-6 md:mt-36 md:grid-cols-2">
          {others.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link href={p.href!} className="group relative block overflow-hidden rounded-[2rem] border border-line bg-[linear-gradient(160deg,rgba(255,255,255,0.05),rgba(255,255,255,0)_45%)] p-8 md:p-12">
                <span aria-hidden className="absolute -bottom-px left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
                <span aria-hidden className="absolute -bottom-40 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(61,123,255,0.22),transparent_65%)] opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="relative flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-volt/15 px-3 py-1 text-[0.75rem] text-blue-soft ring-1 ring-inset ring-volt/40">{p.status}</span>
                  <span className="text-[0.78rem] text-dim">{p.origin}</span>
                </div>
                <h3 className="relative mt-16 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-extralight tracking-[-0.05em] text-fg">
                  {p.name}
                </h3>
                <p className="relative mt-3 text-lg font-light text-silver">{p.positioning}</p>
                <p className="relative mt-4 max-w-md leading-relaxed text-muted">{p.summary}</p>
                <span className="relative mt-10 inline-flex items-center gap-2 text-[0.9rem] text-fg">
                  Product overview
                  <span aria-hidden className="text-cyan transition-transform duration-500 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
