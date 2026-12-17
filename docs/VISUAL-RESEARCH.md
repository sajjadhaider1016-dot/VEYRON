# Visual research

Carried out on 17 December 2026 in a cloud browser (headless Chrome, desktop width). Only the sites listed as inspected were actually opened. Nothing was copied: no code, assets, layouts or text were taken from these sites. The notes record principles, not designs to reproduce.

## Inspected

| Site | What we observed | Lesson applied to VYRON |
| --- | --- | --- |
| Linear (linear.app) | Very large, tightly tracked headline; secondary text dimmed rather than coloured; product UI used as the main visual; dense but calm module grid. | Tight-tracked Geist display type; muted secondary copy; product-like illustrations instead of stock imagery. |
| Framer (framer.com) | Product interface as the hero; single saturated blue accent with glow on dark. | One accent colour (signal blue) with restrained glow, used for actions and the 3D core. |
| Locomotive (locomotive.ca) | Editorial serif paired with sans; project list presented like an index rather than cards. | Serif used only as an italic accent word; Work and Insights laid out as editorial indexes with hairline rules. |
| Active Theory (activetheory.net) | In headless Chrome without GPU it served a designed "browser not supported" fallback instead of a broken canvas. | The 3D hero has a designed poster fallback (render of our own sculpture), shown before WebGL loads, when WebGL is unavailable, or on Save-Data. |
| Immersive Garden (immersive-g.com) | Long intro loader before content; editorial serif headings. | No intro loader: content and CTAs render immediately, 3D loads after idle and never blocks reading. |
| Resn (resn.co.nz) | Only an intro loader was visible in the time available. | Reinforced the no-loader decision. |

## Not inspected

- **Stripe:** blocked by the cloud browser (financial-site policy). Not inspected; no conclusions drawn.
- **Apple, Awwwards:** not visited in this session.

## Stock photography

Unsplash returned HTTP 403 to the cloud browser. Rather than scrape or hotlink, the site uses no stock photography; all visuals are original (3D render, SVG/HTML illustrations) or real screenshots of the founder's own project. See [ASSET-SOURCES.md](ASSET-SOURCES.md).

## Clichés deliberately avoided

Glassmorphism panels, repeated three-up rounded cards, fake terminals, emoji, invented client logos and statistics, gradient-blob backgrounds, robot/brain imagery, "trusted by" rows.
