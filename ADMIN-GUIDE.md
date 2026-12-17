# Admin guide

Sign in at **/admin/login**. Forgot your password? Use the link on the sign-in page; the email link brings you to **Account**, where you set a new one.

## Roles

| Role | Can do |
| --- | --- |
| `admin` | Everything: leads, content, settings |
| `editor` | Projects, products, articles. Cannot see leads or settings. |
| `none` | Signed in but no access (default for new users) |

Give someone access: create the user in Supabase (Authentication > Users > Add user), then in the SQL editor:

```sql
update public.profiles set role = 'editor' where email = 'person@example.com';  -- or 'admin'
```

Remove access: set `role = 'none'`, or delete the user in Supabase.

## Overview

Counts straight from the database: new leads, open pipeline (not won or lost), follow-ups due today or overdue, leads in the last 30 days, won, and published content. Nothing is estimated.

## Leads

- **Search** name, email, company or message. **Filter** by status (or "Open pipeline"), **sort** by newest, oldest, next follow-up or value, and include archived leads.
- **Lead page:** full enquiry; set status (New, Contacted, Discovery scheduled, Proposal sent, Negotiation, Won, Lost), priority, next follow-up date and estimated value; add private notes; see the activity timeline (who changed what, when).
- **Archive** hides a lead from the default list but keeps it. **Delete** removes the lead, notes and history permanently and asks you to type `DELETE` first.
- **Export CSV** downloads the current filtered list. Treat the file as personal data.

## Projects (Work)

Each project must say honestly what it is: *Internal product*, *Research*, *Experiment* or *Client project*. Only publish client work with the client's written permission. Screenshots must be real: one per line as `/path-or-https-url | alt text | caption`. Upload images to `public/` in the repository or use an https address you control.

## Products

Product status is shown publicly: *In development*, *Beta* or *Available*. Use *Available* only when someone can actually buy and use it.

## Insights

Write in Markdown (headings, lists, links, bold, tables). Raw HTML is ignored for safety. Use **Preview** to check. *Draft* is never public. *Published* with a future date appears on that date. Leave slug empty to generate it from the title; changing a published slug breaks old links.

## Settings (admins)

Public contact email and social links (one per line: `Label | https://address`). The panel also shows which integrations are configured (email, booking link, contact form storage) without revealing secrets.

## Changes appear on the site

Saving content refreshes the public pages immediately (cache tags are invalidated on save).
