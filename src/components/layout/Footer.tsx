import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import { VyronLogo } from "@/components/brand/Logo";
import { company, footerNav } from "@/content/site";
import { getPublicSettings } from "@/lib/content/queries";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export async function Footer() {
  const settings = await getPublicSettings();
  return (
    <footer className="relative border-t border-white/8 bg-ink-950 text-fg">
      <div className="container-x grid gap-14 py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="VYRON home" className="inline-block">
            <VyronLogo />
          </Link>
          <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-fg-muted">{company.footerBlurb}</p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[0.9375rem] font-medium hover:border-signal-400"
          >
            Start a conversation
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          {settings.contactEmail ? (
            <p className="mt-4 text-[0.9375rem] text-fg-muted">
              <a href={`mailto:${settings.contactEmail}`} className="hover:text-fg">
                {settings.contactEmail}
              </a>
            </p>
          ) : null}
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-6">
          {footerNav.map((group) => (
            <div key={group.title}>
              <p className="t-label text-fg-subtle">{group.title}</p>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[0.9375rem] text-fg-muted transition-colors hover:text-fg">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {settings.socialLinks.length > 0 ? (
          <div className="lg:col-span-2">
            <p className="t-label text-fg-subtle">Follow</p>
            <ul className="mt-4 space-y-2.5">
              {settings.socialLinks.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer me" className="text-[0.9375rem] text-fg-muted hover:text-fg">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="border-t border-white/8">
        <div className="container-x flex flex-col gap-3 py-6 text-[0.8125rem] text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> VYRON. {company.positioning}.
          </p>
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
          </ul>
        </div>
      </div>
    </footer>
  );
}
