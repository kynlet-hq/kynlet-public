import { NextResponse } from "next/server";
import {
  fingerprintDuplicate,
  getAbuseStore,
  isContactDryRunBlockedInProduction,
  requireDurableAbuseStoreInProduction,
} from "@/lib/contact/abuse-store";
import { checkContactRateLimit } from "@/lib/contact/rate-limit";
import { normalizeForFingerprint } from "@/lib/contact/sanitize";
import { sendContactNotification } from "@/lib/contact/send";
import {
  CONTACT_BODY_LIMIT_BYTES,
  parseContactBody,
} from "@/lib/contact/validate";
import { getSiteUrl } from "@/lib/seo/site-config";

export const runtime = "nodejs";

const DUPLICATE_TTL_SEC = 120;

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function allowedOrigins(): Set<string> {
  const origins = new Set<string>();
  try {
    origins.add(new URL(getSiteUrl()).origin);
  } catch {
    /* ignore */
  }
  origins.add("https://kynlet.com");
  origins.add("https://www.kynlet.com");
  // Exact preview host only outside production custom-domain traffic.
  if (process.env.VERCEL_ENV !== "production" && process.env.VERCEL_URL) {
    origins.add(`https://${process.env.VERCEL_URL.replace(/\/$/, "")}`);
  }
  if (process.env.VERCEL_ENV !== "production" && process.env.VERCEL_BRANCH_URL) {
    origins.add(`https://${process.env.VERCEL_BRANCH_URL.replace(/\/$/, "")}`);
  }
  if (process.env.NODE_ENV !== "production") {
    origins.add("http://localhost:3000");
    origins.add("http://127.0.0.1:3000");
  }
  return origins;
}

function originAllowed(request: Request): boolean {
  const origin = request.headers.get("origin");
  // Browsers send Origin on cross-site and same-site POST fetch.
  // Require it in production to reduce non-browser abuse.
  if (!origin) {
    return process.env.NODE_ENV !== "production";
  }
  try {
    return allowedOrigins().has(new URL(origin).origin);
  } catch {
    return false;
  }
}

function contentTypeAllowed(request: Request): boolean {
  const ct = request.headers.get("content-type") || "";
  return ct.toLowerCase().startsWith("application/json");
}

export async function POST(request: Request): Promise<Response> {
  if (!originAllowed(request)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden origin." },
      { status: 403 },
    );
  }

  if (!contentTypeAllowed(request)) {
    return NextResponse.json(
      { ok: false, error: "Unsupported content type." },
      { status: 415 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > CONTACT_BODY_LIMIT_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Payload too large." },
      { status: 413 },
    );
  }

  // Never accept dry-run on Vercel production (silent fake success).
  if (
    process.env.CONTACT_FORM_DRY_RUN === "true" &&
    isContactDryRunBlockedInProduction()
  ) {
    return NextResponse.json(
      { ok: false, error: "Unable to deliver your message right now." },
      { status: 503 },
    );
  }

  // Production fail-closed: durable abuse store required (Claude CONTACT-003).
  const abuseStore = getAbuseStore();
  if (requireDurableAbuseStoreInProduction() && !abuseStore.durable) {
    return NextResponse.json(
      { ok: false, error: "Unable to deliver your message right now." },
      { status: 503 },
    );
  }

  const rate = await checkContactRateLimit(clientKey(request));
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Prefer byte length when available; fall back to UTF-16 length bound.
  const rawBytes = Buffer.byteLength(rawText, "utf8");
  if (
    rawBytes > CONTACT_BODY_LIMIT_BYTES ||
    rawText.length > CONTACT_BODY_LIMIT_BYTES
  ) {
    return NextResponse.json(
      { ok: false, error: "Payload too large." },
      { status: 413 },
    );
  }

  let raw: unknown;
  try {
    raw = JSON.parse(rawText) as unknown;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const parsed = parseContactBody(raw);
  if (!parsed.ok) {
    return NextResponse.json(parsed, { status: 400 });
  }

  // Honeypot filled — pretend success so bots do not learn the check.
  if (parsed.honeypotTriggered) {
    return NextResponse.json({ ok: true });
  }

  const store = getAbuseStore();
  const dupKey = `contact:dup:${fingerprintDuplicate([
    parsed.data.kind,
    parsed.data.email,
    normalizeForFingerprint(parsed.data.name || ""),
    normalizeForFingerprint(parsed.data.company || ""),
    normalizeForFingerprint(parsed.data.context || ""),
  ])}`;

  let acquiredDuplicateLock = false;
  try {
    const dup = await store.setNxWithTtl(dupKey, DUPLICATE_TTL_SEC);
    if (dup === "exists") {
      // Idempotent success for accidental double-clicks — already accepted recently.
      return NextResponse.json({ ok: true, duplicate: true });
    }
    acquiredDuplicateLock = true;
  } catch {
    // Continue without durable duplicate protection if store fails outside production durable mode.
    if (process.env.NODE_ENV === "production" && store.durable) {
      return NextResponse.json(
        { ok: false, error: "Unable to deliver your message right now." },
        { status: 503 },
      );
    }
  }

  const sent = await sendContactNotification(parsed.data);
  if (!sent.ok) {
    // Release duplicate lock so a retry can actually deliver after provider failure.
    if (acquiredDuplicateLock) {
      try {
        await store.del(dupKey);
      } catch {
        /* best-effort */
      }
    }
    return NextResponse.json(
      { ok: false, error: sent.error },
      { status: sent.status },
    );
  }

  return NextResponse.json({ ok: true });
}
