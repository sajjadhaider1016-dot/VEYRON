import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import Image from "next/image";
import { views } from "@/content/world";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[85svh] items-center overflow-hidden pt-24">
      <Image src={views.city.src} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
      <div className="container-x relative">
        <p className="label text-blue">Error 404</p>
        <h1 className="display mt-6 max-w-3xl text-[clamp(2.6rem,7vw,6rem)] text-fg">
          This page is not in the city.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-muted">The link may be outdated or the address mistyped. These are good places to continue:</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/solutions" variant="ghost">
            Solutions
          </ButtonLink>
          <ButtonLink href="/products/vyron-ops" variant="ghost">
            VYRON Ops demo
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
