import { ButtonLink } from "@/components/ui/Button";
import { BackgroundVideo } from "@/components/media/BackgroundVideo";
import { videos } from "@/content/media";

/** Section 10: the closing call to action over an aerial night film of a working city. */
export function ClosingPortal() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-20">
        <BackgroundVideo video={videos.cityNight} />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_50%_55%,rgba(3,5,10,0.55),rgba(3,5,10,0.92))]" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-ink to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-ink to-transparent" />
      <div className="container-x flex min-h-[92svh] flex-col items-center justify-center py-32 text-center">
        <p className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[0.8rem] text-silver backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_#6fb8ff]" aria-hidden />
          Start here
        </p>
        <h2 id="cta-title" className="mt-10 max-w-[17ch] font-display text-[clamp(2.6rem,6.4vw,6.6rem)] font-light leading-[0.98] tracking-[-0.05em] text-fg">
          Your next advantage starts with <span className="font-serif italic font-normal text-blue-soft">intelligent systems.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-silver">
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
    </section>
  );
}
