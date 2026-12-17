# Implementation Roadmap

| Priority | Item | Status in this pass |
|---|---|---|
| P0 | Clear identity, hero copy, two divisions | Done |
| P0 | Service landing pages (4) + catalog | Done |
| P0 | Product portfolio (Ops, InsightDocs, PDFora) with honest status | Done |
| P0 | Contact system: qualified inquiry, discovery-call request | Done |
| P1 | 3D Intelligence Engine hero, scroll storytelling, motion | Done (previous pass), retained |
| P2 | Pricing page + editable pricing config + estimator | Done |
| P2 | Private lead pipeline with authentication | Done (needs `ADMIN_PASSWORD_HASH`, `ADMIN_SESSION_SECRET`, `DATABASE_URL`) |
| P2 | Billing readiness | Manual invoicing path; provider research documented |
| P3 | VYRON Ops demo | Done (previous pass), retained |
| P4 | Insights (5 articles), SEO incl. Service schema | Done |
| P2 | Admin + estimator verified on a production build (Postgres, login, rate limit, status, notes, sign-out) | Done |
| P4 | Marketing assets, business operating docs | Done |
| P4 | Analytics | Not added (needs a privacy-friendly provider choice + consent decision) |

## Next 30 days (founder + Claude)
1. Founder: set env vars, contact email, founder profile; confirm product ownership; choose payment route (Payoneer + PSEB).
2. Deploy to a preview URL only after explicit approval.
3. Add real screenshots for InsightDocs and PDFora once hosted.
4. Start outbound with the templates; log leads in `/admin/leads`.
5. VYRON Ops: Gmail OAuth read-only connector behind a design-partner flag.
