# Existing Projects Audit

_Audit date: 2026-12-17. Method: read-only shallow clones of the founder's GitHub repositories (README, status docs, licence, package manifests). No code was copied into VYRON, nothing was modified, nothing was run against production._

Ownership note: every repository below is under the founder's own GitHub account. That shows **authorship and control**, not a legal transfer to VYRON (VYRON is not yet a registered entity). Until the founder confirms in writing that a project is contributed to VYRON, the website presents it as "built by the VYRON founder" and never as a VYRON customer project.

| Project | Repo visibility | What it actually is (verified from repo) | Maturity | Licence | Classification | On the VYRON site |
|---|---|---|---|---|---|---|
| **InsightDocs** | Private | Evidence-grounded document intelligence: upload PDF/DOCX/TXT/MD/CSV, background ingestion, hybrid retrieval (pgvector + full-text + RRF + rerank), research chat with page-level citations, citation validation and abstention, multi-document comparison, structured extraction. Next.js + Prisma + Postgres. | Advanced build. `PROJECT_STATUS.md` (2026-11-27) lists auth, isolation, ingestion, OCR, retrieval, citations as **Verified** by tests. No public deployment URL found. | MIT ("InsightDocs contributors") | Proprietary product candidate | `/products/insightdocs`, status **In development** (no public instance) |
| **PDFora** | Private | All-in-one PDF workspace: 52 tools (organize, convert, edit, sign incl. certificate signatures, redact, OCR), versioned workspace, cloud import/export, workflows, developer API, AI features with page citations, plans/quotas. Next.js 16 + Prisma + worker. Android wrapper present. | Advanced build. `docs/FEATURES.md` (2026-11-29) marks most tools ✅ tested; several items need external setup (LibreOffice, S3, OAuth, SMTP, Anthropic key, Stripe). No public deployment URL in README. | None in repo (all rights reserved by default) | Proprietary product candidate | `/products/pdfora`, status **In development** |
| **VYRON Ops** | (this repo) | Business email & document intelligence demo: rule-based extraction with source lines, deterministic finance engine, review/approval flow. | Interactive demo, sample data only | VYRON | Flagship product | `/products/vyron-ops`, **Interactive demo** |
| **NEXORA AI** | Private | Multi-tenant AI workspace SaaS (assistant, agents, document Q&A, usage limits, admin, two-step verification). Hono + React + Drizzle. | MVP built and hardened, **not deployed** (README). | None in repo | Product concept / internal platform | Listed on `/work` as an in-development platform; overlaps with "VYRON Agents" — decide before marketing both |
| **OptiStock AI** | Public | Forecasting-driven inventory decision support built for a university competition (CASPAM CDAO 2027, BZU Multan); reproducible benchmark on public UCI retail data; live demo on Vercel. | Working research artifact with live demo | MIT ("OptiStock AI contributors") | Research project | `/work` as **Research project**, linking its public live demo |
| **BZU AI Assistant** | Public | University assistant chatbot (Express + Prisma, Groq, PDF search, image generation via Cloudflare Workers AI). | Working project | None in repo | Experimental project | `/work` as **Experimental** |
| **DocEdit** | Public | Collaborative editor built as a hiring assignment for a third party (Ajaia). | Assignment submission | None | Technical assessment | **Not shown publicly** (third-party assignment context) |
| **Recoveriest** | Public | Website for a separate social-media account recovery consulting service. | Separate business | None | Unrelated business | **Not shown** (different business, brand mismatch) |
| Others (ContentPilot, ResearchPilot, Customer-Support-AI, StudyBuddy, SAJJAD-portfolio, VEYRA, China-Vibes, edge-of-tolerance) | Mixed | Not inspected in depth this pass | — | — | Unclassified | Not shown |

## Founder actions needed
1. Confirm that InsightDocs and PDFora are offered under the VYRON brand (one line in writing is enough). Until then both pages carry an "In development" status and say they are built by the founder.
2. Decide NEXORA AI vs "VYRON Agents": one agent platform, not two.
3. When a hosted instance exists, add real screenshots to `/public/products/` and set `liveUrl` in `src/content/products.ts`.
4. Add a licence or ownership statement to the PDFora and NEXORA repositories.

## Integration opportunities (no code copied)
- InsightDocs' retrieval + citation pipeline is the natural engine for "VYRON Intelligence" and for the document-intelligence service.
- PDFora's job queue, plans/quotas and developer API are a reference for VYRON's future billing and usage-limit architecture.
- NEXORA's tenant isolation and usage limits are a reference for multi-tenant VYRON Ops.
