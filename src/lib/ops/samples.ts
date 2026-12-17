/**
 * Sample inbox for the VYRON Ops demo. All names, companies, addresses and
 * figures are fictional. Email domains use the reserved example.com/.net.
 */
export type SampleEmail = {
  id: string;
  from: string;
  fromEmail: string;
  subject: string;
  received: string;
  preview: string;
  body: string;
  attachment?: { name: string; label: string; text: string };
};

export const sampleEmails: SampleEmail[] = [
  {
    id: "harbor-view",
    from: "Morgan Ellis — Example Realty",
    fromEmail: "m.ellis@example.com",
    subject: "New listing: Harbor View Apartments (12 units)",
    received: "Mon 09:14",
    preview: "Off-market 12-unit multifamily, full financials attached…",
    body: `Hi team,

Sharing an off-market opportunity before it goes public. Summary below, full listing sheet attached.

Property: Harbor View Apartments
Location: 1450 Harbor View Drive, Lakeside (sample address)
Asking price: $2,450,000
Units: 12 (8 x 2BR, 4 x 1BR)
Total monthly rent: $22,800
Advertised cap rate: 6.9%

Let me know if you would like a tour next week.

Best,
Morgan`,
    attachment: {
      name: "harbor-view-listing-sheet.pdf",
      label: "Sample attachment (text layer shown)",
      text: `HARBOR VIEW APARTMENTS — LISTING SHEET
Occupancy: 100% as of last month
Other income (laundry and parking): $6,000 per year
Operating expenses (annual): $102,960
Includes taxes, insurance, utilities, repairs, management (6%)`,
    },
  },
  {
    id: "maple-court",
    from: "Priya Natarajan — Sample Commercial",
    fromEmail: "priya@example.net",
    subject: "Listing: Maple Court Townhomes — 8 doors",
    received: "Mon 08:02",
    preview: "Value-add opportunity, expenses to follow…",
    body: `Hello,

Quick note on a new value-add listing.

Property: Maple Court Townhomes
Location: 22 Maple Court, Riverbend (sample address)
List price: $1.32M
8-unit townhome community
Average rent: $1,650 per unit per month

The seller is still compiling operating expenses and will share them next week.

Regards,
Priya`,
  },
  {
    id: "invoice-4471",
    from: "Northline Maintenance Co.",
    fromEmail: "billing@example.com",
    subject: "Invoice #4471 — HVAC service",
    received: "Fri 16:40",
    preview: "Please find the invoice for HVAC servicing…",
    body: `From: Northline Maintenance Co.
Invoice No: INV-4471
Service: Quarterly HVAC maintenance, Harbor View Apartments
Amount due: $1,840.00
Due date: January 15, 2027
Payment terms: Net 30. Please remit to the account on file.`,
  },
  {
    id: "viewing",
    from: "Alex Romero",
    fromEmail: "alex.romero@example.com",
    subject: "Re: viewing on Thursday",
    received: "Fri 11:05",
    preview: "Thursday afternoon works for me…",
    body: `Hi,

Thursday afternoon works for me for the viewing. Could we schedule it for 3 pm? If not, I am also available on Friday morning.

Thanks,
Alex`,
  },
];

export function emailToText(e: SampleEmail) {
  const parts = [`Subject: ${e.subject}`, `From: ${e.from} <${e.fromEmail}>`, "", e.body];
  if (e.attachment) parts.push("", `[Attachment: ${e.attachment.name}]`, e.attachment.text);
  return parts.join("\n");
}
