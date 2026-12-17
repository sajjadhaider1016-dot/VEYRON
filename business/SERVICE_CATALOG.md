# VYRON Service Catalog

December 2026 · Internal + shareable with prospects

Pricing below is a **suggested structure with planning ranges in USD**. It is not a published rate card. Adjust to your market, validate in early sales conversations, and always quote per scope.

## How every engagement is structured

| Stage | Purpose | Typical duration | Deliverables | Suggested pricing |
| --- | --- | --- | --- | --- |
| **Discovery** | Understand one workflow, decide if AI fits | 1–2 weeks | Workflow map, sample set of real examples, feasibility notes, risks, written recommendation, fixed quote for pilot | Fixed: $1,500–$3,000 (credited to pilot if it proceeds) |
| **Pilot** | Prove value on real data with review switched on | 2–4 weeks | Working system on a limited scope, accuracy report against the example set, demo session, go/no-go recommendation | Fixed: $4,000–$10,000 |
| **Implementation** | Production-ready system | 3–8 weeks | Integrations, monitoring, error handling, documentation, admin guide, handover session | Fixed per scope: $8,000–$35,000+ |
| **Support** | Keep it reliable and improving | Monthly | Monitoring, incident response, model/prompt updates, small improvements, monthly report | $400–$2,500 / month by tier |

What every quote must state: scope boundaries, assumptions, client responsibilities (access, examples, reviewer time), acceptance criteria, data handling, and what is out of scope.

---

> Published pricing lives in `src/content/pricing.ts` (all prices `null` until the founder decides). Figures in this document are internal planning ranges, not company prices.

## 1. AI Automation

**For:** teams re-typing information from emails and documents, assembling recurring reports, or chasing routine follow-ups.

| Offering | Standard scope | Custom build (scoped per client) |
| --- | --- | --- |
| Email processing | Classify, extract, route from one inbox | Multi-inbox, shared mailbox rules, CRM write-back |
| Document processing | One document type (e.g. invoices) to a schema | Multiple types, OCR-heavy scans, tables |
| Data extraction | Defined fields with source references and validation | Cross-document reconciliation |
| Automated reporting | Weekly/monthly report from structured data, calculations in code | Multi-source dashboards |
| Workflow automation | Intake → checks → approval → notify | Complex branching, SLAs |
| System integrations | Spreadsheets, email, webhooks | CRM/ERP/internal APIs |
| Scheduled workflows | Cron-style runs with logging and alerts | Queues, retries at scale |

**Deliverables:** running workflow, validation rules, review queue, activity log, runbook, test example set.
**Success measures (agreed per client):** items processed, correction rate, reviewer time per item, turnaround time.

## 2. AI Agents

**For:** research and preparation work that follows a pattern but varies each time.

| Offering | Standard scope | Custom build |
| --- | --- | --- |
| Research agent | Approved sources, structured brief with references | Paid data sources, scheduled monitoring |
| Business assistant | Q&A and drafting over client documents | Multi-department, permission-aware |
| Multi-step task execution | Defined task templates with progress tracking | Open-ended planning across many tools |
| Human approval workflows | Approve / edit / reject before external actions | Multi-level approval chains |
| Knowledge-based assistant | Answers with citations, "not found" handling | Large or frequently changing corpora |
| Tool integrations | Read-only tools first | Write access to business systems with scoped permissions |

**Non-negotiables:** least-privilege access, approval gates for send/publish/pay/delete, step and cost limits, full activity log.

## 3. Document Intelligence

**For:** teams searching, reading and comparing long documents.

| Offering | Standard scope | Custom build |
| --- | --- | --- |
| Document understanding | PDF/DOCX/text parsing, structure detection | Complex layouts, handwriting |
| Information extraction | Schema-based fields with validation | Multi-page tables, cross-references |
| Knowledge retrieval | Search by meaning across a collection | Permission-aware enterprise search |
| Source-referenced answers | Citations to document + passage | Answer audit dashboards |
| Document comparison | Version diff on selected clauses/fields | Portfolio-wide comparison |

**Boundaries:** supports professional review; does not provide legal, financial or tax advice.

## 4. Custom AI Development

| | |
| --- | --- |
| Ideal customer | Startups and businesses that need a custom AI product, internal tool or AI feature |
| Typical scope | Agreed per project in a written solution design |
| Deliverables | Solution design, source code with tests in the client's repository, deployed app, evaluation set and usage controls, documentation |
| Complexity | High |
| Timeline estimate | 4 to 12+ weeks, confirmed after discovery |
| Maintenance | Monthly support or retainer |
| Pricing model | Custom quote, milestone-based; hosting, AI usage and support separate |

Smaller offerings sold inside the four services: business chatbots, email processing, automated reporting, data analysis, system integrations, web applications, AI consulting (fixed-scope review). The website catalog is `additionalOfferings` in `src/content/services.ts`.

## 5. VYRON Ops early access (design partners)

- Up to 3 businesses that process listings, invoices or similar documents by email.
- Reduced-fee pilot in exchange for structured feedback and, only with written permission, a case study.
- Scope: one inbox or upload channel, one document family, extraction + calculations + report + approval.

## Ongoing maintenance options

| Tier | Includes | Internal planning range (founder to confirm; not published) |
| --- | --- | --- |
| **Essential** | Monitoring, monthly health check, critical fixes (2 business days) | $400–$700 / month |
| **Standard** | Essential + model/prompt updates, 4 hrs improvements, monthly report | $900–$1,500 / month |
| **Priority** | Standard + 8–10 hrs improvements, next-business-day response, quarterly review | $1,800–$2,500 / month |

Third-party costs (AI model usage, hosting, OCR, email delivery) are billed at cost or paid directly by the client — state which in every proposal.

## Out of scope by default

- Guarantees of specific accuracy percentages before a pilot has measured them.
- Fully autonomous actions with external effect without an approval step.
- Legal, financial, tax or compliance advice.
- Hosting of regulated data (health, payment card) unless specifically scoped with appropriate controls.
