import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { views } from "@/content/world";

/** Closing call to action: the whole city seen from above, the end of the journey. */
export function ClosingPortal() {
  return (
    <section aria-labelledby="cta-title" className="container-x pb-24 md:pb-32">
      <div className="relative isolate overflow-hidden rounded-[3px] border border-line">
        <Image src={views.city.src} alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(243,241,236,0.97)_0%,rgba(243,241,236,0.88)_42%,rgba(243,241,236,0.1)_80%)] max-md:bg-[linear-gradient(0deg,rgba(243,241,236,0.97)_35%,rgba(243,241,236,0.5)_100%)]" />
        <div className="grid min-h-[70svh] content-end gap-10 px-6 py-14 md:px-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label flex items-center gap-3 text-muted">
              <span aria-hidden className="h-1.5 w-1.5 bg-blue" />
              Start here
            </p>
            <h2 id="cta-title" className="display mt-8 max-w-[16ch] text-[clamp(2.6rem,6vw,6.2rem)] text-fg">
              Your next advantage starts with <span className="text-blue">intelligent systems.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              Tell us about the workflow, the documents or the decision you want to improve. You&apos;ll get an honest answer on
              whether AI is the right fit.
            </p>
            <div className="mt-12 flex flex-col gap-3 xs:flex-row">
              <ButtonLink href="/contact">Discuss Your Project</ButtonLink>
              <ButtonLink href="/products" variant="ghost">
                Explore Our Products
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
