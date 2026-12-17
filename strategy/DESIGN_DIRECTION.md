# Design Direction — "The VYRON Intelligence Engine"

## Signature
A machined computational object built from the VYRON mark: polished metal V with a live node, faceted glass shell, three gyroscopic rings with machined ticks, a geodesic metal lattice carrying signals, orbiting satellites, fine particles. Rendered with R3F, generated studio lighting, bloom on capable devices. It is the hero, the brand mark and the visual metaphor ("intelligence engineered into the way business works").

## Art direction
- Ground: deep black `#050608`, charcoal `#0A0C10`.
- Type: Archivo (variable width 112–125%) for display, Geist for body, Geist Mono for HUD labels (`[ 02 ] — The company`).
- Colour: silver/white type, silver gradient on headline accents; electric blue `#397BFF` as light, not fill; cyan `#53D7F2` for live/active states only.
- Geometry: square buttons and panels, hairline rules, corner ticks, blueprint grids. Rounded corners only on status dots.
- Composition: large type, asymmetric 12-column layouts, full-bleed bands alternating black/charcoal, generous space.

## Motion
Mask-reveal headlines, scroll-lit statements, perspective product screens that straighten on scroll, self-drawing timelines, signal lines along pipelines, Lenis smooth scroll. Disabled or reduced under `prefers-reduced-motion`.

## 3D quality tiers
| Tier | Who | Rendering |
|---|---|---|
| High | Desktop, ≥ 6 cores | Glass transmission, bloom + vignette, 700 particles, DPR ≤ 1.75 |
| Compact | Mobile / ≤ 4 cores | Transparent glass, no post-processing, 260 particles, DPR ≤ 1.5 |
| Still | Reduced motion | Single rendered frame |
| Fallback | No WebGL / error | SVG core |
Lazy-loaded after hydration; headline and navigation never wait for WebGL; rendering pauses off-screen and in hidden tabs.

## Avoid
Purple gradients, rounded card grids, generic AI illustrations, random floating icons, decoration without purpose.
