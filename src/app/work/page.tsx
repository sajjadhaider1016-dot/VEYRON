import type { Metadata } from "next";
import { photos } from "@/content/media";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { work, type WorkKind } from "@/content/portfolio";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Selected work by VYRON: proprietary products, in-development platforms, research and experimental projects. Each item is labelled by what it is. No client work is claimed.",
  path: "/work",
});

const KIND_CLS: Record<WorkKind, string> = {
  "Proprietary product": "border-cyan/50 text-cyan",
  "In-development platform": "border-blue/50 text-blue-soft",
  "Research project": "border-silver/40 text-silver",
  "Experimental project": "border-line-strong text-muted",
  "Client work": "border-ok/50 text-ok",
};

export default function WorkPage() {
  const kinds = Array.from(new Set(work.map((w) => w.kind)));
  return (
    <>
      <PageHero
        image={photos.codeCloseup}
        index="W/00"
        crumbs={[{ name: "Work", path: "/work" }]}
        label="Selected work"
        title={
          <>
            Built, tested and <span className="silver">labelled honestly.</span>
          </>
        }
        intro={
          <p>
            Products, platforms and research built by the VYRON founder. Every item says what it is and what stage it is at. There are
            no client case studies here yet: they will be published only with the client&rsquo;s permission.
          </p>
        }
        visual={
          <figure className="ticks border hairline bg-ink-2/70 p-6 md:p-8" aria-label="Work by type">
            <figcaption className="label mb-6 text-dim">Index · by type</figcaption>
            <ul className="space-y-3">
              {kinds.map((k) => (
                <li key={k} className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-t hairline pt-3">
                  <span className="text-fg">{k}</span>
                  <span className="font-mono text-sm text-dim">{String(work.filter((w) => w.kind === k).length).padStart(2, "0")}</span>
                </li>
              ))}
              <li className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-t hairline pt-3">
                <span className="text-muted">Client work</span>
                <span className="font-mono text-sm text-dim">00</span>
              </li>
            </ul>
          </figure>
        }
      />

      <section aria-label="Projects" className="border-t hairline">
        <div className="container-x">
          {work.map((w, i) => (
            <article key={w.slug} id={w.slug} className="grid scroll-mt-28 gap-8 border-b hairline py-14 md:py-20 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`label border px-2.5 py-1 ${KIND_CLS[w.kind]}`}>{w.kind}</span>
                  <span className="label text-dim">{w.status}</span>
                </div>
                <h2 className="display mt-6 text-[clamp(2.2rem,4.4vw,4rem)] text-fg">{w.name}</h2>
                <p className="mt-4 max-w-md leading-relaxed text-muted">{w.summary}</p>
                {w.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-5">
                    {w.links.map((l) =>
                      l.href.startsWith("/") ? (
                        <Link key={l.href} href={l.href} className="label inline-flex items-center gap-2 text-fg hover:text-cyan">
                          {l.label} <span aria-hidden>→</span>
                        </Link>
                      ) : (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="label inline-flex items-center gap-2 text-fg hover:text-cyan">
                          {l.label} <span aria-hidden>↗</span>
                        </a>
                      ),
                    )}
                  </div>
                )}
              </div>
              <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
                <div>
                  <p className="label text-dim">Problem</p>
                  <p className="mt-3 leading-relaxed text-fg/90">{w.problem}</p>
                  <p className="label mt-8 text-dim">Stack</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {w.stack.map((t) => (
                      <li key={t} className="border hairline px-2.5 py-1 font-mono text-xs text-silver">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="label text-dim">What was built</p>
                  <ul className="mt-3 border-t hairline">
                    {w.built.map((b) => (
                      <li key={b} className="border-b hairline py-3 text-sm leading-relaxed text-fg/85">
                        {b}
                      </li>
                    ))}
                  </ul>
                  {w.note && <p className="mt-4 text-xs leading-relaxed text-dim">{w.note}</p>}
                </div>
                {w.image && (
                  <figure className="sm:col-span-2">
                    <div className="overflow-hidden rounded-2xl border border-line">
                      <Image src={w.image.src} alt={w.image.alt} width={w.image.width} height={w.image.height} sizes="(min-width: 1024px) 55vw, 100vw" className="h-auto w-full" />
                    </div>
                    <figcaption className="mt-3 text-xs text-dim">Screenshot from the project&apos;s own repository.</figcaption>
                  </figure>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title={
          <>
            Your project could be <span className="silver">the first case study.</span>
          </>
        }
        body="We are taking on a small number of first client projects. You get senior attention on every detail, and a case study is only published if you agree."
        primary={{ label: "Start a project", href: "/contact" }}
        secondary={{ label: "See pricing", href: "/pricing" }}
      />
    </>
  );
}
