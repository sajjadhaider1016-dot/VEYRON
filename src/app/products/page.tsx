import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { products } from "@/content/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description:
    "VYRON Products: VYRON Ops for business email and document intelligence (interactive demo), with VYRON Agents and VYRON Intelligence in development.",
  path: "/products",
});

const STATUS_CLS: Record<string, string> = {
  "Interactive demo": "border-cyan/50 text-cyan",
  "In development": "border-blue/50 text-blue-soft",
  "Coming soon": "border-line-strong text-muted",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        index="P/00"
        crumbs={[{ name: "Products", path: "/products" }]}
        label="VYRON Products"
        visual={
          <figure className="ticks border hairline bg-ink-2/70 p-6 md:p-8" aria-label="Product lineup by stage">
            <figcaption className="label mb-6 text-dim">Lineup · stage</figcaption>
            <ol className="space-y-3">
              {products.map((p, i) => (
                <li key={p.slug} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-t hairline pt-3">
                  <span className={`h-2 w-2 ${i === 0 ? "animate-[pulse-dot_1.6s_ease-in-out_infinite] bg-cyan" : i === 1 ? "bg-blue" : "bg-steel"}`} aria-hidden />
                  <span className="font-display text-lg font-semibold tracking-tight text-fg [font-stretch:110%]">{p.name}</span>
                  <span className="label text-dim">{p.status}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 h-1 w-full bg-white/[0.05]">
              <div className="h-full w-1/3 bg-gradient-to-r from-blue to-cyan" />
            </div>
            <p className="label mt-2 text-dim">1 of 3 available as a demo</p>
          </figure>
        }
        title={
          <>
            Our own products, built on <span className="silver">what we learn in the field.</span>
          </>
        }
        intro={
          <p>
            VYRON Products turns proven patterns from client work into software. VYRON Ops is first, with a working demonstration
            available today. The others are clearly marked by stage. Nothing here is presented as launched until it is.
          </p>
        }
      />

      <section className="border-t hairline" aria-label="Product lineup">
        {products.map((p, i) => {
          const flagship = i === 0;
          return (
            <article
              key={p.slug}
              id={p.slug}
              className={`relative isolate overflow-hidden border-b hairline ${flagship ? "bg-ink-2" : ""}`}
            >
              {flagship && <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[40rem] w-[40rem] bg-[radial-gradient(circle,rgba(57,123,255,0.2),transparent_65%)]" />}
              <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`label border px-3 py-1 ${STATUS_CLS[p.status]}`}>{p.status}</span>
                    <span className="label text-dim">Product 0{i + 1}</span>
                  </div>
                  <h2 className="mt-8">
                    <span className="label block text-dim">VYRON</span>
                    <span className={`display mt-2 block text-[clamp(2.8rem,6.4vw,6.4rem)] ${flagship ? "text-fg" : "text-transparent [-webkit-text-stroke:1px_rgba(201,206,216,0.55)]"}`}>
                      {p.name.replace("VYRON ", "")}
                    </span>
                  </h2>
                  <p className="display mt-8 text-[clamp(1.3rem,2.2vw,1.9rem)] text-silver">{p.positioning}</p>
                  <p className="mt-5 max-w-xl leading-relaxed text-muted">{p.summary}</p>
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-dim">{p.statusNote}</p>
                  <div className="mt-10 flex flex-col gap-3 xs:flex-row">
                    {p.href ? (
                      <>
                        <ButtonLink href={`${p.href}#demo`}>Open the interactive demo</ButtonLink>
                        <ButtonLink href={p.href} variant="ghost">
                          Product overview
                        </ButtonLink>
                      </>
                    ) : (
                      <ButtonLink href={`/contact?service=${encodeURIComponent(p.slug === "vyron-agents" ? "AI Agents" : "Document Intelligence")}`} variant="ghost">
                        Register interest
                      </ButtonLink>
                    )}
                  </div>
                </div>
                <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
                  <p className="label mb-4 text-dim">{p.href ? "Capabilities in the demo" : "Planned capabilities"}</p>
                  <ul className="border-t hairline">
                    {p.capabilities.map((c) => (
                      <li key={c.title} className="flex items-center gap-3 border-b hairline py-3.5 text-sm text-fg/90">
                        <Icon name={c.icon} className={`h-4 w-4 ${flagship ? "text-cyan" : "text-dim"}`} />
                        {c.title}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <Section aria-labelledby="principles-title">
        <SectionHeader
          label="Product principles"
          title={<span id="principles-title">How we decide what to build.</span>}
          intro={
            <p>
              We only productise a capability after it has proven useful in real workflows. Every product keeps the same guarantees:
              deterministic calculations, visible sources, human approval for consequential actions, and clear data handling. See the{" "}
              <Link href="/research" className="text-fg underline underline-offset-4">
                research notes
              </Link>{" "}
              for our thinking.
            </p>
          }
        />
      </Section>

      <CtaBand
        title={
          <>
            Want early access to <span className="silver">VYRON Ops?</span>
          </>
        }
        body="We are looking for a small number of businesses that process listings, invoices or similar documents by email to shape the first release."
        primary={{ label: "Request early access", href: "/contact?service=VYRON" }}
        secondary={{ label: "Try the demo", href: "/products/vyron-ops#demo" }}
      />
    </>
  );
}
