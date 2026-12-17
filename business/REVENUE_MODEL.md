# VYRON Revenue Model

December 2026 · No revenue has been earned yet. Every number in this document is either a formula, an internal planning assumption marked as such, or a blank for the founder to fill in. Nothing here is a published price.

## 1. Revenue streams

| # | Stream | Division | Model | Status |
| --- | --- | --- | --- | --- |
| 1 | Discovery and AI consulting review | AI Solutions | Fixed fee, credited against the following project | Ready to sell |
| 2 | Fixed-scope projects (automation, document intelligence) | AI Solutions | Fixed price per agreed scope | Ready to sell |
| 3 | Custom AI development and agents | AI Solutions | Custom quote, milestone invoices | Ready to sell |
| 4 | Support and maintenance | AI Solutions | Monthly plan | Ready to sell once a system is live |
| 5 | AI usage and hosting pass-through | Both | At cost, or client pays provider directly | Per project |
| 6 | VYRON Ops design-partner pilots | Products | Reduced-fee pilot for feedback | Ready to sell (demo exists; live inbox not built) |
| 7 | Product subscriptions (Free / Pro / Business / Enterprise) | Products | Monthly or annual, usage limits | Not yet: no product is generally available |

The website reads these models from `src/content/pricing.ts`. Prices there are `null` until the founder sets them.

## 2. How a project price is built

```
Implementation price = estimated effort (days) × day rate
                       + fixed third-party costs passed through
                       + risk buffer (10–25% for unclear scope; state it)
Monthly support      = plan fee (response time + included change hours)
AI usage             = provider cost at actual usage (or client-paid)
Hosting              = provider cost (or client-paid)
```

- The estimator on `/pricing` uses the same effort ranges as `estimatorServices` and `complexityLevels` in `src/content/pricing.ts`.
- **Day rate: not set.** The founder decides it. Setting `dayRate` in `pricing.ts` makes the estimator show a cost range automatically.

## 3. Payment terms (manual invoicing)

- Projects under 4 weeks: 50% deposit, 50% on delivery.
- Longer projects: deposit, then milestone invoices on acceptance of each milestone.
- Support: monthly in advance.
- Currency: USD for international clients; PKR for local clients.
- Invoice by Payoneer (international) or local bank transfer. See section 5.

## 4. Unit economics worksheet (fill in)

| Item | Value | Note |
| --- | --- | --- |
| Day rate (USD) | | Founder decision |
| Billable days per month (target) | | Realistic: 10–14 while also selling and building products |
| Average project size (days) | | From the first 5 proposals |
| Monthly fixed costs (USD) | | From MONTHLY_FINANCIAL_TRACKER |
| Break-even billable days | = fixed costs ÷ day rate | Formula |
| Support plans needed to cover fixed costs | = fixed costs ÷ plan fee | Formula |

## 5. Getting paid from Pakistan (researched 2026-12-17; verify before use)

| Option | Use | Notes |
| --- | --- | --- |
| Payoneer | Invoicing international service clients | Card ~3.99% + $0.49, US ACH ~1%, withdrawal 1.2–4% (published fees at time of research) |
| Local bank transfer (IBFT / RAAST) | Pakistani clients | Lowest cost |
| Paddle | Selling software subscriptions as merchant of record | Accepts Pakistan sellers for software only; 5% + $0.50 |
| Safepay | Local card acceptance | 2.9% + Rs 30 |
| Stripe | Not available to Pakistan-based businesses directly | Only via a foreign entity (e.g. Stripe Atlas). Do not integrate. |
| PayPal (receiving) | Not available in Pakistan | — |
| Lemon Squeezy | New sign-ups closed at time of research | — |

Tax note: Section 154A withholding on IT export proceeds is 0.25% with PSEB registration and 1% without (as researched). Confirm with a tax adviser and register with PSEB if exporting services.

Sources: getpaidatlas.com/country/pakistan, which.pk/business/guides/stripe-in-pakistan.

**Rule:** no payment provider is integrated into the website until a merchant account and credentials exist. Until then, `/pricing` says "Paid by invoice" and there is no checkout.

## 6. What not to do

- Do not publish prices before they have been tested in at least five sales conversations.
- Do not promise accuracy percentages, savings or ROI before a pilot has measured them.
- Do not absorb AI usage costs into a fixed fee without a usage cap.
