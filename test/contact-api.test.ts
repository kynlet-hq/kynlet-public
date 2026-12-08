import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../src/app/api/contact/route";
import { resetMemoryAbuseStoreForTests } from "../src/lib/contact/abuse-store";

function jsonRequest(
  body: unknown,
  init?: {
    origin?: string | null;
    contentType?: string | null;
    contentLength?: string;
  },
): Request {
  const headers = new Headers();
  if (init?.contentType !== null) {
    headers.set("content-type", init?.contentType ?? "application/json");
  }
  if (init?.origin !== null && init?.origin !== undefined) {
    headers.set("origin", init.origin);
  } else if (init?.origin === undefined) {
    headers.set("origin", "http://localhost:3000");
  }
  if (init?.contentLength) {
    headers.set("content-length", init.contentLength);
  }
  const payload = typeof body === "string" ? body : JSON.stringify(body);
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers,
    body: payload,
  });
}

const validValidation = {
  kind: "validation",
  name: "Alex Founder",
  email: "alex@example.com",
  company: "Example Co",
  context: "Decision drift across specs and tickets.",
  company_url: "",
};

describe("POST /api/contact", () => {
  const envSnapshot = { ...process.env };

  beforeEach(() => {
    resetMemoryAbuseStoreForTests();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "http://localhost:3000");
    vi.stubEnv("CONTACT_FORM_DRY_RUN", "true");
    delete process.env.RESEND_API_KEY;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    for (const [key, value] of Object.entries(envSnapshot)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  it("accepts a valid validation submission (dry run)", async () => {
    const res = await POST(jsonRequest(validValidation));
    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toMatchObject({ ok: true });
  });

  it("rejects invalid email", async () => {
    const res = await POST(
      jsonRequest({ ...validValidation, email: "not-an-email" }),
    );
    expect(res.status).toBe(400);
  });

  it("rejects missing required fields", async () => {
    const res = await POST(
      jsonRequest({ kind: "validation", email: "alex@example.com" }),
    );
    expect(res.status).toBe(400);
  });

  it("rejects oversized content-length", async () => {
    const res = await POST(
      jsonRequest(validValidation, { contentLength: "999999" }),
    );
    expect(res.status).toBe(413);
  });

  it("rejects invalid origin in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://kynlet.com");
    const res = await POST(
      jsonRequest(validValidation, { origin: "https://evil.example" }),
    );
    expect(res.status).toBe(403);
  });

  it("rejects missing origin in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://kynlet.com");
    const res = await POST(jsonRequest(validValidation, { origin: null }));
    expect(res.status).toBe(403);
  });

  it("honeypot returns fake success without delivery", async () => {
    process.env.CONTACT_FORM_DRY_RUN = "false";
    delete process.env.RESEND_API_KEY;
    const res = await POST(
      jsonRequest({ ...validValidation, company_url: "https://spam.test" }),
    );
    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toEqual({ ok: true });
  });

  it("enforces rate limiting", async () => {
    for (let i = 0; i < 5; i += 1) {
      const ok = await POST(
        jsonRequest({
          ...validValidation,
          email: `user${i}@example.com`,
          context: `context ${i}`,
        }),
      );
      expect(ok.status).toBe(200);
    }
    const blocked = await POST(
      jsonRequest({
        ...validValidation,
        email: "blocked@example.com",
        context: "extra",
      }),
    );
    expect(blocked.status).toBe(429);
  });

  it("treats duplicate submissions as idempotent success", async () => {
    const first = await POST(jsonRequest(validValidation));
    expect(first.status).toBe(200);
    const second = await POST(jsonRequest(validValidation));
    expect(second.status).toBe(200);
    await expect(second.json()).resolves.toMatchObject({
      ok: true,
      duplicate: true,
    });
  });

  it("fails closed when delivery is not configured", async () => {
    process.env.CONTACT_FORM_DRY_RUN = "false";
    delete process.env.RESEND_API_KEY;
    const res = await POST(
      jsonRequest({
        ...validValidation,
        email: "nocfg@example.com",
        context: "unique missing key case",
      }),
    );
    expect(res.status).toBe(503);
  });

  it("fails closed in production without durable Upstash", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://kynlet.com");
    vi.stubEnv("CONTACT_FORM_DRY_RUN", "true");
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    delete process.env.CONTACT_ALLOW_MEMORY_ABUSE_STORE;
    const res = await POST(
      jsonRequest(
        {
          ...validValidation,
          email: "nodurable@example.com",
          context: "missing upstash production case",
        },
        { origin: "https://kynlet.com" },
      ),
    );
    expect(res.status).toBe(503);
  });

  it("ignores CONTACT_ALLOW_MEMORY_ABUSE_STORE in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://kynlet.com");
    vi.stubEnv("CONTACT_FORM_DRY_RUN", "true");
    vi.stubEnv("CONTACT_ALLOW_MEMORY_ABUSE_STORE", "true");
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    const res = await POST(
      jsonRequest(
        {
          ...validValidation,
          email: "bypass@example.com",
          context: "memory bypass must fail closed",
        },
        { origin: "https://kynlet.com" },
      ),
    );
    expect(res.status).toBe(503);
  });
  it("allows memory store on Vercel preview without Upstash", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://kynlet.com");
    vi.stubEnv("CONTACT_FORM_DRY_RUN", "true");
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    const res = await POST(
      jsonRequest(
        {
          ...validValidation,
          email: "preview@example.com",
          context: "preview memory path",
        },
        { origin: "https://kynlet.com" },
      ),
    );
    expect(res.status).toBe(200);
  });


  it("maps provider rejection to 502", async () => {
    process.env.CONTACT_FORM_DRY_RUN = "false";
    process.env.RESEND_API_KEY = "re_test_key";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("nope", { status: 401 })),
    );
    const res = await POST(
      jsonRequest({
        ...validValidation,
        email: "provider-reject@example.com",
        context: "provider reject case",
      }),
    );
    expect(res.status).toBe(502);
  });

  it("releases duplicate lock after provider rejection so retry can deliver", async () => {
    process.env.CONTACT_FORM_DRY_RUN = "false";
    process.env.RESEND_API_KEY = "re_test_key";
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response("nope", { status: 401 }))
      .mockResolvedValueOnce(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const payload = {
      ...validValidation,
      email: "retry-after-fail@example.com",
      context: "duplicate release after fail",
    };
    const first = await POST(jsonRequest(payload));
    expect(first.status).toBe(502);
    const second = await POST(jsonRequest(payload));
    expect(second.status).toBe(200);
    await expect(second.json()).resolves.toEqual({ ok: true });
  });

  it("blocks CONTACT_FORM_DRY_RUN on Vercel production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://kynlet.com");
    vi.stubEnv("CONTACT_FORM_DRY_RUN", "true");
    process.env.UPSTASH_REDIS_REST_URL = "https://example-upstash.test";
    process.env.UPSTASH_REDIS_REST_TOKEN = "test-token";
    // Upstash pipeline responses for rate-limit + duplicate lock.
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        new Response(JSON.stringify([{ result: 1 }, { result: 1 }]), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
      ),
    );
    const res = await POST(
      jsonRequest(
        {
          ...validValidation,
          email: "dryrun-prod@example.com",
          context: "dry run blocked in vercel production",
        },
        { origin: "https://kynlet.com" },
      ),
    );
    expect(res.status).toBe(503);
  });

  it("fails closed when Upstash returns command errors", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://kynlet.com");
    vi.stubEnv("CONTACT_FORM_DRY_RUN", "false");
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.UPSTASH_REDIS_REST_URL = "https://example-upstash.test";
    process.env.UPSTASH_REDIS_REST_TOKEN = "test-token";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        new Response(JSON.stringify([{ error: "WRONGTYPE" }]), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
      ),
    );
    const res = await POST(
      jsonRequest(
        {
          ...validValidation,
          email: "upstash-error@example.com",
          context: "upstash pipeline error case",
        },
        { origin: "https://kynlet.com" },
      ),
    );
    // Rate-limit catch fails closed → 429, or durable path 503. Either is closed.
    expect([429, 503]).toContain(res.status);
  });

  it("maps provider timeout to 504", async () => {
    process.env.CONTACT_FORM_DRY_RUN = "false";
    process.env.RESEND_API_KEY = "re_test_key";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new DOMException("Aborted", "AbortError");
      }),
    );
    const res = await POST(
      jsonRequest({
        ...validValidation,
        email: "timeout@example.com",
        context: "timeout case",
      }),
    );
    expect(res.status).toBe(504);
  });

  it("rejects non-json content type", async () => {
    const res = await POST(
      jsonRequest(validValidation, { contentType: "text/plain" }),
    );
    expect(res.status).toBe(415);
  });

  it("accepts waitlist with email only", async () => {
    const res = await POST(
      jsonRequest({ kind: "waitlist", email: "ops@example.com" }),
    );
    expect(res.status).toBe(200);
  });

  it("strips header injection from name used in subject path", async () => {
    process.env.CONTACT_FORM_DRY_RUN = "false";
    process.env.RESEND_API_KEY = "re_test_key";
    const fetchMock = vi.fn(
      async (_url: string | URL | Request, init?: RequestInit) => {
        void _url;
        void init;
        return new Response("{}", { status: 200 });
      },
    );
    vi.stubGlobal("fetch", fetchMock);
    const res = await POST(
      jsonRequest({
        ...validValidation,
        name: "Alex\r\nBcc: evil@example.com",
        email: "inject@example.com",
        context: "header injection case",
      }),
    );
    expect(res.status).toBe(200);
    const call = fetchMock.mock.calls[0];
    const init = call?.[1] as RequestInit | undefined;
    const body = JSON.parse(String(init?.body ?? "{}")) as { subject: string };
    // Injection requires CR/LF to start a new header; those must be removed.
    expect(body.subject).not.toMatch(/\r|\n/);
    expect(body.subject.split("\n")).toHaveLength(1);
  });
});
