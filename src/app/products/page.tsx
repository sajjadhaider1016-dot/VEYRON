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
        crumbs={[{ name: "Products", path: "/products" }]}
        label="VYRON Products"
        title={
          <>
            Our own products, built on <span className="serif-accent text-cyan">what we learn in the field.</span>
          </>
        }
        intro={
          <p>
            VYRON Products turns proven patterns from client work into software. VYRON Ops is first, with a working demonstration
            available today. The others are clearly marked by stage. Nothing here is presented as launched until it is.
          </p>
        }
      />

      <section className="border-t hairline py-20 md:py-28" aria-label="Product lineup">
        <div className="container-x space-y-6">
          {products.map((p, i) => {
            const flagship = i === 0;
            return (
              <article
                key={p.slug}
                id={p.slug}
                className={`relative grid gap-10 overflow-hidden rounded-2xl border p-8 md:p-12 lg:grid-cols-12 ${
                  flagship ? "border-blue/40 bg-gradient-to-br from-blue/[0.10] via-ink-2 to-ink" : "hairline bg-ink-2/50"
                }`}
              >
                {flagship && <div aria-hidden className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue/20 blur-[100px]" />}
                <div className="relative lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`rounded-full border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] ${STATUS_CLS[p.status]}`}>{p.status}</span>
                    <span className="font-mono text-xs text-dim">Product 0{i + 1}</span>
                  </div>
                  <h2 className="display mt-8 text-[clamp(2.2rem,4.4vw,3.6rem)] text-fg">{p.name}</h2>
                  <p className="mt-3 text-xl text-fg/90">{p.positioning}</p>
                  <p className="mt-5 max-w-xl leading-relaxed text-muted">{p.summary}</p>
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-dim">{p.statusNote}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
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
                <div className="relative lg:col-span-6">
                  <p className="eyebrow mb-5">{p.href ? "Capabilities in the demo" : "Planned capabilities"}</p>
                  <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border hairline bg-line sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2">
                    {p.capabilities.map((c) => (
                      <li key={c.title} className="flex items-center gap-3 bg-ink px-4 py-3.5 text-sm text-fg/90">
                        <Icon name={c.icon} className="h-4 w-4 text-cyan" />
                        {c.title}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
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
            Want early access to <span className="serif-accent text-cyan">VYRON Ops?</span>
          </>
        }
        body="We are looking for a small number of businesses that process listings, invoices or similar documents by email to shape the first release."
        primary={{ label: "Request early access", href: "/contact?service=VYRON" }}
        secondary={{ label: "Try the demo", href: "/products/vyron-ops#demo" }}
      />
    </>
  );
}
