import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { CoreFallback } from "@/components/three/CoreFallback";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85svh] items-center overflow-hidden pt-24">
      <CoreFallback className="pointer-events-none absolute right-[-10%] top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 opacity-30" />
      <div className="container-x relative">
        <p className="eyebrow text-cyan">Error 404</p>
        <h1 className="display mt-6 max-w-3xl text-[clamp(2.6rem,7vw,6rem)] text-fg">
          This page is <span className="serif-accent text-cyan">not in the network.</span>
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
