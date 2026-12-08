/** Strip CR/LF and control chars that enable email header injection. */
export function sanitizeHeaderValue(value: string): string {
  return value
    .replace(/[\r\n\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Collapse whitespace for duplicate fingerprinting without storing raw text. */
export function normalizeForFingerprint(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}
