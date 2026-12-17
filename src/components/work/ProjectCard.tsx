import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectTypeLabel, type Project } from "@/content/types";
import { ProjectPlate } from "./ProjectPlate";
import { cn } from "@/lib/utils";

/** Visual for a project: its first real screenshot, or the abstract plate. */
export function ProjectMedia({ project, priority = false, sizes }: { project: Project; priority?: boolean; sizes: string }) {
  const shot = project.gallery[0];
  if (shot) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-800">
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  return <ProjectPlate slug={project.slug} title={project.title} kind={projectTypeLabel[project.projectType]} />;
}

export function ProjectCard({ project, className, sizes = "(min-width: 1024px) 50vw, 100vw", large = false }: { project: Project; className?: string; sizes?: string; large?: boolean }) {
  return (
    <article className={cn("group", className)}>
      <Link href={`/work/${project.slug}`} className="block">
        <ProjectMedia project={project} sizes={sizes} />
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="t-label text-fg-subtle">
              {projectTypeLabel[project.projectType]} · {project.category}
            </p>
            <h3 className={cn("mt-2 font-medium tracking-[-0.03em] transition-colors group-hover:text-signal-300", large ? "text-[2rem]" : "text-[1.5rem]")}>
              {project.title}
            </h3>
            <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-fg-muted">{project.summary}</p>
          </div>
          <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 transition-all group-hover:border-fg group-hover:bg-fg group-hover:text-ink-900">
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
