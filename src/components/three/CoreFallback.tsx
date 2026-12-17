/**
 * Static SVG rendition of the intelligence core. Used while the 3D scene
 * loads, when WebGL is unavailable, and as the no-JS rendering.
 * Positions come from a seeded generator so server and client markup match.
 */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seeded(11);
const NODES = Array.from({ length: 70 }, (_, i) => {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const y = 1 - (i / 69) * 2;
  const r = Math.sqrt(1 - y * y);
  const th = golden * i;
  const rr = 150 + (rand() - 0.5) * 26;
  // Simple orthographic projection with a slight tilt.
  const x3 = Math.cos(th) * r * rr;
  const z3 = Math.sin(th) * r * rr;
  const y3 = y * rr;
  return { x: 250 + x3, y: 250 + y3 * 0.96 + z3 * 0.12, z: z3, s: 1 + rand() * 1.6 };
});
const EDGES: [number, number][] = [];
NODES.forEach((a, i) => {
  const near = NODES.map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 }))
    .filter((o) => o.j !== i)
    .sort((p, q) => p.d - q.d)
    .slice(0, 2);
  near.forEach((o) => {
    if (o.d < 3600 && !EDGES.some(([p, q]) => (p === o.j && q === i) || (p === i && q === o.j))) EDGES.push([i, o.j]);
  });
});

export function CoreFallback({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 500" className={className} aria-hidden>
      <defs>
        <radialGradient id="cf-core" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#53D7F2" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#397BFF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#397BFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cf-line" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#53D7F2" />
          <stop offset="1" stopColor="#397BFF" />
        </linearGradient>
      </defs>
      <ellipse cx="250" cy="250" rx="215" ry="70" fill="none" stroke="#397BFF" strokeOpacity="0.18" transform="rotate(-14 250 250)" />
      <ellipse cx="250" cy="250" rx="235" ry="92" fill="none" stroke="#53D7F2" strokeOpacity="0.12" transform="rotate(20 250 250)" />
      <g stroke="url(#cf-line)" strokeOpacity="0.28" strokeWidth="0.8">
        {EDGES.map(([a, b], i) => (
          <line key={i} x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y} />
        ))}
      </g>
      <g>
        {NODES.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.s} fill={n.z > 0 ? "#9EC0FF" : "#397BFF"} fillOpacity={n.z > 0 ? 0.95 : 0.5} />
        ))}
      </g>
      <circle cx="250" cy="250" r="70" fill="url(#cf-core)" />
      <circle cx="250" cy="250" r="28" fill="none" stroke="#53D7F2" strokeOpacity="0.6" />
    </svg>
  );
}
