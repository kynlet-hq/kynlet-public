export const CONTACT_KINDS = ["validation", "waitlist"] as const;

export type ContactKind = (typeof CONTACT_KINDS)[number];

export type ContactPayload = {
  kind: ContactKind;
  name?: string;
  email: string;
  company?: string;
  context?: string;
  /** Honeypot — must be empty for humans. */
  company_url?: string;
};

export type ContactSuccess = { ok: true };
export type ContactError = {
  ok: false;
  error: string;
  fields?: Partial<Record<keyof ContactPayload, string>>;
};
