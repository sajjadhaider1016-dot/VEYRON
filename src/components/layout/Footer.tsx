import Link from "next/link";
import { Mark } from "@/components/brand/Logo";
import { footerNav, site, socialLinks } from "@/content/site";

// Evaluated once per build/module load, not per render.
const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t hairline bg-ink">
      <div className="container-x pt-16 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-dim">Contact</p>
            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className="mt-4 inline-block font-display text-2xl font-semibold tracking-tight text-fg [font-stretch:110%] hover:text-cyan md:text-3xl"
              >
                {site.email}
              </a>
            ) : (
              <Link
                href="/contact"
                className="group mt-4 inline-flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-fg [font-stretch:110%] md:text-3xl"
              >
                Start a project inquiry
                <span aria-hidden className="text-cyan transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            )}
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-muted">{site.statement}</p>
            {socialLinks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-5" aria-label="Social profiles">
                {socialLinks.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="label text-muted hover:text-fg">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-7">
            {footerNav.map((group) => (
              <div key={group.title}>
                <p className="label mb-5 text-dim">{group.title}</p>
                <ul className="space-y-3 text-[0.92rem]">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-muted transition-colors duration-300 hover:text-fg">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t hairline pt-6 md:flex-row md:items-center md:justify-between">
          <p className="label text-dim">© {YEAR} VYRON · A founder-led AI technology company</p>
          <ul className="flex gap-6">
            {[
              { href: "/privacy", label: "Privacy" },
              { href: "/terms", label: "Terms" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="label text-dim hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="/sitemap.xml" className="label text-dim hover:text-fg">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the page edge */}
      <div aria-hidden className="pointer-events-none relative mt-10 select-none">
        <div className="container-x flex items-end gap-[2vw]">
          <Mark className="mb-[1.2vw] h-[11vw] w-[11vw] shrink-0 opacity-90" />
          <span className="mega silver block translate-y-[18%] text-[clamp(5rem,23vw,24rem)]">VYRON</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      </div>
    </footer>
  );
}
