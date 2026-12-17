# Project status

Last updated 17 December 2026. Branch `vyron-v7`. Classification as requested:
**Complete and verified** (built and checked by an executed test or inspection) · **Implemented, not externally verified** (built, but depends on a third-party service or real-world check not yet done) · **Awaiting configuration** (needs your accounts or content) · **Not implemented**.

## Verification run (17 Dec 2026, local)

| Check | Result |
| --- | --- |
| `npm run lint` | pass, 0 problems |
| `npm run typecheck` | pass |
| `npm run build` (Next.js 16.5.3) | pass, 57 routes generated |
| `npm test` (unit) | 28 / 28 passed |
| `npm run test:rls` (local Supabase) | 10 / 10 passed |
| `npm run test:e2e` (dev server) | 38 / 38 passed |
| End-to-end against the production build (`next start`) | public + mobile 30 / 30, contact + admin 8 / 8 passed |
| Visual QA (docs/VISUAL-QA.md) | two passes, 1440 / 1280 / 768 / 390 |

All tests ran against a **local** Supabase (Docker) and local Next.js. Nothing has been deployed.

## Features

| Area | Status | Notes |
| --- | --- | --- |
| Homepage: 3D V sculpture hero, intro, capabilities, workflow demo, industries, selected work, process, products, final CTA | Complete and verified | WebGL tested with software rendering; poster fallback rendered from the scene |
| Services (overview + 3), industries (overview + 3), work + case studies, products, insights + articles, about, contact, privacy, terms, 404 | Complete and verified | |
| Contact form: validation, sanitising, honeypot, timing check, rate limits, duplicate protection, database storage | Complete and verified | Lead saved and visible in admin in e2e |
| Notification and acknowledgement emails (Resend) | Implemented, not externally verified | No Resend account configured; templates unit-tested for escaping |
| Booking link | Awaiting configuration | Set `NEXT_PUBLIC_BOOKING_URL`; until then buttons open the contact form |
| Admin sign-in, sign-out, role checks, no public sign-up | Complete and verified | |
| Password reset email flow | Implemented, not externally verified | Local Supabase mailer was disabled; needs Supabase URL configuration + SMTP |
| Leads: search, filter, sort, status, priority, follow-up, value, notes, activity timeline, archive, delete with confirmation, CSV export | Complete and verified | |
| Projects, products, articles CRUD; Markdown with preview; draft/publish; settings | Complete and verified | |
| Database schema, RLS, triggers, rate limiter | Complete and verified | `tests/rls` |
| SEO: metadata, canonicals, OG/Twitter, sitemap, robots, JSON-LD (Organization, WebSite, Service, FAQ, Article, Breadcrumb), noindex on admin | Complete and verified | Rich-result validation in Google tools not run |
| Security headers / CSP | Complete and verified | `script-src 'unsafe-inline'` trade-off documented in SECURITY.md |
| Accessibility (WCAG 2.2 AA target) | Implemented, not externally verified | Landmarks, labels, focus, reduced motion, contrast tokens; no screen-reader or audit tool pass yet |
| Production deployment (Vercel + Supabase) | Not implemented | Steps in DEPLOYMENT.md; requires your accounts. The site is **not live**. |
| Custom domain | Awaiting configuration | Nothing purchased |

## Content waiting on you

- **Founder profile:** `src/content/founder.ts` is empty, so About shows a neutral founder-led section. Provide name, role, short bio (and optionally a photo you own).
- **InsightDocs and PDFora:** shown as *In development* with abstract plates and the note that they are founder-built. Confirm in writing that you are happy to present them under VYRON, or unpublish them in the admin.
- **Legal pages:** drafts with [bracketed] gaps (legal entity, address, jurisdiction, retention period). Need a lawyer's review.
- **Contact email and social links:** set in Admin > Settings.
- No client work, testimonials, statistics or logos are shown, because none were supplied.

## Content verification

Projects and products come only from the founder's own repositories, checked in the previous build (`strategy/EXISTING_PROJECTS_AUDIT.md` on branch `vyron-build`). Excluded on purpose: DocEdit (a third-party hiring assignment) and "Property Analyzer" (no repository exists).

## Known limitations

- An unknown article/project URL can return HTTP 200 (with the not-found page and `noindex`) on its very first request in production, before the 404 is cached. If such a URL is later published, the first visit after publishing may still show "not found" once while the page regenerates.
- 3D quality checked with software WebGL only; not tested on physical phones or Safari/Firefox.
- Dev-only Next.js "instant navigation" insights are disabled for admin pages (`instant = false`) because they are per-user by design.
