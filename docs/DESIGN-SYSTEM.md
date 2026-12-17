# Design system

Direction: **editorial technology × architectural 3D × precise engineering.** Dark "ink" sections carry product and system content; light "paper" sections carry reading and thinking. Sections alternate tone rather than stacking identical cards.

## Type

| Role | Font | Use |
| --- | --- | --- |
| Display / UI | Geist (variable) | Headlines with tight tracking (-0.04em at display sizes), body, UI |
| Accent | Instrument Serif, italic | One or two words per headline (`.serif-accent`), never full sentences |
| Labels / data | Geist Mono | `.t-label`: small, sentence case, never all caps |

Scale (fluid `clamp`): `.t-display-xl`, `.t-display-l`, `.t-display-m`, `.t-h3`, `.t-lead`, `.t-label`.

## Colour tokens (`src/app/globals.css`)

- Ink: `ink-950 … ink-600` (backgrounds, near-black blue)
- Paper: `paper`, `paper-2`, `paper-3` (light sections)
- Text on dark: `fg`, `fg-muted`, `fg-subtle`. Text on light: `graphite`, `graphite-muted`.
- Signal blue `signal-300 … 700`: actions, focus, the right blade of the mark. One accent colour only; violet appears only inside the 3D glow.
- Status: `ok`, `warn`, `danger`, `danger-ink` (AA on light).

## Layout

`.container-x` (max 84rem, fluid gutter), `.section` (fluid vertical rhythm), 12-column grids with asymmetric splits (7/5, 5/7), hairline dividers (`border-white/10`, `border-graphite/15`) instead of boxed cards.

## Brand mark

Two offset blades forming a V: left blade light, right blade signal blue and raised. `VyronMark` (duo/mono), `VyronLogo` (mark + letter-spaced wordmark). Favicon, Apple icon and OG image use the same paths.

## Motion

`Reveal`/`RevealItem` (fade + 28px rise, once), `SplitHeading` (masked line rise), scroll-filled process line, 3D sculpture with pointer tilt and scroll "explode". `MotionConfig reducedMotion="user"` removes movement for reduced-motion users; the 3D scene renders on demand only. Easing `cubic-bezier(0.16, 1, 0.3, 1)`.

## Illustrations

Product-like illustrations (agent run, system architecture, document extraction, workflow demo) are built in HTML/SVG and always labelled "Illustration" or "Demonstration". No fake screenshots: the only screenshots are real OptiStock AI captures.

## Accessibility rules

Visible focus rings, 44px touch targets on mobile controls, skip link, one h1 per page, labelled landmarks, ARIA tabs for capabilities, live regions for filters and form results, reduced-motion support, AA contrast for text tokens.
