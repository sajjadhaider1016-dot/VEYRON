import Link from "next/link";
import { footerNav, site, socialLinks } from "@/content/site";
import { Logo } from "@/components/brand/Logo";

// Evaluated once per build/module load, not per render.
const YEAR = new Date().getFullYear();

/** Footer: an illuminated horizon with an outlined wordmark rising behind it. */
export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink">
      {/* Horizon light */}
      <div aria-hidden className="beam absolute inset-x-0 top-0 opacity-70" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(47,107,255,0.16),transparent_70%)]" />

      <div className="container-x pt-20 md:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="display mt-10 max-w-md text-[clamp(1.8rem,3vw,2.6rem)] text-fg">
              Have a process worth <span className="serif-accent text-ice">engineering?</span>
            </p>
            {site.email ? (
              <a href={`mailto:${site.email}`} className="mt-6 inline-block text-lg text-cyan underline-offset-4 hover:underline">
                {site.email}
              </a>
            ) : (
              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white/[0.04] py-2 pl-5 pr-2 text-fg shadow-[inset_0_0_0_1px_rgba(178,196,232,0.25)] transition-colors hover:bg-white/[0.08]"
              >
                Start a project inquiry
                <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-volt text-white">
                  <svg viewBox="0 0 16 16" className="h-3 w-3 -rotate-45 transition-transform duration-500 group-hover:rotate-0">
                    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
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
                  <span className="text-cyan">0{gi + 1}</span>
                  {group.title}
                </p>
                <ul className="space-y-3.5 text-[0.95rem]">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-silver/80 transition-colors duration-300 hover:text-fg">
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

      {/* Outlined wordmark rising from the horizon */}
      <div aria-hidden className="pointer-events-none relative mt-20 select-none md:mt-28">
        <span className="mega block text-center text-[clamp(5rem,23vw,26rem)] leading-[0.78] text-transparent [-webkit-text-stroke:1px_rgba(178,196,232,0.28)]">
          VYRON
        </span>
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
        <div className="beam absolute inset-x-[10%] bottom-[34%] opacity-80" />
      </div>

      <div className="container-x relative -mt-6 pb-8">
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
