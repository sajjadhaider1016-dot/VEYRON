# VYRON Founder Operations

A lightweight operating system for running VYRON alone, without dropping leads, money or quality.

## 1. Weekly routine

| Day | Focus | Time-boxed tasks |
| --- | --- | --- |
| **Monday** | Plan | Review pipeline and calendar · set 3 outcomes for the week · check inquiries (`status = 'new'`) |
| **Tuesday** | Build | Deep work on client delivery (no meetings before 13:00) |
| **Wednesday** | Sell | 20 outreach messages · follow-ups due · discovery calls |
| **Thursday** | Build | Client delivery · product work (VYRON Ops) |
| **Friday** | Review & publish | Client updates sent · content (article/post) · finances · weekly review (below) |

Daily (15 min): inbox triage, reply to every inquiry within 1 business day, update pipeline.

### Friday weekly review (30 min)
1. Pipeline: new leads, calls, proposals, won/lost (with reasons).
2. Delivery: each project on track? Risks? Client waiting on anything?
3. Money: invoices sent, paid, overdue; expenses logged.
4. Product: one improvement shipped? Demo still working?
5. Next week's 3 outcomes.

## 2. Customer tracking

Source of truth: the `inquiries` table (Postgres) for leads, plus one simple tracker (Notion, Airtable or a spreadsheet) for active clients.

Useful queries:

```sql
-- New inquiries to respond to
select created_at, name, company, service, budget from inquiries where status = 'new' order by created_at;

-- Move a lead through the pipeline
update inquiries set status = 'contacted' where id = '…';

-- Pipeline snapshot
select status, count(*) from inquiries group by status order by 1;
```

Client tracker columns: Client · Contact · Project · Stage · Next action · Due · Value · Support plan · Data deletion date.

## 3. Sales pipeline

Stages: `new → contacted → qualified → proposal → won / lost` (+ `nurture`). Rules:
- Every lead has a **next action and a date**.
- Nothing sits in `proposal` for more than 30 days without a decision.
- Record a loss reason every time (price, timing, fit, went elsewhere, no response).

Weekly metrics to watch (keep in a simple sheet): outreach sent, replies, calls held, proposals, wins, revenue booked.

## 4. Expense tracking

| Category | Examples | Notes |
| --- | --- | --- |
| Infrastructure | Domain, Vercel, database, Resend | Monthly; review usage tiers quarterly |
| AI usage | Model API costs | Track per client project; pass through where agreed |
| Software | Email/workspace, password manager, design tools | Cancel unused tools monthly |
| Professional | Legal review, accounting, insurance | Budget before launch |
| Marketing | Ads (if any), events | Only after organic channels are tested |

Practices:
- Separate business bank account and card from day one.
- Save every receipt (digital folder per month: `/finance/YYYY-MM/`).
- Monthly: reconcile bank vs. invoices and expenses; set aside an agreed percentage for taxes (confirm with an accountant).
- Invoice on milestones from the proposal; payment terms visible on every invoice.

## 5. Product maintenance

Monthly (1–2 hours):
- [ ] `npm outdated` and `npm audit`; update dependencies in a branch; run lint, typecheck, tests, build.
- [ ] Click through the VYRON Ops demo and contact form on production.
- [ ] Check Vercel logs for errors (`[contact]` lines indicate storage/email failures).
- [ ] Review Search Console for crawl errors.
- [ ] Purge inquiries older than the retention period.

Quarterly:
- [ ] Review access to all accounts; remove anything unused.
- [ ] Re-read the roadmap; update based on client evidence.
- [ ] Refresh one research article or publish a new one.

## 6. Capacity rules

- Maximum 2–3 active client projects at once.
- Block at least 2 days per week for deep work.
- If delivery slips twice, pause new sales until it is back on track.
- Productise anything you have built three times.
