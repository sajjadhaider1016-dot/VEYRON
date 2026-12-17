# VYRON Client Onboarding

From signed proposal to productive kick-off in 5 business days.

## 1. Onboarding checklist (internal)

| # | Task | Owner | Done |
| --- | --- | --- | --- |
| 1 | Signed proposal / agreement filed | Founder | ☐ |
| 2 | First invoice sent per payment terms | Founder | ☐ |
| 3 | Client folder created (`/clients/{client}/`) with proposal, notes, examples | Founder | ☐ |
| 4 | Inquiry status set to `won` in the database | Founder | ☐ |
| 5 | Welcome email sent (template below) | Founder | ☐ |
| 6 | Information request sent (section 2) | Founder | ☐ |
| 7 | Access requests sent (section 3) | Founder | ☐ |
| 8 | Kick-off meeting scheduled | Founder | ☐ |
| 9 | Project tracker set up with milestones from the proposal | Founder | ☐ |
| 10 | Data-handling notes recorded (where data lives, retention, deletion date) | Founder | ☐ |

## 2. Information required from the client

**Business context**
- Main contact and process owner (name, role, email, preferred channel).
- Reviewer(s) who will approve outputs during the pilot.
- Decision-maker for scope changes.

**Process**
- Step-by-step description of the current workflow (a screen recording is ideal).
- Volumes: items per day/week, peaks.
- Known edge cases and "difficult" examples.

**Examples** (the most important input)
- 30–100 representative real examples, including at least 10 difficult ones.
- For each, the correct expected output (or a person who can confirm it).
- Remove or mask personal data not needed for the workflow.

**Rules**
- Required fields and their formats.
- Business rules (thresholds, ranges, duplicate handling).
- What must always go to a person for approval.

**Success measures**
- Baseline: time per item today, current error rate if known.
- Target outcome agreed in the proposal.

## 3. Access and permissions

Principle: **least privilege, time-limited, documented.**

| System | Access requested | Why | How granted |
| --- | --- | --- | --- |
| Email (shared inbox) | Read-only on one folder/label | Ingest messages | OAuth app or forwarding rule set up by client admin |
| Spreadsheet / CRM | Write to one sheet/object | Output records | Service account / API key scoped to that resource |
| Cloud account (if client-hosted) | Deploy role on one project | Hosting | Client IAM, MFA required |
| AI provider | Client or VYRON account | Model access | Keys in secrets manager only |

Rules:
- Never share passwords by email or chat. Use the client's SSO, OAuth, or a password manager share.
- All credentials go into environment variables / a secrets manager — never into code or documents.
- Keep an access register: system, scope, granted by, date, expiry, revoked date.
- Revoke all access at project end unless a support plan is active.

## 4. Kick-off meeting (60 min)

1. Introductions and roles (5 min)
2. Goals and success measures — confirm in the client's words (10 min)
3. Walk through the current process live (15 min)
4. Review examples and edge cases (15 min)
5. Confirm timeline, check-in rhythm, communication channel (10 min)
6. Next actions with owners and dates (5 min)

Send a written summary within 24 hours.

## 5. Working rhythm

- Weekly 30-minute check-in (progress, decisions needed, risks).
- Async updates in one agreed channel; response within 1 business day.
- Change requests documented in writing with impact on time and cost before work starts.

## 6. Welcome email template

> Subject: Welcome to VYRON — next steps for {project}
>
> Hi {name},
>
> Thank you for choosing VYRON for {project}. I'm looking forward to working with you.
>
> To get started, I'll need three things:
> 1. The information listed in the attached checklist, especially 30–100 real examples.
> 2. Access to {systems}, with the minimum permissions described.
> 3. A 60-minute kick-off slot this week or next — here's my calendar: {link}.
>
> I'll handle everything else and send a summary after our kick-off.
>
> Best,
> {Founder name}
> VYRON
