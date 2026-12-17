import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { FinalCta } from "@/components/home/FinalCta";
import { ProjectMedia } from "@/components/work/ProjectCard";
import { projectTypeLabel } from "@/content/types";
import { getProject, getPublishedProjects } from "@/lib/content/queries";

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.length ? projects.map((p) => ({ slug: p.slug })) : [{ slug: "placeholder" }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return { title: "Project not found", robots: { index: false } };
  const image = p.gallery[0];
  return {
    title: `${p.title}: ${p.category}`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} | VYRON`, description: p.summary, url: `/work/${p.slug}`, ...(image ? { images: [{ url: image.src, alt: image.alt }] } : {}) },
  };
}

/**
 * Detail pages are fully static. Unknown slugs wait for the complete render instead of
 * a streamed fallback shell, so they return a real 404 status rather than a soft 404.
 */
export const ensureStatic = "navigation";

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  const all = await getPublishedProjects();
  const idx = all.findIndex((p) => p.slug === project.slug);
  const next = all[(idx + 1) % all.length];

  const facts = [
    { k: "Type", v: projectTypeLabel[project.projectType] },
    { k: "Category", v: project.category },
    { k: "Year", v: project.year || "—" },
  ];

  return (
    <>
      <section className="relative bg-ink-900 pb-16 pt-[calc(var(--header-h)+clamp(3rem,6vw,5rem))]">
        <div className="container-x">
          <Breadcrumbs
            items={[
              { label: "Work", href: "/work" },
              { label: project.title, href: `/work/${project.slug}` },
            ]}
          />
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>{projectTypeLabel[project.projectType]}</Eyebrow>
              <SplitHeading animateOnMount className="t-display-xl mt-6" lines={[{ text: project.title }]} />
              <Reveal delay={0.3}>
                <p className="t-lead mt-7 max-w-2xl text-fg-muted">{project.summary}</p>
              </Reveal>
            </div>
            <Reveal delay={0.4} className="lg:col-span-4 lg:pt-4">
              <dl className="divide-y divide-white/10 border-y border-white/10">
                {facts.map((f) => (
                  <div key={f.k} className="flex justify-between gap-6 py-3.5 text-[0.95rem]">
                    <dt className="text-fg-subtle">{f.k}</dt>
                    <dd className="text-right text-fg">{f.v}</dd>
                  </div>
                ))}
                <div className="py-3.5">
                  <dt className="text-[0.95rem] text-fg-subtle">Technology</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span key={t} className="rounded-md border border-white/10 px-2 py-1 font-mono text-[0.72rem] text-fg-muted">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              {project.externalUrl ? (
                <ButtonLink href={project.externalUrl} variant="secondary" className="mt-6">
                  View live project
                </ButtonLink>
              ) : null}
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Project visual" className="bg-ink-900 pb-[clamp(4rem,8vw,7rem)]">
        <Reveal className="container-x">
          <ProjectMedia project={project} priority sizes="(min-width: 1344px) 1248px, 100vw" />
          {project.gallery[0]?.caption ? <p className="mt-3 text-[0.85rem] text-fg-subtle">{project.gallery[0].caption}</p> : null}
        </Reveal>
      </section>

      {project.note ? (
        <div className="bg-ink-900">
          <div className="container-x">
            <p className="flex max-w-3xl gap-3 rounded-xl border border-warn/25 bg-warn/[0.05] p-5 text-[0.92rem] leading-relaxed text-fg-muted">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warn" />
              {project.note}
            </p>
          </div>
        </div>
      ) : null}

      <section aria-label="Case study" className="on-light section mt-[clamp(4rem,8vw,7rem)]">
        <div className="container-x grid gap-14 lg:grid-cols-3 lg:gap-10">
          {[
            { n: "01", t: "Challenge", b: project.challenge },
            { n: "02", t: "Approach", b: project.approach },
            { n: "03", t: "Solution", b: project.solution },
          ]
            .filter((x) => x.b)
            .map((x, i) => (
              <Reveal key={x.t} delay={i * 0.08}>
                <p className="t-label text-signal-600">{x.n}</p>
                <h2 className="t-h3 mt-4">{x.t}</h2>
                <p className="mt-4 text-[1.02rem] leading-relaxed text-graphite-muted">{x.b}</p>
              </Reveal>
            ))}
        </div>
        {project.features.length ? (
          <div className="container-x mt-20">
            <h2 className="t-display-m">
              Verified <span className="serif-accent">features.</span>
            </h2>
            <ul className="mt-10 grid gap-x-12 border-t border-graphite/15 md:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 border-b border-graphite/15 py-5 text-[1rem]">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal-600" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {project.gallery.length > 1 ? (
        <section aria-label="Gallery" className="section bg-ink-900">
          <div className={`container-x grid gap-10 ${project.gallery.length > 2 ? "md:grid-cols-2" : ""}`}>
            {project.gallery.slice(1).map((g) => (
              <figure key={g.src}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-800">
                  <Image src={g.src} alt={g.alt} fill sizes={project.gallery.length > 2 ? "(min-width: 768px) 50vw, 100vw" : "100vw"} className="object-cover object-top" />
                </div>
                {g.caption ? <figcaption className="mt-3 text-[0.85rem] text-fg-subtle">{g.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {next && next.slug !== project.slug ? (
        <section aria-label="Next project" className="border-t border-white/8 bg-ink-950">
          <Link href={`/work/${next.slug}`} className="group container-x flex flex-col gap-3 py-16 sm:flex-row sm:items-end sm:justify-between">
            <span>
              <span className="t-label block text-fg-subtle">Next project</span>
              <span className="mt-3 block text-[clamp(2rem,5vw,4rem)] font-medium leading-none tracking-[-0.04em] group-hover:text-signal-300">{next.title}</span>
            </span>
            <span className="text-fg-muted">{next.category} →</span>
          </Link>
        </section>
      ) : null}

      <FinalCta />
    </>
  );
}
