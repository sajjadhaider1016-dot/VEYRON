# Website Architecture

## Navigation
Primary: **Solutions · Products · Industries · Work · Insights · About · Contact** (+ "Start a project" button). Pricing is linked from Solutions, every service page, the footer and the contact page.

## Routes
| Route | Purpose | Conversion path |
|---|---|---|
| `/` | Proposition in seconds: hero, two divisions, four services, products, industries, approach, selected work, CTA | Explore Solutions / Start a Project |
| `/solutions` | Service overview + service catalog | Service page → Contact |
| `/solutions/ai-automation`, `/ai-agents`, `/document-intelligence`, `/custom-ai-development` | Service landing pages: problem, impact, solution, how it works, deliverables, applications, process, technologies, FAQ, CTA | Contact with service preselected |
| `/pricing` | Engagement models, estimator, product plan structure, what is priced separately | Contact with estimate attached |
| `/products` | Product line with honest status | Product page |
| `/products/vyron-ops` | Launch page + interactive demo | Early access |
| `/products/insightdocs`, `/products/pdfora` | In-development product pages from verified repo facts | Register interest |
| `/industries` + `/real-estate`, `/professional-services`, `/startups` | Problem → solution per industry | Contact |
| `/work` | Verified portfolio, labelled by type | Contact |
| `/insights` + articles | Content / SEO | Service pages |
| `/about` | Company profile, values, founder | Contact |
| `/contact` | Qualified inquiry + discovery-call request | Lead pipeline |
| `/admin`, `/admin/leads` | Private lead pipeline (auth required, `noindex`) | — |
| `/privacy`, `/terms` | Legal | — |

Redirects: `/research/*` → `/insights/*`, `/industries/business` → `/industries/professional-services` (permanent).

## Code structure
- `src/content/*` — editable copy and configuration (site, services, products, industries, portfolio, pricing, articles, founder).
- `src/lib/*` — business logic (finance engine, extractor, contact store, pricing estimator, admin auth). Pure functions are unit tested.
- `src/components/*` — UI by domain (home, ops, solutions, pricing, admin, three, ui).
- `src/app/api/*` — contact and ops endpoints.
- Separation: marketing pages are static; demos run client-side or via stateless APIs; admin is dynamic and authenticated; customer data lives only in Postgres (or the dev file store).

## Lead data model (`inquiries`)
id, created_at, updated_at, name, email, company, website, industry, service, budget, preferred_contact, discovery_call, availability, message, estimate, status (`new · contacted · discovery · proposal_sent · negotiation · won · lost`), notes, source.
