import type { Metadata } from "next";
import Link from "next/link";
import { VyronLogo, VyronMark } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

const links = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <main id="main" className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-ink-900">
      <VyronMark variant="mono" className="pointer-events-none absolute -right-[10%] top-1/2 -z-10 size-[min(80vw,48rem)] -translate-y-1/2 text-white/[0.04]" />
      <div className="container-x pt-8">
        <Link href="/" aria-label="VYRON home" className="inline-block">
          <VyronLogo />
        </Link>
      </div>
      <div className="container-x flex flex-1 flex-col justify-center py-20">
        <p className="t-label text-signal-300">Error 404</p>
        <h1 className="t-display-xl mt-6 max-w-4xl">
          This page <span className="serif-accent text-signal-300">isn&apos;t here.</span>
        </h1>
        <p className="t-lead mt-7 max-w-xl text-fg-muted">The link may be out of date, or the page may have moved. These are good places to continue:</p>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-fg underline decoration-white/30 underline-offset-4 hover:decoration-signal-400">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <ButtonLink href="/">Back to the homepage</ButtonLink>
        </div>
      </div>
    </main>
  );
}
