import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { footerNav, site, socialLinks } from "@/content/site";

// Evaluated once per build/module load, not per render.
const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative border-t hairline bg-ink">
      <div className="container-x py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="VYRON home" className="inline-block">
              <Logo />
            </Link>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-muted">{site.statement}</p>
            <div className="mt-8 space-y-2 text-sm">
              <p className="eyebrow">Contact</p>
              {site.email ? (
                <a href={`mailto:${site.email}`} className="text-fg hover:text-cyan">
                  {site.email}
                </a>
              ) : (
                <Link href="/contact" className="text-fg hover:text-cyan">
                  Send a project inquiry
                </Link>
              )}
            </div>
            {socialLinks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-4 text-sm" aria-label="Social profiles">
                {socialLinks.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-fg">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {footerNav.map((group) => (
              <div key={group.title}>
                <p className="eyebrow mb-5">{group.title}</p>
                <ul className="space-y-3 text-[0.95rem]">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-muted transition-colors hover:text-fg">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div
          aria-hidden
          className="pointer-events-none mt-20 select-none overflow-hidden text-center font-semibold leading-none tracking-[0.2em] text-transparent [-webkit-text-stroke:1px_rgba(154,167,189,0.24)] text-[clamp(4rem,19vw,17rem)]"
        >
          VYRON
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t hairline pt-8 text-sm text-dim md:flex-row md:items-center md:justify-between">
          <p>© {YEAR} VYRON. A founder-led AI technology company.</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-fg">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-fg">
                Terms
              </Link>
            </li>
            <li>
              <a href="/sitemap.xml" className="hover:text-fg">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
