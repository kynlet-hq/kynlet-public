import {
  CONTACT_KINDS,
  type ContactError,
  type ContactKind,
  type ContactPayload,
} from "./types";
import { sanitizeHeaderValue } from "./sanitize";

export const CONTACT_BODY_LIMIT_BYTES = 16_384;

const LIMITS = {
  name: 200,
  email: 254,
  company: 200,
  context: 5_000,
  company_url: 200,
} as const;

// Reject whitespace and header/list separators that Resend/SMTP treat specially.
const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

function trimStr(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function parseContactBody(raw: unknown):
  | { ok: true; data: ContactPayload; honeypotTriggered: boolean }
  | ContactError {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request body." };
  }

  const body = raw as Record<string, unknown>;
  const kindRaw = typeof body.kind === "string" ? body.kind.trim() : "";
  if (!CONTACT_KINDS.includes(kindRaw as ContactKind)) {
    return { ok: false, error: "Unknown form kind.", fields: { kind: "Invalid" } };
  }
  const kind = kindRaw as ContactKind;

  const email = trimStr(body.email, LIMITS.email).toLowerCase();
  const name = sanitizeHeaderValue(trimStr(body.name, LIMITS.name));
  const company = sanitizeHeaderValue(trimStr(body.company, LIMITS.company));
  const context = trimStr(body.context, LIMITS.context);
  const company_url = trimStr(body.company_url, LIMITS.company_url);

  const fields: NonNullable<ContactError["fields"]> = {};

  if (!email || !EMAIL_RE.test(email) || email.includes("\n") || email.includes("\r")) {
    fields.email = "Enter a valid work email.";
  }

  if (kind === "validation") {
    if (!name) fields.name = "Name is required.";
    if (!context) fields.context = "Context is required.";
  }

  if (Object.keys(fields).length > 0) {
    return { ok: false, error: "Please fix the highlighted fields.", fields };
  }

  return {
    ok: true,
    honeypotTriggered: Boolean(company_url),
    data: {
      kind,
      email,
      ...(name ? { name } : {}),
      ...(company ? { company } : {}),
      ...(context ? { context } : {}),
      ...(company_url ? { company_url } : {}),
    },
  };
}
