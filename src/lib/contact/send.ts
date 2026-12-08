import type { ContactPayload } from "./types";
import { sanitizeHeaderValue } from "./sanitize";

const DEFAULT_TO = "hello@kynlet.com";
/** Proposed until notify.kynlet.com is verified in Resend DNS. */
const DEFAULT_FROM = "Kynlet Website <contact@notify.kynlet.com>";
const PROVIDER_TIMEOUT_MS = 8_000;

export function getContactInboxEmail(): string {
  const configured =
    process.env.CONTACT_TO_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_FOUNDER_CONTACT_EMAIL?.trim();
  return configured || DEFAULT_TO;
}

function getContactFromEmail(): string {
  return (
    process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM
  );
}

function buildSubject(data: ContactPayload): string {
  if (data.kind === "waitlist") {
    return "Kynlet waitlist signup";
  }
  const who = sanitizeHeaderValue(data.name?.trim() || "someone");
  const company = sanitizeHeaderValue(data.company?.trim() || "");
  return company
    ? `Kynlet conversation request — ${who} (${company})`
    : `Kynlet conversation request — ${who}`;
}

function buildTextBody(data: ContactPayload): string {
  // Plain-text only — visitor content is never interpreted as HTML.
  const lines = [`Kind: ${data.kind}`, `Email: ${data.email}`];
  if (data.name) lines.push(`Name: ${data.name}`);
  if (data.company) lines.push(`Company: ${data.company}`);
  if (data.context) {
    lines.push("", "Context:", data.context);
  }
  lines.push("", `Submitted at: ${new Date().toISOString()}`);
  return lines.join("\n");
}

export type SendContactResult =
  | { ok: true; dryRun?: boolean }
  | { ok: false; error: string; status: number };

/**
 * Delivers a contact notification via Resend.
 * Production fails closed without RESEND_API_KEY.
 * Set CONTACT_FORM_DRY_RUN=true for local/e2e without sending mail.
 * FROM is always server-configured — never visitor-supplied.
 */
export async function sendContactNotification(
  data: ContactPayload,
): Promise<SendContactResult> {
  // Vercel production must never silently accept without sending.
  if (
    process.env.CONTACT_FORM_DRY_RUN === "true" &&
    process.env.VERCEL_ENV === "production"
  ) {
    return {
      ok: false,
      error: "Contact delivery is not configured.",
      status: 503,
    };
  }

  if (process.env.CONTACT_FORM_DRY_RUN === "true") {
    return { ok: true, dryRun: true };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      ok: false,
      error: "Contact delivery is not configured.",
      status: 503,
    };
  }

  const to = getContactInboxEmail();
  const from = getContactFromEmail();
  const replyTo = sanitizeHeaderValue(data.email);

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: replyTo,
        subject: buildSubject(data),
        text: buildTextBody(data),
      }),
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    });
  } catch {
    return {
      ok: false,
      error: "Unable to deliver your message right now.",
      status: 504,
    };
  }

  if (!response.ok) {
    return {
      ok: false,
      error: "Unable to deliver your message right now.",
      status: 502,
    };
  }

  return { ok: true };
}
