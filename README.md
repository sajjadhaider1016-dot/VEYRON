# VYRON — AI Systems That Move Business Forward.

Company website and first-product demonstration for **VYRON**, a founder-led AI technology company building intelligent products, autonomous agents and business automation systems.

- **Website:** 15 routes + 3 research articles, dark premium design system, interactive 3D intelligence core.
- **VYRON Ops demo:** sample inbox → classification → field extraction with source lines → validation → deterministic financial metrics → report → human approval.
- **Lead capture:** validated, spam-protected contact form that stores inquiries in PostgreSQL and/or emails them via Resend — and never shows success unless the inquiry was actually saved.
- **Business launch kit:** ten practical documents in [`/business`](business).

> Nothing is deployed publicly. See [Deployment](#deployment) when you are ready.

---

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack, Cache Components / PPR), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 4 with design tokens in `src/app/globals.css` |
| Motion | `motion` (Framer Motion) with `MotionConfig reducedMotion="user"`; `lenis` smooth scrolling (disabled for reduced motion and touch) |
| 3D | `three` + `@react-three/fiber` + `@react-three/postprocessing` (bloom on capable devices): the "VYRON Core" in `src/components/three/CoreScene.tsx`, dynamically imported, SVG fallback |
| Validation | `zod` (shared by browser and server) |
| Database | PostgreSQL via `postgres` (porsager) — optional |
| Email | Resend REST API via `fetch` — optional, no SDK |
| Fonts | Archivo (variable width, display), Geist, Geist Mono, Instrument Serif for article quotes (self-hosted by `next/font`) |
| Tests | Node's built-in test runner (`node --test`) — no extra test framework |

## Local setup

Requirements: **Node.js 20+** (tested on 22.23) and npm.

```bash
git clone https://github.com/sajjadhaider1016-dot/VEYRON.git vyron
cd vyron
npm ci
cp .env.example .env.local     # optional for local dev; defaults work
npm run dev                    # http://localhost:3000
```

In development, contact-form submissions are saved to `.data/inquiries.jsonl` (git-ignored) so the form works without any configuration.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build (`PORT=3100 npm start` to change port) |
| `npm run lint` | ESLint (Next.js + React Compiler rules) |
| `npm run typecheck` | Generates route types, then `tsc --noEmit` |
| `npm test` | Unit tests for the finance engine and extractor |

### Running the production build locally with the contact form enabled

```bash
npm run build
CONTACT_FILE_STORE=true npm start          # stores to .data/inquiries.jsonl
# or with Postgres:
DATABASE_URL=postgres://user:pass@localhost:5432/vyron npm start
```

## Environment variables

All variables are documented in [`.env.example`](.env.example). Summary:

| Variable | Public? | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | yes | Production URL for canonical URLs, sitemap, OG, JSON-LD |
| `NEXT_PUBLIC_CONTACT_EMAIL` | yes | Business email shown on site (hidden when empty) |
| `DATABASE_URL` | **secret** | PostgreSQL for inquiries (table auto-created; see `db/schema.sql`) |
| `RESEND_API_KEY` | **secret** | Email notifications for new inquiries |
| `CONTACT_TO_EMAIL` | secret | Where notifications go |
| `CONTACT_FROM_EMAIL` | secret | Verified sender in Resend |
| `CONTACT_FILE_STORE` | — | `true` forces the local file store (self-hosted only; not on Vercel) |
| `CONTACT_RATE_LIMIT` | — | Max submissions per IP per 10 minutes (default 5) |

**Contact behaviour by configuration**

| Configured | Result |
| --- | --- |
| `DATABASE_URL` | Stored in Postgres → success |
| Resend vars | Emailed → success |
| Both | Stored and emailed; success if at least one worked |
| Neither (production) | `503` and a clear "not enabled yet" message — no fake success |
| Sink fails | `500` and "your message was not sent" |

## Where to add your verified information

| What | File |
| --- | --- |
| Founder name, bio, photo, links | `src/content/founder.ts` (+ photo in `/public`, e.g. `/public/founder.jpg`) |
| Business email | `NEXT_PUBLIC_CONTACT_EMAIL` environment variable |
| Social profiles | `socialLinks` in `src/content/site.ts` |
| Production domain | `NEXT_PUBLIC_SITE_URL` environment variable |
| Company description / tagline | `src/content/site.ts` |
| Services, products, industries copy | `src/content/services.ts`, `products.ts`, `industries.ts` |
| Articles | `src/content/articles/` (add a file, register it in `index.ts`) |
| Legal pages | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |

## Routes

| Route | Notes |
| --- | --- |
| `/` | Hero with 3D core, intro, capabilities, VYRON Ops feature, industries tabs, approach, principles, research, CTA |
| `/about` | Mission, vision, values, company model, founder profile component, commitments |
| `/solutions` | Overview + engagement model |
| `/solutions/ai-automation` · `/solutions/ai-agents` · `/solutions/document-intelligence` | Problem, solution, features (standard vs custom scope), use cases, workflow, safeguards, FAQ, CTA |
| `/products` | VYRON Ops (interactive demo), VYRON Agents (in development), VYRON Intelligence (coming soon) |
| `/products/vyron-ops` | Product page + interactive demo |
| `/industries` · `/industries/real-estate` · `/industries/business` | Applications by sector |
| `/research` · `/research/[slug]` | Article index with search + category filter; article pages with TOC, related articles, Article schema |
| `/contact` | Inquiry form + privacy notice |
| `/privacy` · `/terms` | Legal pages (have them reviewed) |
| `/sitemap.xml` · `/robots.txt` · `/opengraph-image` · `/manifest.webmanifest` · `/icon.svg` · `/apple-icon` | Generated metadata routes |
| `POST /api/contact` · `POST /api/ops/extract` | API routes (not indexed) |

