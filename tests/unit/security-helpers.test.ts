import { describe, expect, it } from "vitest";
import { escapeHtml, leadNotificationEmail, safeHeader } from "@/lib/email/templates";
import { csvCell, escapeSearch, parseLeadFilters, toCsv } from "@/lib/admin/leads";
import { safeUrl } from "@/components/ui/Markdown";

describe("email escaping", () => {
  it("escapes HTML special characters", () => {
    expect(escapeHtml(`<img src=x onerror="alert('x')">&`)).toBe("&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;&amp;");
  });
  it("removes line breaks from header values", () => {
    expect(safeHeader("Hello\r\nBcc: attacker@example.com")).not.toMatch(/[\r\n]/);
  });
  it("never puts raw visitor input into the notification HTML", () => {
    const mail = leadNotificationEmail(
      {
        fullName: "<script>alert(1)</script>",
        email: "a@example.com",
        company: "Acme",
        website: null,
        country: "UK",
        service: "other",
        budget: null,
        timeline: null,
        description: "<b>bold</b>",
        reference: "ABCD1234",
      },
      "https://example.com/admin/leads/1",
    );
    expect(mail.html).not.toContain("<script>");
    expect(mail.html).not.toContain("<b>bold</b>");
  });
});

describe("CSV export", () => {
  it("neutralises spreadsheet formulas", () => {
    expect(csvCell("=HYPERLINK(\"http://x\")")).toBe(`"'=HYPERLINK(""http://x"")"`);
    expect(csvCell("+1")).toBe("'+1");
    expect(csvCell("@SUM(A1)")).toBe("'@SUM(A1)");
  });
  it("quotes commas, quotes and newlines", () => {
    expect(csvCell('a,"b"\nc')).toBe('"a,""b""\nc"');
    expect(toCsv(["h"], [[null]])).toBe("h\r\n\r\n");
  });
});

describe("lead filters", () => {
  it("falls back to safe defaults for unknown values", () => {
    expect(parseLeadFilters({ status: "drop table", sort: "evil" })).toEqual({ q: "", status: "all", sort: "newest", archived: false });
  });
  it("escapes PostgREST filter syntax in search", () => {
    expect(escapeSearch("a%b_c,d(e)")).toBe("a\\%b\\_c d e ");
  });
});

describe("markdown links", () => {
  it("blocks script URLs and allows safe ones", () => {
    expect(safeUrl("javascript:alert(1)")).not.toMatch(/^javascript/i);
    expect(safeUrl("data:text/html,x")).not.toMatch(/^data/i);
    expect(safeUrl("https://example.com")).toBe("https://example.com");
    expect(safeUrl("/contact")).toBe("/contact");
  });
});
