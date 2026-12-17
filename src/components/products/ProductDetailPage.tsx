import { PageHero } from "@/components/ui/PageHero";
import { productPhoto } from "@/content/media";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Workflow } from "@/components/ui/Workflow";
import { Faq } from "@/components/ui/Faq";
import { CtaBand } from "@/components/ui/CtaBand";
import type { Product } from "@/content/products";
import type { ProductDetail } from "@/content/product-details";

/** Shared layout for founder-built products that are in development (no public instance). */
export function ProductDetailPage({ product, detail }: { product: Product; detail: ProductDetail }) {
  const contact = `/contact?service=${encodeURIComponent(product.name)}`;
  return (
    <>
      <PageHero
        variant="launch"
        image={productPhoto[product.slug]}
        index={`P/${product.slug.toUpperCase().slice(0, 3)}`}
        crumbs={[
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ]}
        label={`Products · ${product.name}`}
        title={product.name}
        intro={
          <>
            <p className="display text-[clamp(1.4rem,2.6vw,2.2rem)] text-silver">{detail.headline}</p>
            <p className="mt-6">{product.summary}</p>
          </>
        }
        visual={<Workflow steps={detail.pipeline} label={`${product.name} · how it works`} />}
      >
        <ButtonLink href={contact}>Request access</ButtonLink>
        <ButtonLink href="/solutions/document-intelligence" variant="ghost">
          Need a custom build?
        </ButtonLink>
      </PageHero>

      <section aria-label="Product status" className="border-y hairline bg-ink-2">
        <div className="container-x grid gap-8 py-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-3">
            <span className="label inline-block border border-blue/50 px-3 py-1 text-blue-soft">{product.status}</span>
          </div>
          <p className="leading-relaxed text-fg/90 md:col-span-6">{product.statusNote}</p>
          <p className="label text-dim md:col-span-3 md:text-right">{product.origin}</p>
        </div>
      </section>

      <Section aria-labelledby="features-title">
        <SectionHeader
          label="Built capabilities"
          title={<span id="features-title">What is built today.</span>}
          intro={<p>Listed from the product&rsquo;s own documentation and tests. Features that need external services are noted below.</p>}
        />
        <div className="mt-16 grid border-l border-t hairline md:grid-cols-2">
          {detail.groups.map((g, gi) => (
            <div key={g.title} className="border-b border-r hairline p-7 md:p-10">
              <p className="font-mono text-xs text-cyan">{String(gi + 1).padStart(2, "0")}</p>
              <h3 className="display mt-5 text-2xl text-fg">{g.title}</h3>
              <ul className="mt-6 space-y-3">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[0.95rem] leading-relaxed text-fg/85">
                    <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-cyan" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="fit-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-dim">Who it is for</p>
            <h2 id="fit-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              Built for document-heavy work.
            </h2>
            <ul className="mt-8 border-t hairline">
              {detail.forWho.map((w) => (
                <li key={w} className="border-b hairline py-4 text-fg/90">
                  {w}
                </li>
              ))}
            </ul>
            <p className="label mt-10 text-dim">Technology</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {detail.stack.map((t) => (
                <li key={t} className="border hairline px-3 py-1.5 font-mono text-xs text-silver">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="ticks border border-blue/30 bg-blue/[0.04] p-7 md:p-10">
              <p className="label text-blue-soft">Honest status</p>
              <p className="display mt-3 text-2xl text-fg">What this page does not claim.</p>
              <ul className="mt-6 space-y-3">
                {detail.notYet.map((n) => (
                  <li key={n} className="flex gap-3 text-[0.95rem] leading-relaxed text-fg/85">
                    <Icon name="eye" className="mt-1 h-4 w-4 shrink-0 text-blue-soft" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="faq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-dim">FAQ</p>
            <h2 id="faq-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              Questions about {product.name}.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={detail.faq} />
          </div>
        </div>
      </Section>

      <CtaBand
        title={
          <>
            Interested in <span className="silver">{product.name}?</span>
          </>
        }
        body="Request access to hear when a hosted version is available, or tell us about your documents and we will discuss a pilot or a custom deployment."
        primary={{ label: "Request access", href: contact }}
        secondary={{ label: "All products", href: "/products" }}
      />
    </>
  );
}
