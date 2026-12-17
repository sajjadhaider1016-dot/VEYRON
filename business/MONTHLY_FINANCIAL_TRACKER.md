# VYRON Monthly Financial Tracker

How to use: copy [MONTHLY_FINANCIAL_TRACKER.csv](MONTHLY_FINANCIAL_TRACKER.csv) into Google Sheets or Excel (it opens directly) and fill one row per month **with real figures only**. All values start empty: VYRON has no recorded revenue or costs in this repository, and none should be estimated or invented here.

## Columns

| Column | What goes in it |
| --- | --- |
| month | `YYYY-MM` |
| currency | `USD` or `PKR` (do not mix in one row) |
| revenue_projects | Invoices **paid** this month for projects |
| revenue_support | Paid support / maintenance plans |
| revenue_products | Paid product subscriptions (none yet) |
| revenue_other | Anything else; describe in `notes` |
| total_revenue | `= sum of revenue columns` |
| cost_hosting | Servers, databases, storage, domains |
| cost_ai_api | AI model provider usage (not passed through to clients) |
| cost_software | Software subscriptions (design, email, tools) |
| cost_contractors | Freelancers and contractors |
| cost_marketing | Ads, events, paid listings |
| cost_other | Bank and payment fees, tax filing help, other; describe in `notes` |
| total_costs | `= sum of cost columns` |
| net_operating_result | `= total_revenue - total_costs` |
| pass_through_billed | AI/hosting costs billed to clients at cost (track separately so they don't inflate revenue) |
| invoices_outstanding | Sent but unpaid at month end |
| notes | Anything unusual |

## Spreadsheet formulas (row 2 example)

```
total_revenue        =SUM(C2:F2)
total_costs          =SUM(H2:M2)
net_operating_result =G2-N2
```

## Monthly routine (30 minutes, first working day)

1. Export payments received (Payoneer, bank) and list paid invoices.
2. Export provider bills (hosting, AI, software).
3. Fill the row. Check pass-through costs are in their own column.
4. Note outstanding invoices and chase anything over 14 days late.
5. Look at three numbers: net operating result, AI cost as a share of revenue, months of runway.

## Rules

- Record cash actually received and spent, on the date it happened.
- Never fill a cell with an estimate. Leave it empty until the real figure exists.
- Keep receipts in one folder per month.
