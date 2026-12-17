# Revenue Strategy

## Revenue channels (in order of when they can pay)
1. **Paid Discovery** — fixed-scope workshop + written recommendation. Fastest first revenue; credited to the build.
2. **Fixed-price projects** — automation, agents, document intelligence, custom AI features. Quoted after Discovery.
3. **Monthly maintenance** — monitoring, model/prompt updates, small changes. Recurring.
4. **Consulting & technical services** — hourly/daily blocks for teams with their own developers.
5. **SaaS subscriptions** — VYRON Ops first (Free / Pro / Business / Enterprise structure, prices set at launch).
6. **Usage-based** — AI-heavy features metered with included credits per plan and hard caps.
7. **Enterprise integrations** — custom contracts.

## Pricing policy
- No published price is shown until the founder sets it in `src/content/pricing.ts`. Until then the site shows engagement models, effort estimates and "quoted per project".
- Implementation, hosting, AI API usage and ongoing support are itemised separately on every quote.
- Every plan has a usage ceiling so AI API cost can never exceed plan revenue (see `usageGuards` in pricing config).

## Getting paid from Pakistan (researched 2026-12-17 — confirm before signing up)
| Option | Use for | Notes |
|---|---|---|
| **Stripe** | — | **Not available** to Pakistan-based businesses; only via a foreign entity (e.g. Stripe Atlas US LLC — USD 500 setup + annual US obligations). Not recommended yet. |
| **Payoneer** | Invoicing international service clients | Card payments up to ~3.99% + USD 0.49; US ACH ~1%; withdrawal to PK bank ~1.2–4% (as reported by which.pk). Best fit for services now. |
| **Wise Business** | Receiving bank transfers | Eligibility confirmed only during sign-up for Pakistan. |
| **Paddle** (merchant of record) | SaaS subscriptions (VYRON Ops, InsightDocs, PDFora) | Accepts Pakistan sellers for software, subject to review; ~5% + USD 0.50; handles sales tax/VAT. Does not accept services. |
| **Polar / Creem** (merchant of record) | Alternative for SaaS | Listed as supporting Pakistan; check payout routes. |
| **Lemon Squeezy** | — | Reported closed to new sign-ups (Nov 2026). |
| **Safepay** | Pakistani customers paying by card | ~2.9% + Rs 30. |
| Local bank transfer (PKR) | Pakistani clients | Manual invoicing. |

Tax note: export proceeds into a Pakistani bank face withholding under section 154A — reported 0.25% for PSEB-registered IT exporters vs 1% otherwise. **Registering with PSEB is worth doing early.** Confirm with an accountant.

Sources: getpaidatlas.com/country/pakistan (checked 27 Nov 2026), which.pk/business/guides/stripe-in-pakistan (Oct 2026).

## Billing implementation
No payment provider is integrated (no merchant account or credentials exist). The site uses an **inquiry and manual invoicing path**: estimate → discovery call → proposal → invoice via Payoneer. The SaaS plan/usage architecture is defined in config so Paddle (or similar) can be connected later without redesign.

## First-90-day revenue plan (targets, not results)
- 2 paid Discoveries, 1 fixed-price project, 1 maintenance retainer.
- 5 VYRON Ops design-partner conversations.
