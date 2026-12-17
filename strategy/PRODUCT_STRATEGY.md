# Product Strategy

## Portfolio and status (as presented on the site)
| Product | Status | Role | Next milestone |
|---|---|---|---|
| **VYRON Ops** | Interactive demo | Flagship; strongest link to the real-estate beachhead | 3 design-partner conversations → real inbox connection (Gmail/Microsoft with OAuth) → paid pilot |
| **InsightDocs** | In development | Document intelligence & research with cited answers | Hosted beta instance, real screenshots, pricing test |
| **PDFora** | In development | PDF and document productivity (52 tools) | Hosted beta; decide consumer vs B2B API positioning |
| VYRON Agents | In development (concept) | Agent execution; overlaps with NEXORA AI | Merge decision with NEXORA |
| VYRON Intelligence | Coming soon (concept) | Knowledge layer; likely powered by InsightDocs' retrieval | Only after Ops has paying users |

## Focus rule
**One product at a time gets engineering time.** VYRON Ops first because (a) it maps to services we already sell, (b) the demo exists, (c) every services engagement in real estate is market research for it. InsightDocs and PDFora are presented honestly as in development; they earn engineering time only after a validation signal (waitlist sign-ups, inbound requests).

## Validation signals we track
Demo completions, "Request early access" submissions, discovery calls mentioning email/document overload, willingness to pay for a pilot.

## Product principles
Deterministic where it matters · source-referenced output · human approval for consequential actions · usage limits that cap AI API cost per plan · no fake integrations.

## Future architecture (only when a feature needs it)
Separate app (`app.vyron…`) for authenticated product use; shared packages for UI and finance logic; Postgres with tenant id on every row and row-level checks in the data layer; object storage for attachments; background job queue (Postgres SKIP LOCKED, as PDFora already does); usage metering table feeding plan limits.
