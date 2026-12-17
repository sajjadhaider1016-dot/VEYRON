# VYRON Business Plan

Working document · December 2026 · Status: pre-revenue, founder-led

> This plan describes intended strategy. It contains no historical results because there are none yet. Figures in the revenue section are planning assumptions to be tested, not forecasts or claims.

## 1. Summary

VYRON is an AI technology company with two complementary parts:

1. **VYRON AI Solutions** — custom AI automation, AI agents and document intelligence delivered as projects.
2. **VYRON Products** — proprietary software, starting with **VYRON Ops** (business email and document intelligence).

Services generate early revenue and real-world learning; products turn repeated patterns into scalable software. Both share one engineering standard: AI for understanding, deterministic code for anything that must be exact, and human approval for consequential actions.

## 2. Problem

- Businesses run on email and documents, but their systems need structured data. People bridge the gap by reading, sorting and re-typing.
- Generic AI tools produce fluent but unverifiable output, which businesses cannot rely on for numbers or decisions.
- Small and mid-sized businesses lack in-house AI engineering and cannot evaluate vendors' claims.

## 3. Solution

- **Workflow-first delivery:** pick one high-volume workflow, prove value with a pilot, then expand.
- **Trust architecture:** validation, source references, activity logs and approval steps are standard, not extras.
- **Productised learning:** recurring patterns (e.g. listing/invoice extraction and reporting) become VYRON Ops features.

## 4. Target customers (initial focus first)

| Priority | Segment | Why |
| --- | --- | --- |
| 1 | **Real estate** investors, brokers, property managers (2–50 staff) | High email/PDF volume, clear numeric outputs, VYRON Ops demo directly relevant |
| 2 | **Professional services** (accounting, consulting, legal support) | Document-heavy, value accuracy and audit trails |
| 3 | **Digital agencies** | Need AI capability for themselves and their clients; potential channel partners |
| 4 | **Startups** | Lean operations, AI features in product, fast decisions |
| 5 | **Operations teams in SMBs** | Inbox triage, reporting, approvals |
| Later | Enterprise teams, researchers, developers | Larger contracts; need references and security maturity first |

Ideal first client: a business that receives **20+ structured-but-varied emails or documents per day**, has a named person who owns the process, and can share real examples.

## 5. Services (see SERVICE_CATALOG.md)

AI Automation · AI Agents · Document Intelligence · Custom AI Development (plus smaller offerings such as AI consulting, chatbots, reporting and integrations), each sold as Discovery → Pilot or fixed scope → Implementation → Support. Pricing models: see [REVENUE_MODEL.md](REVENUE_MODEL.md).

## 6. Product strategy

| Stage | VYRON Ops | VYRON Agents | VYRON Intelligence |
| --- | --- | --- | --- |
| Now | Interactive demo (sample data, rule-based) | Concept, delivered as custom projects | Concept, delivered as custom projects |
| Next | Design-partner pilots: real inbox connection, AI extraction behind existing validation | Internal toolkit reused across client agent projects | Retrieval toolkit reused across document projects |
| Later | Self-serve SaaS with team accounts and billing | Configurable agent platform | Knowledge workspace |

Founder-built products now shown on the site (ownership to be confirmed in writing, see `strategy/EXISTING_PROJECTS_AUDIT.md`): **InsightDocs** (document intelligence, in development) and **PDFora** (PDF workspace, in development). InsightDocs is the likely engine for VYRON Intelligence; NEXORA AI overlaps with VYRON Agents (decide one platform). Roadmap: [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md).

Principle: **a capability becomes a product only after it has worked for at least three clients.**

## 7. Revenue models

| Stream | Model | Planning assumption (to validate) |
| --- | --- | --- |
| Discovery | Fixed fee, credited against a pilot | Low four figures (USD) |
| Pilot | Fixed scope and fee | Low-to-mid four figures |
| Implementation | Fixed price per scope or milestone | Mid four to low five figures |
| Support & monitoring | Monthly retainer | Hundreds to low thousands per month |
| VYRON Ops (future) | Per-workspace subscription + usage tiers | To be set with design partners |

Currency, rates and ranges must be adjusted to the founder's market and validated in the first 5–10 sales conversations.

## 8. Go-to-market (first 90 days)

1. **Credibility assets:** website, VYRON Ops demo, three research articles, one case study as soon as a client allows it.
2. **Direct outreach:** 20 targeted contacts per week in the priority segment (see SALES_PLAYBOOK.md).
3. **Design partners:** offer 2–3 businesses a reduced-fee VYRON Ops pilot in exchange for feedback and (permission-based) a case study.
4. **Content:** one practical article every two weeks, shared on LinkedIn and relevant communities.
5. **Partnerships:** talk to 3–5 digital agencies about referral or white-label delivery.

## 9. Operations

- Founder handles sales, delivery and product. See FOUNDER_OPERATIONS.md for the weekly routine.
- Inquiries arrive through `/api/contact` and are stored in Postgres (`inquiries` table, with a `status` column for the pipeline).
- Contractors may be engaged for specific work under NDA; no team is claimed publicly until it exists.

## 10. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| No references at launch | Design-partner pilots, transparent demo, honest positioning |
| AI errors damage trust | Validation, sources, human review by default, narrow scopes |
| Model/vendor changes | Provider interfaces; re-test on example sets before switching |
| Founder capacity | Limit concurrent projects to 2–3; productise repeat work |
| Data-protection obligations | Data minimisation, written data-handling terms per client, legal review before launch |

## 11. Milestones

| When | Milestone |
| --- | --- |
| Month 1 | Domain, deployment, verified email, contact pipeline live; 80 outreach contacts |
| Month 2 | First paid discovery; first design-partner pilot started |
| Month 3 | First implementation contract; first case study (with permission) |
| Month 6 | 3+ clients; decision on VYRON Ops beta scope based on pilot evidence |

## 12. Legal and admin to-do (not yet done)

- Choose and register a legal entity in the founder's jurisdiction; open a business bank account.
- Have a qualified professional review the Privacy Policy, Terms and client contract template.
- Check data-protection obligations for target markets (e.g. GDPR if serving EU clients).
- Professional indemnity / cyber insurance quotes.
