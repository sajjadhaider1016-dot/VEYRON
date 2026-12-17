# VYRON Brand Guidelines

Version 1.0 · December 2026

## 1. Brand essence

| | |
| --- | --- |
| **Name** | VYRON (always uppercase in the wordmark; "VYRON" in running text) |
| **Primary tagline** | AI Systems That Move Business Forward. |
| **Supporting statement** | We engineer intelligent systems that help businesses work smarter, move faster, and operate more efficiently. |
| **Positioning** | A founder-led AI technology company building intelligent products, autonomous agents and business automation systems. |
| **Personality** | Premium · Futuristic · Intelligent · Innovative · Trustworthy · Technical · Professional · International |

The brand must always feel **precise and honest**. Futuristic visuals are balanced by plain, verifiable language.

## 2. Logo

### The mark
A forward vector (the V) holding a single node. The V represents movement and direction ("move business forward"); the node represents the intelligence at the centre of each system. It deliberately avoids brain, circuit-board and robot clichés.

Files (in `/public/brand/` and `/src/app/`):

| File | Use |
| --- | --- |
| `vyron-mark-blue.svg` | Default mark on dark backgrounds |
| `vyron-mark-mono-white.svg` | Single-colour use on dark or photographic backgrounds |
| `vyron-mark-mono-black.svg` | Single-colour use on light backgrounds, print, fax, stamps |
| `vyron-mark-app.svg` / `src/app/icon.svg` | App icon / favicon (mark on #070A12 rounded square) |
| `src/app/apple-icon.tsx` | Generated 180×180 Apple touch icon |
| `src/components/brand/Logo.tsx` | `<Mark />` and `<Logo />` React components |

### Lockup
Mark + wordmark "VYRON" set in Geist Semibold, letter-spacing 0.34em, cap height aligned to ~55% of the mark height. Gap between mark and wordmark = 0.35 × mark width.

### Clear space and minimum size
- Clear space on all sides: at least the width of the node (≈ 1/7 of the mark width).
- Minimum size: mark 16 px (digital) / 6 mm (print); lockup 96 px wide.

### Do not
- Recolour the mark outside the palette, add gradients other than the official blue gradient, or add glows/drop shadows.
- Rotate, skew, outline or rearrange the V and node.
- Place the colour mark on mid-blue backgrounds where contrast drops below 3:1 — use the mono version.
- Use the mark as a decorative pattern behind text at high opacity.

## 3. Colour

| Token | Hex | Use |
| --- | --- | --- |
| `ink` | `#070A12` | Primary background |
| `ink-2` | `#0C1220` | Secondary background, panels |
| `ink-3` | `#121A2C` | Inputs, code, raised surfaces |
| `blue` | `#397BFF` | Primary brand colour, mark, key accents |
| `blue-soft` | `#6D9DFF` | Secondary accent, labels on dark |
| `cyan` | `#53D7F2` | Highlights, active states, data accents (use sparingly) |
| `fg` | `#F5F7FC` | Primary text |
| `muted` | `#9AA7BD` | Secondary text |
| `dim` | `#7A879F` | Tertiary text, metadata (not for body copy) |
| `line` | `rgba(154,167,189,0.14)` | Hairlines and grid lines |
| Status | `#4ADE9B` ok · `#F5B84B` warning · `#FF6B7D` error | Product UI only |

Rules:
- Dark is the default. Roughly 85% ink, 10% text, 5% blue/cyan.
- Cyan is a highlight, never a background fill.
- No purple–pink gradients. Gradients are limited to blue → cyan on text accents and the mark.
- Body text on ink must use `fg` or `muted` (both pass WCAG AA). `dim` is for metadata only.

## 4. Typography

| Role | Typeface | Notes |
| --- | --- | --- |
| Headlines & UI | **Geist** (500–600) | Tight tracking (−0.035em) at display sizes, line-height ~0.98 |
| Editorial accent | **Instrument Serif Italic** | One or two words per headline, e.g. "Business *Forward.*" — never full sentences |
| Labels, data, code | **Geist Mono** | Uppercase eyebrows with 0.18em tracking |

All fonts are open-source (SIL OFL) and self-hosted by `next/font`.

Scale (web): Display 56–120 px · H2 32–62 px · H3 20–28 px · Body 16–20 px · Label 11–12 px mono.

## 5. Visual language

- **Intelligence core:** the 3D network of nodes and signal pulses is the brand's hero image. Use it once per surface, not as wallpaper.
- **Grids and hairlines:** subtle 72 px grids and 1 px lines give a technical, engineered feel.
- **Glass:** used selectively for floating UI (navigation, product windows). Never stack glass on glass.
- **Numbered sections:** `01 — Label` eyebrows create an editorial rhythm.
- **Icons:** custom 24 px line icons, 1.5 px stroke (`src/components/ui/Icon.tsx`). No emoji, no filled clip-art icons.
- **Imagery:** product UI, diagrams and abstract renders. Avoid stock photos of people pointing at screens and robot imagery.
- **Motion:** slow, eased (cubic-bezier 0.16, 1, 0.3, 1), purposeful. Always respect reduced-motion settings.

## 6. Voice and tone

VYRON sounds like a senior engineer who is good at explaining things.

| We are | We are not |
| --- | --- |
| Clear and specific | Vague or buzzword-heavy |
| Confident about what we know | Overclaiming or hyping |
| Honest about limits | Defensive or evasive |
| Practical, outcome-focused | Academic or abstract |
| Calm and premium | Loud, salesy or urgent |

Writing rules:
1. Lead with the outcome, then the mechanism.
2. Prefer concrete nouns: "invoices, listings, rent rolls" beats "unstructured data assets".
3. Never invent numbers, clients, testimonials, awards, certifications or years in business.
4. Label demos, sample data and unreleased products clearly ("Interactive demo", "In development", "Coming soon").
5. Say "AI model" or "language model", not "our AI brain".
6. Use sentence case for headings; the wordmark is the only all-caps brand element.

Words to avoid: revolutionary, game-changing, cutting-edge, magic, effortless, guaranteed, 10x, unlock, supercharge.

## 7. Applications

- **Email signature:** Name · Title · VYRON · website · one-line statement. Mark at 20 px.
- **Proposals and documents:** white or ink background, Geist headings, blue accents, mark top-left.
- **Social avatar:** `vyron-mark-app.svg` exported at 400×400.
- **Social banner / OG image:** generated at `/opengraph-image` (1200×630).
