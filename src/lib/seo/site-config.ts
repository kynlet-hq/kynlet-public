export const siteConfig = {
  name: "Kynlet",
  title: "Kynlet - See What Breaks When a Decision Changes",
  description:
    "Kynlet helps engineering teams trace how changing technical and product decisions affect downstream code, specifications and execution.",
  ogImageAlt: "Kynlet - See what breaks when a decision changes.",
  footerTagline: "See what breaks when a decision changes.",
} as const;

/** External scheduler (Calendly, SavvyCal, etc.); must be absolute URL when set. */
export function getPublicBookingUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  if (!raw) return undefined;
  try {
    const u = new URL(raw);
    if (u.protocol !== "http:" && u.protocol !== "https:") return undefined;
    return u.href;
  } catch {
    return undefined;
  }
}

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
  }
  return "http://localhost:3000";
}

const DEFAULT_FOUNDER_CONTACT_EMAIL = "hello@kynlet.com";

/** Public contact inbox for mailto + success UI. Defaults to hello@kynlet.com. */
export function getFounderContactEmail(): string {
  const v = process.env.NEXT_PUBLIC_FOUNDER_CONTACT_EMAIL?.trim();
  return v || DEFAULT_FOUNDER_CONTACT_EMAIL;
}

/** Privacy inbox; falls back to founder contact when unset. */
export function getPrivacyContactEmail(): string {
  const p = process.env.NEXT_PUBLIC_PRIVACY_CONTACT_EMAIL?.trim();
  if (p) return p;
  return getFounderContactEmail();
}

export function getValidationResponseSlaText(): string {
  const custom = process.env.NEXT_PUBLIC_VALIDATION_RESPONSE_SLA?.trim();
  if (custom) return custom;
  return "We aim to reply within five business days.";
}
