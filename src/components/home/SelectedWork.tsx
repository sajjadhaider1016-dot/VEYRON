import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { getPublishedProjects } from "@/lib/content/queries";

export async function SelectedWork() {
  const projects = (await getPublishedProjects()).filter((p) => p.featured).slice(0, 3);
  if (projects.length === 0) return null;
  const [first, ...rest] = projects;
  return (
    <section aria-labelledby="work-title" className="section bg-ink-900">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow index="05">Selected work</Eyebrow>
            <h2 id="work-title" className="t-display-l mt-6 max-w-3xl">
              Products and research, <span className="serif-accent text-signal-300">built and shipped.</span>
            </h2>
          </div>
          <ArrowLink href="/work" className="text-fg">
            All work
          </ArrowLink>
        </div>
        <p className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-fg-muted">
          VYRON is new, so this is the founder&apos;s own work: internal products and research. Each project says exactly what it is. Client case
          studies will appear here only with the client&apos;s permission.
        </p>

        <div className="mt-16 grid gap-x-10 gap-y-16 lg:grid-cols-12">
          {first ? (
            <Reveal className="lg:col-span-12">
              <ProjectCard project={first} large sizes="(min-width: 1024px) 80vw, 100vw" />
            </Reveal>
          ) : null}
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1} className={i === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:mt-24"}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