## Architecture

```
src/
  app/                    Routes (App Router), metadata routes, API routes, error/404 pages
  components/
    brand/Logo.tsx        Mark + wordmark
    layout/               Nav (floating, mobile menu), Footer
    three/                HeroCore (loader, WebGL detection, pause offscreen), CoreScene (R3F), CoreFallback (SVG)
    ops/OpsDemo.tsx       VYRON Ops interactive demo
    contact/ContactForm.tsx
    home/ solutions/ research/ about/ ui/
  content/                Typed site content (services, products, industries, articles, founder, site config)
  lib/
    finance.ts            Deterministic finance engine (+ finance.test.ts)
    ops/extract.ts        Rule-based classifier/extractor + `Extractor` interface (+ tests)
    ops/report.ts         Markdown report builder
    ops/samples.ts        Fictional sample inbox
    contact/              zod schema + storage adapters (Postgres / file / Resend)
    rate-limit.ts         In-memory rate limiter
    seo.ts                Metadata + JSON-LD helpers
    markdown.tsx          Safe Markdown subset renderer for articles
  proxy.ts                Returns real 404s for unknown article slugs
business/                 Launch documents
db/schema.sql             Postgres schema
```

### VYRON Ops: what is real and what is simulated

- **Real:** classification and extraction rules run on the actual text (sample or pasted); every value records its source line; financial metrics are computed by tested code; validation blocks metrics that depend on missing inputs; reviewer-entered values are labelled; report download is a real file.
- **Simulated / labelled as such:** the inbox is fictional sample data; there is **no AI model** and no email-provider connection. The UI says so in the header badges, intro text and FAQ.
- **To add an AI model later:** implement the `Extractor` interface (`src/lib/ops/extract.ts`) with a provider SDK, return the same `ExtractionResult` shape (including sources), keep `calculate()` for all numbers, and select the extractor in `src/app/api/ops/extract/route.ts` based on a server-only env var.

### Finance formulas (`src/lib/finance.ts`)

GPR = monthly rent × 12 · Vacancy = GPR × vacancy% · EGI = GPR − vacancy + other income · NOI = EGI − operating expenses · Cap rate = NOI ÷ price · GRM = price ÷ GPR · Loan = price × (1 − down%) · Payment = L·r ÷ (1 − (1+r)^−n) · Cash flow = NOI − annual debt service · Cash-on-cash = cash flow ÷ (down payment + closing costs) · DSCR = NOI ÷ debt service.

## SEO

Per-page titles, descriptions and canonicals (`pageMetadata` in `src/lib/seo.ts`); Open Graph + Twitter cards with a generated image; XML sitemap; robots.txt (blocks everything on non-production deployments and `/api/` in production); JSON-LD for Organization, WebSite, BreadcrumbList (every inner page), Article, FAQPage, and SoftwareApplication (VYRON Ops only); semantic headings (one H1 per page); 404s return HTTP 404 with `noindex`.

## Security

CSP and security headers (`next.config.ts`), secrets only in server env vars, `server-only` guard on storage code, zod validation on every input, request size limits, honeypot + minimum fill time + per-IP rate limiting, parameterised SQL, HTML-escaped email bodies, generic error messages, `npm audit` clean at time of writing. See [`business/PRIVACY_AND_SECURITY.md`](business/PRIVACY_AND_SECURITY.md).

Known limitation: the rate limiter is in-memory per server instance. For strict limits on serverless hosting, back it with Redis/Upstash or Postgres.

## Accessibility & performance

Skip link, visible focus rings, keyboard-operable menu (Esc to close), WAI-ARIA tabs with arrow keys, native `<details>` FAQ, labelled form fields with linked error messages, `aria-live` status messages, reduced-motion support (CSS + motion + still 3D frame), text contrast ≥ 4.5:1 for body and metadata colours.
The Three.js bundle loads only on the homepage, after hydration; the scene pauses when off-screen or the tab is hidden, caps device pixel ratio, uses fewer particles on small/low-core devices, and falls back to an SVG if WebGL is unavailable or errors.

## Deployment

**Recommended: Vercel** (do this only when you decide to go live).

1. Push this repository to GitHub (already connected: `sajjadhaider1016-dot/VEYRON`).
2. In Vercel: **Add New → Project → Import** the repository. Framework preset: Next.js. Build command `npm run build`. Node 20+.
3. Add environment variables (Production): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `DATABASE_URL` (e.g. Neon/Supabase with `sslmode=require`), and optionally `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
4. Deploy. Add your domain under **Settings → Domains**, then redeploy so `NEXT_PUBLIC_SITE_URL` is baked in.
5. Submit a test inquiry and confirm it appears in the `inquiries` table / your inbox.
6. Submit `https://yourdomain/sitemap.xml` to Google Search Console.

**Self-hosting:** `npm ci && npm run build && npm start` behind a reverse proxy with HTTPS (Node 20+). Set `CONTACT_FILE_STORE=true` only if the disk is persistent and writable.

Full checklist: [`business/LAUNCH_CHECKLIST.md`](business/LAUNCH_CHECKLIST.md).

## Remaining work

See [`business/ROADMAP.md`](business/ROADMAP.md). Main items: AI extractor implementation, PDF ingestion, inbox OAuth integration, admin area with authentication, shared rate limiting, legal review, verified founder content.
