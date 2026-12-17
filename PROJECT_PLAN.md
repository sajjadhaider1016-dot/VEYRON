# VYRON — Project Plan

## Inspection summary (2026-12-17)
- Workspace was empty. The target GitHub repository (`sajjadhaider1016-dot/VEYRON`) was also empty.
- Initialized with `create-next-app` (Next.js 16.5, App Router, TypeScript, Tailwind CSS 4, ESLint).
- Next 16.5 defaults: `cacheComponents` + `partialPrefetching` on, Turbopack, `params` are Promises.
- No existing branding, assets or components to preserve.

## Architecture
| Area | Decision |
| --- | --- |
| Framework | Next.js App Router, TypeScript strict, React 19 |
| Styling | Tailwind CSS 4 with design tokens in `src/app/globals.css` |
| Motion | `motion` (Framer Motion) with `MotionConfig reducedMotion="user"` |
| 3D | `three` + `@react-three/fiber`, dynamically imported, client-only, WebGL detection + SVG fallback |
| Content | Typed content modules in `src/content/` (services, products, industries, articles) |
| Articles | Lightweight Markdown subset in TS files, rendered by `src/lib/markdown.tsx` |
| Contact | `POST /api/contact` → zod validation → honeypot + timing + rate limit → storage adapters (Postgres / Resend email / local file in dev) |
| Ops demo | Deterministic rule-based extractor (`src/lib/ops/extract.ts`) + deterministic finance engine (`src/lib/finance.ts`), `POST /api/ops/extract` backend foundation, extractor interface for a future AI provider |
| SEO | Metadata API per page, `sitemap.ts`, `robots.ts`, generated OG image, JSON-LD (Organization, WebSite, Breadcrumb, Article, SoftwareApplication for Ops demo only) |
| Security | Security headers + CSP in `next.config.ts`, no secrets client-side, `.env.example` |
| Tests | Node's built-in test runner for finance + extraction logic (`npm test`) |

## Priority order (from brief)
1. Polished website and all routes
2. Company identity and pages
3. VYRON Ops demo
4. Contact and lead capture
5. SEO and responsive quality
6. Business documentation
7. Additional advanced features

## Milestones
- [ ] M1 Foundation: tokens, fonts, layout, nav, footer, brand mark
- [ ] M2 Homepage + 3D intelligence core
- [ ] M3 Solutions, products, industries, about, legal
- [ ] M4 VYRON Ops demo
- [ ] M5 Contact backend
- [ ] M6 Research system + articles
- [ ] M7 SEO, OG image, sitemap, 404/error states
- [ ] M8 Business documents
- [ ] M9 QA: lint, typecheck, tests, build, route + viewport checks
- [ ] M10 README, final report

## Out of scope for this sprint (documented in ROADMAP)
Customer accounts, auth, billing, team accounts, live email provider connectors, background job queue. The code leaves clear seams for each (see README "Extending").
