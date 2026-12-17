/** Remove control characters. Newlines and tabs are kept only when multiline is true. */
export function stripControl(value: string, multiline = false): string {
  const re = multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u2028\u2029\uFEFF]/g : /[\u0000-\u001F\u007F\u200B-\u200F\u2028\u2029\uFEFF]/g;
  return value.replace(re, "");
}

/** Single-line field: strip control chars, collapse whitespace, trim. */
export function cleanLine(value: unknown): string {
  return typeof value === "string" ? stripControl(value).replace(/\s+/g, " ").trim() : "";
}

/** Multi-line field: strip control chars, normalise newlines, limit blank lines, trim. */
export function cleanMultiline(value: unknown): string {
  if (typeof value !== "string") return "";
  return stripControl(value.replace(/\r\n?/g, "\n"), true)
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Normalise a website to an absolute https/http URL, or return null.
 * "example.com" becomes "https://example.com".
 */
export function normalizeWebsite(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  const withProtocol = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const u = new URL(withProtocol);
    if (!["http:", "https:"].includes(u.protocol)) return null;
    if (!u.hostname.includes(".") || u.username || u.password) return null;
    return u.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}
