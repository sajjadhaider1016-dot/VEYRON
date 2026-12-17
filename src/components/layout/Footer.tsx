import Link from "next/link";
import { footerNav, site, socialLinks } from "@/content/site";
import { Logo } from "@/components/brand/Logo";

// Evaluated once per build/module load, not per render.
const YEAR = new Date().getFullYear();

/** Footer: a dark closing plate with a full-width wordmark set on the grid. */
export function Footer() {
  return (
    <footer className="theme-dark relative isolate overflow-hidden bg-ink text-fg">

      <div className="container-x pt-20 md:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo variant="mono" />
            <p className="display mt-10 max-w-md text-[clamp(1.8rem,3vw,2.6rem)] text-fg">
              Have a process worth engineering?
            </p>
            {site.email ? (
              <a href={`mailto:${site.email}`} className="link-draw mt-6 inline-block text-lg text-fg">
                {site.email}
              </a>
            ) : (
              <Link
                href="/contact"
                className="group mt-8 inline-flex h-12 items-center gap-3 rounded-[3px] bg-fg px-5 text-ink transition-colors hover:bg-blue hover:text-white"
              >
                Start a project inquiry
                <svg aria-hidden viewBox="0 0 16 16" className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-0.5">
                  <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </Link>
            )}
            <p className="mt-8 max-w-sm text-[0.92rem] leading-relaxed text-muted">{site.statement}</p>
            {socialLinks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-5" aria-label="Social profiles">
                {socialLinks.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-fg">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4 lg:col-span-7">
            {footerNav.map((group, gi) => (
              <div key={group.title}>
                <p className="label mb-6 flex items-center gap-2 text-dim">
                  <span className="text-blue">0{gi + 1}</span>
                  {group.title}
                </p>
                <ul className="space-y-3.5 text-[0.95rem]">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="link-draw text-silver transition-colors duration-300 hover:text-fg">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Full-width wordmark */}
      <div aria-hidden className="container-x pointer-events-none mt-24 select-none border-t border-line pt-6 md:mt-32">
        <span className="mega block text-[clamp(4.5rem,25.5vw,25rem)] leading-[0.78] tracking-[-0.06em] text-fg">VYRON</span>
      </div>

      <div className="container-x relative pb-8 pt-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-dim">© {YEAR} VYRON · A founder-led AI technology company</p>
          <ul className="flex gap-6 text-xs">
            {[
              { href: "/privacy", label: "Privacy" },
              { href: "/terms", label: "Terms" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-dim hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="/sitemap.xml" className="text-dim hover:text-fg">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
