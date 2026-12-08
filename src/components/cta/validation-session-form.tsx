"use client";

import type { FormEvent, ReactElement } from "react";
import { useRef, useState } from "react";
import {
  getFounderContactEmail,
  getValidationResponseSlaText,
} from "@/lib/seo/site-config";
import { trackEvent } from "@/lib/analytics/track-event";

const initial = { name: "", email: "", company: "", context: "" };

function ValidationSuccessMessage(): ReactElement {
  const email = getFounderContactEmail();
  const sla = getValidationResponseSlaText();

  return (
    <div
      className="max-w-xl space-y-4 rounded-lg border border-border bg-surface-raised p-5 text-body text-text-secondary"
      role="status"
      aria-live="polite"
    >
      <p className="font-medium text-text-primary">Request received</p>
      <p>
        Your message was delivered to our founder inbox for this validation
        program. This is not an automated calendar confirmation.
      </p>
      <p>
        <strong>Follow-up is manual.</strong> A founder reads what you sent and
        replies personally.
      </p>
      <p>
        <strong>Expected response time:</strong> {sla}
      </p>
      <p>
        <strong>Contact:</strong>{" "}
        <a
          className="text-accent underline-offset-4 hover:text-text-primary"
          href={`mailto:${email}?subject=${encodeURIComponent("Kynlet validation follow-up")}`}
          aria-label={`Contact us by email at ${email}`}
        >
          {email}
        </a>
        . If timing is tight, a short note there is fastest.
      </p>
    </div>
  );
}

export function ValidationSessionForm({
  compact = false,
}: {
  compact?: boolean;
}): ReactElement {
  const [values, setValues] = useState(initial);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  function onFocusStart() {
    if (!started) {
      setStarted(true);
      trackEvent("kynlet_landing_validation_form_start", { compact });
    }
  }

  function onInvalid(e: FormEvent<HTMLFormElement>) {
    const target = e.target as HTMLElement;
    if (
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement
    ) {
      trackEvent("kynlet_landing_validation_form_invalid", {
        field: target.name || target.id,
        compact,
      });
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setError(null);
    if (!form.checkValidity()) {
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "validation",
          name: values.name,
          email: values.email,
          company: values.company,
          context: values.context,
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
            "We could not send your request. Please try again or email us directly.",
        );
        return;
      }

      trackEvent("kynlet_landing_validation_form_submit", {
        has_company: Boolean(values.company),
        compact,
      });
      setDone(true);
      setValues(initial);
    } catch {
      setError(
        "We could not send your request. Please try again or email us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return <ValidationSuccessMessage />;
  }

  return (
    <form
      className="relative flex w-full flex-col gap-4"
      onSubmit={onSubmit}
      onFocus={onFocusStart}
      onInvalid={onInvalid}
    >
      <div
        className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
        aria-hidden="true"
      >
        <label htmlFor="vs-hp-url">Company website</label>
        <input
          ref={honeypotRef}
          id="vs-hp-url"
          name="company_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="vs-name" className="label-mono text-text-tertiary">
            Name
          </label>
          <input
            id="vs-name"
            name="name"
            required
            maxLength={200}
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            className="mt-1 w-full min-w-0 rounded-lg border border-border bg-surface px-3 py-2 text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="vs-email" className="label-mono text-text-tertiary">
            Work email
          </label>
          <input
            id="vs-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            className="mt-1 w-full min-w-0 rounded-lg border border-border bg-surface px-3 py-2 text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
        </div>
      </div>
      {!compact ? (
        <div className="min-w-0">
          <label htmlFor="vs-company" className="label-mono text-text-tertiary">
            Company / team
          </label>
          <input
            id="vs-company"
            name="company"
            maxLength={200}
            value={values.company}
            onChange={(e) =>
              setValues((v) => ({ ...v, company: e.target.value }))
            }
            className="mt-1 w-full min-w-0 rounded-lg border border-border bg-surface px-3 py-2 text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          />
        </div>
      ) : null}
      <div className="min-w-0">
        <label htmlFor="vs-context" className="label-mono text-text-tertiary">
          What coordination break prompted you to reach out?
        </label>
        <textarea
          id="vs-context"
          name="context"
          required
          maxLength={5000}
          rows={compact ? 3 : 5}
          value={values.context}
          onChange={(e) =>
            setValues((v) => ({ ...v, context: e.target.value }))
          }
          className="mt-1 w-full min-w-0 rounded-lg border border-border bg-surface px-3 py-2 text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        />
      </div>
      <p className="text-xs text-text-tertiary">All fields required.</p>
      {error ? (
        <p className="text-sm text-red-400" role="alert">
          {error}{" "}
          <a
            className="underline underline-offset-2"
            href={`mailto:${getFounderContactEmail()}?subject=${encodeURIComponent("Kynlet validation request")}`}
          >
            {getFounderContactEmail()}
          </a>
        </p>
      ) : null}
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-accent bg-surface-raised px-6 font-medium text-text-primary transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Request a conversation"}
      </button>
    </form>
  );
}
