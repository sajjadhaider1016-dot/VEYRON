# VYRON Product Roadmap

December 2026 · Updated as evidence comes in. Dates are targets, not commitments.

## Current capabilities (what exists today)

| Area | Status |
| --- | --- |
| Company website (25+ routes incl. pricing, work, 4 service pages, 3 industry pages, responsive, SEO, 3D hero) | Built |
| InsightDocs (founder-built, private repo) | In development; core features verified by its own tests; no public instance |
| PDFora (founder-built, private repo) | In development; needs external services + licence review (MuPDF AGPL) before a public service |
| NEXORA AI (founder-built, private repo) | MVP built, not deployed; overlaps with planned VYRON Agents (decision pending) |
| Private admin lead pipeline | Built; needs `ADMIN_*` env vars and `DATABASE_URL` |
| Pricing page + estimator | Built; all prices null until set |
| VYRON Ops interactive demo | Built — sample inbox, rule-based classification and extraction with source lines, deterministic finance engine (17 metrics), editable assumptions, reviewer-entered values, report download, activity log, approval workflow |
| `POST /api/ops/extract` | Built — rule-based extractor behind an `Extractor` interface, rate-limited, no storage |
| Contact & lead capture | Built — validation, spam protection, rate limiting; stores to Postgres, local file (dev/self-hosted) and/or emails via Resend once configured |
| Insights system | Built — 5 articles, search, categories, related articles, Article schema |
| AI model integration | **Not built.** Interface exists; no provider connected |
| Email provider integrations (Gmail / Microsoft 365) | **Not built** |
| Customer accounts, online billing, product dashboards | **Not built** (manual invoicing only) |

Services (AI Automation, AI Agents, Document Intelligence) are available as custom projects.

## Now → next 30 days (launch)

- Deploy to Vercel with production domain; configure `DATABASE_URL`, Resend, public email.
- Add verified founder profile and social links.
- Legal review of privacy/terms.
- Start outreach; recruit 2–3 VYRON Ops design partners.

## 30–90 days (VYRON Ops design-partner pilot)

- **AI extractor** implementing the `Extractor` interface (structured output, schema validation, rule-based fallback, side-by-side evaluation against the example set).
- **PDF ingestion** (text-layer extraction; OCR for scans with quality flags).
- **Persistent records**: Postgres tables for items, extracted fields, reviews and activity events.
- **Inbox connection** for one provider via OAuth with read-only, label-scoped access.
- **Private admin area** behind authentication (Auth.js or Clerk) to view inquiries and pilot items.
- **Evaluation harness**: run extractor versions against example sets and report field-level accuracy.

## 3–6 months

- Team workspaces and roles (owner, reviewer, viewer).
- Configurable extraction templates per document family (listings, invoices, rent rolls).
- Exports: CSV, Google Sheets, webhook.
- Background jobs for scheduled processing (e.g. Vercel Cron / Inngest / a queue).
- Usage tracking per workspace.

## 6–12 months

- VYRON Ops self-serve beta with subscription billing (Stripe).
- **VYRON Agents** internal toolkit → configurable agents with approval gates.
- **VYRON Intelligence** retrieval toolkit → knowledge workspace with source-backed answers.
- Customer support tooling (help centre, in-app feedback).

## Architecture seams already in place

| Future capability | Seam in code |
| --- | --- |
| AI extraction | `Extractor` interface in `src/lib/ops/extract.ts`; API route selects implementation |
| More calculations | `calculate()` in `src/lib/finance.ts` with dependency tracking per metric |
| Database | `postgres` client + `db/schema.sql`; storage adapters in `src/lib/contact/store.ts` |
| Shared rate limiting | `rateLimit()` signature in `src/lib/rate-limit.ts` (swap for Redis/Upstash) |
| Content | Typed content modules in `src/content/` |
| Auth & private routes | `src/proxy.ts` exists; add auth checks + `robots` noindex for private routes |

## Decision rules

- Productise only after a capability works for 3+ clients.
- Ship nothing that invents numbers or acts externally without approval.
- Prefer boring, well-supported infrastructure.
