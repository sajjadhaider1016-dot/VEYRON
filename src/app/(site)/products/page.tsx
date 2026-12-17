import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProductRow } from "@/components/products/ProductRow";
import { FinalCta } from "@/components/home/FinalCta";
import { getPublishedProducts } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "Products",
  description: "Software VYRON is building for itself and its clients. Every product shows its real status: Available, Beta or In development.",
  alternates: { canonical: "/products" },
};

const statusGuide = [
  { label: "In development", text: "Being built. Not available to buy. You can register interest or ask for an early conversation." },
  { label: "Beta", text: "Usable by a small group under agreement, with known limits. Feedback shapes what ships." },
  { label: "Available", text: "Supported and ready for production use, with documented pricing and terms." },
];

export default async function ProductsPage() {
  const products = await getPublishedProducts();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Products", href: "/products" }]}
        eyebrow="Products"
        size="xl"
        lines={[{ text: "Our own software," }, { text: "with its real status.", accent: true }]}
        lead="Alongside client projects, VYRON develops its own products. We show where each one actually is, so you never mistake a prototype for something you can buy today."
        aside={
          <dl className="grid gap-6 border-l border-white/10 pl-6">
            {statusGuide.map((s) => (
              <div key={s.label}>
                <dt className="t-label text-signal-300">{s.label}</dt>
                <dd className="mt-1.5 text-[0.92rem] leading-relaxed text-fg-muted">{s.text}</dd>
              </div>
            ))}
          </dl>
        }
      />
      <section aria-label="Product list" className="on-light section">
        <div className="container-x">
          {products.length ? (
            products.map((p, i) => <ProductRow key={p.slug} product={p} index={i} />)
          ) : (
            <p className="border-t border-graphite/15 py-16 text-graphite-muted">No products are published yet. Check back soon.</p>
          )}
        </div>
      </section>
      <FinalCta title="Need something that doesn't exist yet?" accent="We build that too." />
    </>
  );
}
