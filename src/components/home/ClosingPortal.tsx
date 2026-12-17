import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";

/** Section 11: the closing call to action, with the Intelligence Core seen from below. */
export function ClosingPortal() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden border-t border-line">
      <div aria-hidden className="absolute inset-y-0 right-[-4%] -z-20 w-[min(52rem,80vw)] max-lg:opacity-40">
        <Image src="/core/core-b.jpg" alt="" fill sizes="(min-width:1024px) 52rem, 80vw" className="object-contain object-center" />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,11,18,1)_0%,rgba(8,11,18,0.9)_40%,rgba(8,11,18,0)_70%)] max-lg:bg-[linear-gradient(180deg,rgba(8,11,18,0.6),rgba(8,11,18,0.95))]"
      />
      <div className="container-x flex min-h-[84svh] items-center py-32">
        <div className="max-w-2xl">
          <p className="label flex items-center gap-3 text-blue-soft">
            <span aria-hidden className="h-px w-8 bg-blue-soft" />
            11 · Start here
          </p>
          <h2 id="cta-title" className="display mt-8 text-[clamp(2.8rem,6.6vw,6.6rem)] text-fg">
            Let&rsquo;s engineer what&rsquo;s next.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            Have a business challenge worth solving? Let&rsquo;s explore what intelligent technology can do.
          </p>
          <div className="mt-12 flex flex-col gap-3 xs:flex-row">
            <Magnetic>
              <ButtonLink href="/contact">Start a Project</ButtonLink>
            </Magnetic>
            <ButtonLink href="/contact?call=1" variant="ghost">
              Book a Discovery Call
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
