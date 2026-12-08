"use client";

import type { FormEvent, ReactElement } from "react";
import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/track-event";
import { getFounderContactEmail } from "@/lib/seo/site-config";

export function WaitlistForm(): ReactElement {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  function onInvalid(e: FormEvent<HTMLFormElement>) {
    const target = e.target as HTMLElement;
    if (target instanceof HTMLInputElement) {
      trackEvent("kynlet_landing_waitlist_invalid", {
        field: target.name || target.id,
      });
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    setError(null);
    if (!form.checkValidity()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "waitlist",
          email,
          company_url: honeypotRef.current?.value ?? "",
        }),
      });
      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setError(
          payload?.error ||
            "We could not save your interest. Please try again or email us directly.",
        );
        return;
      }

      trackEvent("kynlet_landing_waitlist_submit", {
        email_domain: email.includes("@") ? email.split("@")[1] ?? "" : "",
      });
      setDone(true);
    } catch {
      setError(
        "We could not save your interest. Please try again or email us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <p className="text-sm text-text-secondary" role="status">
        Thanks. We received your interest at {getFounderContactEmail()}. When we
        send an update, it will come from a person on the team, not an automated
        drip.
      </p>
    );
  }

  return (
    <form
      id="waitlist"
      className="relative flex max-w-md min-w-0 flex-col gap-3 sm:flex-row"
      onSubmit={onSubmit}
      onInvalid={onInvalid}
    >
      <div
        className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
        aria-hidden="true"
      >
        <label htmlFor="waitlist-hp-url">Company website</label>
        <input
          ref={honeypotRef}
          id="waitlist-hp-url"
          name="company_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      <label htmlFor="waitlist-email" className="sr-only">
        Work email
      </label>
      <input
        id="waitlist-email"
        name="email"
        type="email"
        required
        maxLength={254}
        autoComplete="email"
        placeholder="you@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="min-h-11 min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-text-primary placeholder:text-text-tertiary focus:border-border-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      />
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-raised px-4 font-medium text-text-primary transition-colors duration-200 hover:border-border-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Get updates"}
      </button>
      {error ? (
        <p className="basis-full text-sm text-red-400" role="alert">
          {error}{" "}
          <a
            className="underline underline-offset-2"
            href={`mailto:${getFounderContactEmail()}`}
          >
            {getFounderContactEmail()}
          </a>
        </p>
      ) : null}
    </form>
  );
}
