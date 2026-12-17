# VYRON Marketing Plan

December 2026 · First 90 days. Budget assumption: near zero; time is the main investment. Copy assets are in [marketing/](marketing/).

## 1. Positioning

**VYRON is a founder-led AI technology company. We build AI-powered products and custom AI systems that do real work, show their sources and keep people in control.**

Proof we can show honestly today:
- The VYRON Ops interactive demo (sample data, deterministic calculations, approval flow).
- Founder-built products in development: InsightDocs, PDFora.
- Research work with a public demo: OptiStock AI.
- Insights articles (5).

Proof we must not claim: client logos, testimonials, results, team size, years in business, certifications.

## 2. Target segments (in order)

1. **Real estate investors, brokers and small CRE teams** who process listings and offering memoranda by email. Hook: the Ops demo.
2. **Professional services firms** (accounting, advisory, consultancies) with intake, document review and recurring reports.
3. **Startups** that need an AI feature or MVP built properly.
4. **Digital agencies** that want an AI delivery partner for their clients.

## 3. Channels

| Channel | Action | Cadence | Measure |
| --- | --- | --- | --- |
| LinkedIn (founder profile) | Posts from the social calendar; comment on target-segment posts | 3 posts/week, 15 min comments daily | Profile visits, DMs, demo clicks |
| Direct outreach | Personalised emails using `marketing/OUTREACH_EMAILS.md` | 10/day, weekdays | Reply rate, calls booked |
| Upwork / freelance platforms (optional) | Proposals for AI automation and document projects | 5/week | Interviews, wins |
| Website content | 1 Insights article per 2 weeks | Biweekly | Organic visits, inquiries |
| Communities | Answer real questions in founder, real estate and automation communities (no spam) | Weekly | Inbound conversations |
| Agency partnerships | Reach out to 20 agencies with the partner email | Month 2 | Partner calls |

## 4. Funnel

```
Post / outreach / article → website (service or industry page) → demo or estimator
  → contact form (discovery call request) → discovery call → proposal → project → case study (with permission)
```

Every inquiry lands in `/admin/leads` (once `DATABASE_URL` and admin env vars are set). Move it through: New → Contacted → Discovery → Proposal sent → Negotiation → Won / Lost.

## 5. 90-day targets (to validate, not forecasts)

| Metric | Target |
| --- | --- |
| Outreach emails sent | 400 |
| Discovery calls held | 15 |
| Proposals sent | 6 |
| First paid projects | 2 |
| Published case studies | 1 (with written permission) |

## 6. Rules

- No fake testimonials, logos, statistics or "trusted by" claims.
- No cold email without a genuine, personalised reason; include an opt-out line; respect local anti-spam law.
- Label the Ops demo as sample data every time it is shared.
- Never share client details without written permission.

## 7. Analytics

Not installed. Before adding analytics, choose a privacy-friendly tool (for example Plausible or self-hosted Umami), update `/privacy`, and decide whether a consent banner is needed for your markets.
