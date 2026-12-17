"use client";

import { useState } from "react";
import { projectTypeLabel, type Project, type ProjectType } from "@/content/types";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";

/** Project grid with a type filter. Filtering is client-side; every project is in the HTML. */
export function WorkGrid({ projects }: { projects: Project[] }) {
  const types = Array.from(new Set(projects.map((p) => p.projectType))) as ProjectType[];
  const [filter, setFilter] = useState<ProjectType | "all">("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.projectType === filter);

  return (
    <div>
      <div role="group" aria-label="Filter by project type" className="flex flex-wrap gap-2">
        {(["all", ...types] as const).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
            className={cn(
              "rounded-full border px-4 py-2 text-[0.875rem] transition-colors",
              filter === t ? "border-fg bg-fg text-ink-900" : "border-white/15 text-fg-muted hover:border-white/40 hover:text-fg",
            )}
          >
            {t === "all" ? `All (${projects.length})` : `${projectTypeLabel[t]} (${projects.filter((p) => p.projectType === t).length})`}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <div className="mt-14 grid gap-x-10 gap-y-20 md:grid-cols-2">
        {shown.map((p, i) => (
          <ProjectCard key={p.slug} project={p} className={cn(i % 2 === 1 && "md:mt-24")} />
        ))}
      </div>
    </div>
  );
}
