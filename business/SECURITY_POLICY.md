# VYRON Security Policy

Internal operating standard · December 2026

> This document describes how VYRON intends to handle data and security. It is not a certification and makes no claim of compliance with any standard (e.g. SOC 2, ISO 27001). Have legal obligations for your jurisdiction and target markets reviewed by a qualified professional.

Data handling and personal data: see [PRIVACY_POLICY.md](PRIVACY_POLICY.md).

## 1. Data handling principles

1. **Minimise.** Collect and process only the data a workflow needs.
2. **Purpose-bound.** Use client data only for the agreed project — never for marketing, resale or training models.
3. **Know where it lives.** For every project, record which systems and providers process and store data.
4. **Time-limited.** Agree retention periods in writing; delete or return data at project end.
5. **Transparent.** Tell clients which AI providers are used and under which data terms.

## 2. Data categories

| Category | Examples | Handling |
| --- | --- | --- |
| Website inquiries | Name, work email, company, message | Stored in Postgres (`inquiries`), access limited to founder, delete non-converting inquiries after 24 months |
| Client business data | Emails, documents, records | Processed only in agreed environments; never copied to personal devices; retention per contract |
| Sensitive personal data | Health, payment card, government IDs | Out of scope unless specifically agreed with additional controls |
| Demo input | Text pasted into VYRON Ops demo | Processed in memory, not stored or logged |

## 3. Access control

- MFA on every account: email, GitHub, hosting (Vercel), database, AI providers, domain registrar.
- Password manager for all credentials; unique passwords everywhere.
- Least privilege: read-only by default; write access only where the workflow requires it.
- Access register per client (system, scope, granted, expires, revoked).
- Quarterly review of all access; immediate revocation at project end.
- Contractors (if any) sign an NDA and receive project-scoped access only.

## 4. Engineering security practices (as implemented in this codebase)

| Practice | Implementation |
| --- | --- |
| Secrets out of code | All secrets via environment variables; `.env*` git-ignored; `.env.example` documents variables without values |
| No secrets in the browser | Only `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL` are public; server modules import `server-only` |
| Input validation | Shared zod schemas validate on client and server (`src/lib/contact/schema.ts`); size limits on all request bodies |
| Spam/abuse protection | Honeypot field, minimum fill time, per-IP rate limiting (`src/lib/rate-limit.ts`) |
| Admin authentication | `/admin` disabled unless `ADMIN_PASSWORD_HASH` (scrypt) and `ADMIN_SESSION_SECRET` are set; HMAC-signed, HttpOnly, SameSite=Strict, Secure (prod) cookie scoped to `/admin`, 8-hour expiry; login rate limit 5 per 15 min per IP; proxy redirect plus page-level and server-action session checks; `noindex` and `no-store` headers |
| Safe output | React escaping; JSON-LD serialised with `<` escaped; email notifications HTML-escaped |
| Security headers | CSP, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, HSTS (`next.config.ts`) |
| Database | Parameterised queries via `postgres` tagged templates; TLS connection string recommended |
| Error handling | Generic messages to users; details only in server logs; no stack traces exposed |
| Dependencies | Minimal dependency set; run `npm audit` before each release; update monthly |
| Honest failures | The contact form never shows success unless the inquiry was stored or delivered |

## 5. AI-specific safeguards

- **No invented figures.** Calculations run in deterministic code (`src/lib/finance.ts`); missing inputs block dependent metrics.
- **Source references.** Extracted values keep a link to their source text.
- **Validation before use.** Model outputs are checked against schemas and rules.
- **Human approval** before any action with external effect (send, publish, pay, delete, change records).
- **Prompt-injection awareness.** Treat document and email content as untrusted data; agents get least-privilege tools and cannot take irreversible actions without approval.
- **Provider terms.** Prefer API terms that exclude training on submitted data; confirm and document per provider.
- **Evaluation.** Test on an agreed example set before launch and after any model, prompt or tool change.

## 6. AI limitations (communicate to every client)

- Models can misread, misclassify or produce plausible but wrong output.
- Accuracy depends on input quality (scans, layouts, languages).
- Behaviour can change between model versions.
- AI output supports, and does not replace, professional judgement (legal, financial, medical, tax).

## 7. Incident response

1. **Contain:** revoke affected credentials, disable the affected workflow.
2. **Assess:** what data, which clients, what time window.
3. **Notify:** inform affected clients promptly and in line with contractual and legal obligations.
4. **Fix:** remediate root cause; add a test or control to prevent recurrence.
5. **Record:** write a short incident report (timeline, impact, fix, follow-ups).

## 8. Backups and continuity

- Database: enable provider point-in-time recovery (e.g. Neon / Supabase backups).
- Code: GitHub as source of truth; protected `main` branch.
- Keep an offline copy of critical credentials' recovery codes.

## 9. Open items before launch

- [ ] Legal review of Privacy Policy and Terms
- [ ] Data-processing terms template for clients
- [ ] Confirm data-retention policy and set a calendar reminder to purge old inquiries
- [ ] Enable MFA everywhere listed in section 3
