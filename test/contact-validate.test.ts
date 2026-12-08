import { describe, expect, it } from "vitest";
import { parseContactBody } from "../src/lib/contact/validate";
import { sanitizeHeaderValue } from "../src/lib/contact/sanitize";
import { getFounderContactEmail } from "../src/lib/seo/site-config";

describe("parseContactBody", () => {
  it("accepts a valid validation payload", () => {
    const result = parseContactBody({
      kind: "validation",
      name: "Alex",
      email: "alex@example.com",
      company: "Example Co",
      context: "Decision drift across specs.",
      company_url: "",
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.honeypotTriggered).toBe(false);
      expect(result.data.email).toBe("alex@example.com");
    }
  });

  it("accepts waitlist with email only", () => {
    const result = parseContactBody({
      kind: "waitlist",
      email: "ops@example.com",
    });
    expect(result.ok).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = parseContactBody({
      kind: "waitlist",
      email: "not-an-email",
    });
    expect(result.ok).toBe(false);
  });

  it("flags honeypot when company_url is filled", () => {
    const result = parseContactBody({
      kind: "waitlist",
      email: "ops@example.com",
      company_url: "https://spam.example",
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.honeypotTriggered).toBe(true);
    }
  });

  it("requires context for validation", () => {
    const result = parseContactBody({
      kind: "validation",
      name: "Alex",
      email: "alex@example.com",
      context: "",
    });
    expect(result.ok).toBe(false);
  });
});

describe("sanitizeHeaderValue", () => {
  it("removes CR/LF sequences", () => {
    expect(sanitizeHeaderValue("a\r\nBcc: x@y.z")).toBe("a Bcc: x@y.z");
  });
});

describe("getFounderContactEmail", () => {
  it("defaults to hello@kynlet.com", () => {
    const previous = process.env.NEXT_PUBLIC_FOUNDER_CONTACT_EMAIL;
    delete process.env.NEXT_PUBLIC_FOUNDER_CONTACT_EMAIL;
    expect(getFounderContactEmail()).toBe("hello@kynlet.com");
    if (previous === undefined) {
      delete process.env.NEXT_PUBLIC_FOUNDER_CONTACT_EMAIL;
    } else {
      process.env.NEXT_PUBLIC_FOUNDER_CONTACT_EMAIL = previous;
    }
  });
});

describe("analytics privacy contract", () => {
  it("waitlist submit properties must not include full email", async () => {
    const { readFile } = await import("node:fs/promises");
    const { join } = await import("node:path");
    const src = await readFile(
      join(process.cwd(), "src/components/cta/waitlist-form.tsx"),
      "utf8",
    );
    expect(src).toMatch(/email_domain/);
    expect(src).not.toMatch(/trackEvent\(\s*"[^"]+",\s*\{[^}]*\bemail:/);
  });
});
