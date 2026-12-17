# VYRON Privacy Policy (internal operating version)

December 2026 · Internal standard behind the public page at `/privacy`.

> This is an operating document, not legal advice, and it does not claim compliance with any specific law or certification. Have the public privacy policy reviewed by a qualified professional for Pakistan and for each market you sell into (for example the EU/UK GDPR if you serve clients there) before launch.

## 1. What personal data VYRON collects

| Source | Data | Purpose | Where it is stored | Retention |
| --- | --- | --- | --- | --- |
| Contact form | Name, work email, company, website, industry, service, budget range, message, preferred contact method, phone (only if chosen), discovery-call request and availability, estimator summary | Reply to the inquiry and manage the sales conversation | Postgres `inquiries` table (when `DATABASE_URL` is set), email notification via Resend (when configured), local file in development | Non-converting leads: delete after 24 months. Clients: for the life of the contract plus statutory record-keeping periods |
| Admin notes | Private notes and pipeline status per lead | Sales follow-up | Postgres `inquiries.notes` | Same as the lead |
| VYRON Ops demo | Text pasted into the demo | Show the demo | Processed in the request only; not stored or logged | None |
| Server logs | IP address, user agent, request path | Security and abuse prevention (rate limiting) | Hosting provider logs | Provider default; rate-limit counters are in memory only |
| Client projects | Business emails, documents, records | Deliver the agreed project | Agreed environment per contract | Per contract; deleted or returned at the end |

The website does not use analytics or advertising cookies. The only cookie is the admin session cookie (`vyron_admin`), set only for the founder after signing in.

## 2. Principles

1. **Minimise.** Ask only for what is needed to reply. Phone is only requested when the visitor chooses phone contact.
2. **Purpose-bound.** Inquiry data is used to reply and manage the conversation. No newsletters, no list selling, no model training.
3. **Disclose processors.** Hosting provider, database provider, email provider (Resend) and any AI provider used on a client project are listed in the public policy and in each proposal.
4. **Honour requests.** Access, correction and deletion requests are answered within 30 days. Delete the row in `inquiries` and the email notification.
5. **Secure by default.** See [SECURITY_POLICY.md](SECURITY_POLICY.md).

## 3. How to handle a deletion request

1. Confirm the requester controls the email address (reply from that address).
2. Delete the lead: `delete from inquiries where email = '<address>';`
3. Delete the notification email from the inbox and trash.
4. Reply confirming deletion and the date.
5. Log the request (date, scope) without keeping the deleted data.

## 4. Before launch

- [ ] Legal review of `/privacy` and `/terms`
- [ ] Add the real business contact email (`NEXT_PUBLIC_CONTACT_EMAIL`)
- [ ] Name the hosting, database and email providers in `/privacy` once chosen
- [ ] Set a recurring reminder to purge old non-converting leads
