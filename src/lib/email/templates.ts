import { budgetOptions, labelFor, serviceOptions, timelineOptions } from "@/lib/validation/contact";

export type LeadEmailData = {
  fullName: string;
  email: string;
  company: string;
  website: string | null;
  country: string;
  service: string;
  budget: string | null;
  timeline: string | null;
  description: string;
  reference: string;
};

/** Escape text for safe inclusion in HTML email bodies. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Remove characters that could break an email header. */
export function safeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").slice(0, 150);
}

const shell = (title: string, inner: string) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;background:#f3f4f7;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0b1020">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td style="background:#070a12;padding:24px 32px;color:#f4f7ff;font-size:15px;letter-spacing:.18em;font-weight:600">VYRON</td></tr>
<tr><td style="padding:32px">${inner}</td></tr>
</table></td></tr></table></body></html>`;

function rows(data: LeadEmailData): [string, string][] {
  return [
    ["Name", data.fullName],
    ["Email", data.email],
    ["Company", data.company],
    ["Website", data.website ?? "Not provided"],
    ["Country", data.country],
    ["Service", labelFor(serviceOptions, data.service)],
    ["Budget", labelFor(budgetOptions, data.budget)],
    ["Timeline", labelFor(timelineOptions, data.timeline)],
    ["Reference", data.reference],
  ];
}

/** Internal notification to the company inbox. */
export function leadNotificationEmail(data: LeadEmailData, adminUrl: string) {
  const subject = safeHeader(`New enquiry: ${data.company} (${labelFor(serviceOptions, data.service)})`);
  const table = rows(data)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#4a5468;font-size:13px;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td><td style="padding:6px 0;font-size:14px">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  const html = shell(
    subject,
    `<h1 style="font-size:20px;margin:0 0 16px">New project enquiry</h1>
<table role="presentation" cellpadding="0" cellspacing="0">${table}</table>
<h2 style="font-size:14px;margin:24px 0 8px;color:#4a5468">Description</h2>
<p style="white-space:pre-wrap;font-size:14px;line-height:1.6;margin:0">${escapeHtml(data.description)}</p>
<p style="margin:28px 0 0"><a href="${escapeHtml(adminUrl)}" style="background:#3a5ef0;color:#fff;text-decoration:none;padding:10px 16px;border-radius:6px;font-size:14px">Open in admin</a></p>`,
  );
  const text = `New project enquiry\n\n${rows(data)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")}\n\nDescription:\n${data.description}\n\nOpen in admin: ${adminUrl}\n`;
  return { subject, html, text };
}

/** Acknowledgement to the visitor. Sent only when email delivery is configured. */
export function leadAcknowledgementEmail(data: LeadEmailData) {
  const firstName = data.fullName.split(" ")[0] ?? data.fullName;
  const subject = "We received your enquiry | VYRON";
  const html = shell(
    subject,
    `<p style="font-size:15px;line-height:1.6;margin:0 0 16px">Hi ${escapeHtml(firstName)},</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 16px">Thank you for telling us what you're trying to build. Your enquiry about <strong>${escapeHtml(
      labelFor(serviceOptions, data.service),
    )}</strong> for ${escapeHtml(data.company)} has been received.</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 16px">We read every enquiry personally and will reply by email. If anything changes in the meantime, simply reply to this message.</p>
<p style="font-size:13px;color:#4a5468;margin:24px 0 0">Reference: ${escapeHtml(data.reference)}</p>`,
  );
  const text = `Hi ${firstName},\n\nThank you for telling us what you're trying to build. Your enquiry about ${labelFor(
    serviceOptions,
    data.service,
  )} for ${data.company} has been received.\n\nWe read every enquiry personally and will reply by email.\n\nReference: ${data.reference}\n\nVYRON`;
  return { subject, html, text };
}
