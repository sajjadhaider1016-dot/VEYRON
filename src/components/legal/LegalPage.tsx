import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

/**
 * Shared layout for legal pages. The draft notice stays until the founder has had
 * the text reviewed by a qualified lawyer and filled in the bracketed details.
 */
export function LegalPage({ title, href, updated, children }: { title: string; href: string; updated: string; children: ReactNode }) {
  return (
    <div className="on-light pb-[clamp(5rem,10vw,8rem)] pt-[calc(var(--header-h)+clamp(3rem,6vw,5rem))]">
      <div className="container-x">
        <Breadcrumbs items={[{ label: title, href }]} />
        <h1 className="t-display-l mt-12">{title}</h1>
        <p className="t-label mt-5 text-graphite-muted">Last updated {updated}</p>
        <div role="note" className="mt-10 max-w-3xl rounded-lg border border-warn/50 bg-warn/10 px-5 py-4 text-[0.92rem] leading-relaxed text-graphite">
          <strong className="font-medium">Draft for legal review.</strong> This page is a plain-language starting point written for VYRON. It has not
          yet been reviewed by a lawyer, and details shown in [square brackets] must be completed before launch.
        </div>
        <div className="prose-vyron mt-12 max-w-3xl">{children}</div>
      </div>
    </div>
  );
}
