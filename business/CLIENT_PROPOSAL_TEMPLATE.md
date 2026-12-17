# Proposal: {Project name}

**Prepared for:** {Client company} — {Client contact name, title}
**Prepared by:** VYRON — {Founder name}, {email}
**Date:** {YYYY-MM-DD} · **Valid until:** {date + 30 days} · **Reference:** {VYR-YYYY-NNN}

---

## 1. Summary

{Two or three sentences in the client's language: the workflow today, the problem it causes, and what this project will deliver.}

> Example: Today, two team members spend about {X hours/week} copying property details from broker emails into the acquisitions spreadsheet. This project will build a system that extracts those details, calculates first-pass metrics and prepares a summary for review, so the team reviews instead of re-types.

## 2. What we heard

- **Process:** {how it works now}
- **Volume:** {items per day/week}, {peak periods}
- **Tools:** {email, spreadsheets, CRM, …}
- **Pain points:** {errors, delays, time}
- **What success looks like:** {client's own words}

## 3. Proposed solution

{Describe the system in plain language. Include a simple workflow.}

1. **Capture:** {source, e.g. shared inbox listings@client.com}
2. **Understand:** {classification + extraction of fields A, B, C}
3. **Validate:** {rules: required fields, ranges, duplicates}
4. **Calculate:** {metrics, computed in deterministic code}
5. **Review:** {who approves, where}
6. **Output:** {spreadsheet row / CRM record / report}

**Safeguards included:** source references for every extracted value · no estimation of missing figures · human approval before {action} · activity log.

## 4. Scope

**In scope**
- {Deliverable 1}
- {Deliverable 2}
- {Documentation and handover session}

**Out of scope**
- {e.g. additional document types, other inboxes, mobile app}
- Legal, financial or tax advice.

**Assumptions**
- Client provides {N} representative examples by {date}.
- Client provides access to {systems} with the minimum permissions required.
- A named reviewer is available for {X hours/week} during the pilot.

## 5. Plan and timeline

| Phase | Activities | Duration | Output |
| --- | --- | --- | --- |
| Discovery | Workflow mapping, example set, acceptance criteria | {1 week} | Signed-off spec |
| Build | {…} | {2 weeks} | Working pilot |
| Validate | Run on example set, measure corrections, refine | {1 week} | Accuracy report |
| Handover | Training, documentation, go-live support | {2 days} | Live system |

## 6. Acceptance criteria

- {e.g. On the agreed set of 50 examples, required fields are extracted correctly in at least {X}% of cases, and every incorrect or missing value is flagged for review rather than silently passed on.}
- {Report generated within {N} minutes of an email arriving.}
- {All actions recorded in the activity log.}

## 7. Investment

| Item | Price |
| --- | --- |
| {Discovery} | {amount} |
| {Pilot / implementation} | {amount} |
| **Total (fixed)** | **{amount}** |
| Optional support plan ({tier}) | {amount}/month |

**Third-party costs:** {AI model usage, hosting, OCR} — estimated {range}/month, {billed at cost / paid directly by client}.
**Payment terms:** {e.g. 50% on acceptance, 50% on delivery; net 14 days}.

## 8. Data handling and security

- Data processed: {types}. Stored in: {location/provider}. Retained for: {period}.
- Access limited to: {people}. Credentials stored in a secrets manager, never in code.
- AI providers used: {provider}, under terms that {do/do not} allow training on submitted data — {verify and state}.
- On completion or termination, client data is {returned/deleted} within {N} days.

## 9. Why VYRON

- Founder-led: you work directly with the person building the system.
- Engineering-first: deterministic calculations, validation and audit trail by default.
- Honest scoping: small first step, measured results before larger commitments.

## 10. Next steps

1. Review this proposal; questions to {email}.
2. Sign below or reply "approved" by email.
3. Kick-off call scheduled within {5} business days of approval.

---

**Accepted by**

Client: ____________________  Name/Title: ____________________  Date: __________

VYRON: ____________________  Name/Title: ____________________  Date: __________

*This proposal is not a contract until accepted. Final terms are governed by the services agreement between the parties. Have the services agreement reviewed by a qualified legal professional before first use.*
