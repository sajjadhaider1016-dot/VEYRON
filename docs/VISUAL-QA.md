# Visual QA

Tool: Playwright with Chrome (SwiftShader WebGL), full-page screenshots at **1440, 1280, 768 and 390 px** wide, with reduced motion set so content is visible without scrolling animation. Each run also recorded horizontal overflow and console/page errors. This is self-review by the developer, not an external design review.

## Pass 1 (10 pages × 4 widths)

Pages: home, services/ai-automation, industries/consulting, work, work/optistock-ai, products, insights, an article, about, contact.

| Finding | Fix |
| --- | --- |
| Header logo, nav and menu button were white on the light-topped pages (contact, insights, industry detail, legal) and invisible on load | Header switches to dark text on those routes until it becomes solid on scroll |
| Mobile: capability illustrations (system architecture, document intelligence) clipped by a fixed-height box | Height is now a minimum on small screens |
| Mobile: empty 24rem output panel in the workflow demo | Smaller minimum below `lg` |
| Article body had no typographic styles (the prose class was not applied) | `Markdown` now wraps output in `.prose-vyron` |
| Single extra screenshot on a case study rendered at half width | Gallery uses one column unless there are two or more extra images |
| Service CTA read "ready to talk about ai automation?" | Uses the service name as written |
| With reduced motion enabled, hydration mismatches (motion components rendered different markup on server and client) | Markup is now identical; reduced motion handled by `MotionConfig` and a hydration-safe `usePrefersReducedMotion` hook |

No horizontal overflow at any width in pass 1.

## Pass 2 (8 pages × 1440/768/390 after fixes)

Home, contact, insights, industries/consulting, work/optistock-ai, services/ai-automation, about, products: no console or hydration errors, no horizontal overflow; header readable on light pages; mobile illustrations complete. Admin overview and lead pages checked at 1440.

## Known limitations

- Screenshots use software WebGL; real GPUs render the glass layers more smoothly.
- Not tested on physical iOS/Android devices or Safari/Firefox.
- Automated checks do not replace a manual screen-reader pass (VoiceOver/NVDA).
