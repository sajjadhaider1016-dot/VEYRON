import { ButtonLink } from "@/components/ui/Button";

function Ring({ r, ticks, dur, reverse, opacity }: { r: number; ticks: number; dur: number; reverse?: boolean; opacity: number }) {
  return (
    <g
      className="motion-reduce:animate-none"
      style={{
        transformOrigin: "500px 500px",
        animation: `spin-slow ${dur}s linear infinite${reverse ? " reverse" : ""}`,
      }}
    >
      <circle cx="500" cy="500" r={r} fill="none" stroke="rgba(201,206,216,0.2)" />
      {Array.from({ length: ticks }, (_, i) => {
        const a = (i / ticks) * Math.PI * 2;
        const long = i % 6 === 0;
        const r1 = r - (long ? 10 : 5);
        return (
          <line
            key={i}
            x1={500 + Math.cos(a) * r1}
            y1={500 + Math.sin(a) * r1}
            x2={500 + Math.cos(a) * r}
            y2={500 + Math.sin(a) * r}
            stroke={long ? "#53D7F2" : "#C9CED8"}
            strokeOpacity={long ? opacity : opacity * 0.6}
          />
        );
      })}
    </g>
  );
}

/** Section 8: the closing call to action — a portal of machined rings around the VYRON mark. */
export function ClosingPortal() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden border-t hairline">
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 w-[max(140vw,70rem)] -translate-x-1/2 -translate-y-1/2 md:w-[max(90vw,70rem)]">
        <svg viewBox="0 0 1000 1000" className="h-auto w-full">
          <defs>
            <radialGradient id="portalGlow">
              <stop offset="0" stopColor="#397BFF" stopOpacity="0.45" />
              <stop offset="0.35" stopColor="#397BFF" stopOpacity="0.12" />
              <stop offset="1" stopColor="#050608" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="500" cy="500" r="500" fill="url(#portalGlow)" />
          <Ring r={180} ticks={72} dur={50} opacity={0.9} />
          <Ring r={260} ticks={120} dur={80} reverse opacity={0.6} />
          <Ring r={350} ticks={144} dur={120} opacity={0.4} />
          <Ring r={460} ticks={180} dur={180} reverse opacity={0.22} />
        </svg>
      </div>
      <div className="container-x flex min-h-[100svh] flex-col items-center justify-center py-32 text-center">
        <svg viewBox="0 0 32 32" className="h-14 w-14 drop-shadow-[0_0_30px_rgba(83,215,242,0.6)]" aria-hidden>
          <defs>
            <linearGradient id="ctaMark" x1="4" y1="6" x2="28" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#8C93A0" />
            </linearGradient>
          </defs>
          <path d="M4.5 6.5h5.8L16 19.4l5.7-12.9h5.8L18.6 26h-5.2z" fill="url(#ctaMark)" />
          <circle cx="16" cy="8.6" r="2.15" fill="#53D7F2" />
        </svg>
        <p className="label mt-10 text-dim">[ 09 ] — Start here</p>
        <h2 id="cta-title" className="display mt-8 max-w-[18ch] text-[clamp(2.6rem,6.6vw,6.4rem)] text-fg">
          Your next business advantage starts with <span className="silver">intelligent systems.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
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
