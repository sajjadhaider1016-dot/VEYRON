import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";

export function LegalPage({ title, path, updated, intro, children }: { title: string; path: string; updated: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHero index="L/01" crumbs={[{ name: title, path }]} label="Legal" title={title} intro={<p>{intro}</p>} />
      <section className="border-t hairline py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <p className="label text-dim lg:col-span-3">Last updated {updated}</p>
          <div className="prose-vyron max-w-[46rem] lg:col-span-8 lg:col-start-5">{children}</div>
        </div>
      </section>
    </>
  );
}
