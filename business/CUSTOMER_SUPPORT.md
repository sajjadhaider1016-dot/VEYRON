# VYRON Customer Support

December 2026 · How clients get help, and what VYRON commits to. Response times are targets for a one-person company; write the agreed ones into each support plan.

## 1. Channels

| Channel | For | Notes |
| --- | --- | --- |
| Email (business address, set in `NEXT_PUBLIC_CONTACT_EMAIL`) | Everything | Primary channel; creates a written record |
| Shared chat (Slack/WhatsApp group per client) | Quick questions during active projects | Decisions are confirmed by email |
| Video call | Reviews, demos, incidents | Scheduled by email |

## 2. Severity levels

| Level | Definition | Example | Target first response |
| --- | --- | --- | --- |
| P1 Critical | Production system down or producing harmful output | Automation writing wrong values to a client's system | Same business day (plan dependent) |
| P2 High | Major feature degraded, workaround exists | Extraction accuracy drops after a provider change | 1 business day |
| P3 Normal | Minor issue or question | Report formatting, new field request | 2 business days |
| P4 Request | Improvement or new scope | New workflow | Quoted separately |

Business hours: Monday to Friday, Pakistan time (PKT, UTC+5), stated in each proposal along with the overlap hours for the client's time zone.

## 3. Incident handling (P1/P2)

1. Acknowledge to the client with what is known.
2. Contain: pause the affected workflow or switch it to "review everything" mode.
3. Fix and verify on the evaluation set.
4. Send a short written summary: cause, impact, fix, prevention.

## 4. Support plan contents (template)

- Monitoring of the delivered system and its scheduled jobs
- Response targets by severity (table above, adjusted)
- Included change hours per month; unused hours do not roll over unless agreed
- Model and prompt updates when providers change models
- Monthly health summary: runs, errors, review rate, AI usage cost
- Exclusions: new features, third-party outages, client-side system changes

## 5. Product support (future)

When a VYRON product becomes generally available: in-app help, documentation, email support for Pro and above, and agreed service levels for Enterprise (see `saasTiers` in `src/content/pricing.ts`). Not active today.

## 6. Saved replies

**Acknowledgement**
> Thanks for reporting this. I'm looking at it now and will update you by [time, PKT]. Until then, [workaround or "the workflow is paused and nothing is being sent"].

**Resolved**
> This is fixed. Cause: [one line]. What changed: [one line]. I've added a check so it is caught automatically next time. Let me know if you see anything else.
