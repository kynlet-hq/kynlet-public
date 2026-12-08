"use client";

import type { ReactElement } from "react";
import { trackEvent } from "@/lib/analytics/track-event";
import { getPublicBookingUrl } from "@/lib/seo/site-config";

export function CalendarButton({
  prominent = false,
}: {
  /** Larger control for the dedicated booking page. */
  prominent?: boolean;
}): ReactElement | null {
  const url = getPublicBookingUrl();
  if (!url) {
    return null;
  }

  const base =
    "inline-flex items-center justify-center rounded-lg border border-accent bg-surface-raised font-medium text-text-primary transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus";
  const sizing = prominent
    ? "min-h-12 w-full max-w-md px-6 py-3.5 text-base md:min-h-14 md:text-lg"
    : "min-h-11 px-5";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${sizing}`}
      onClick={() =>
        trackEvent("kynlet_landing_calendar_click", { host: new URL(url).host })
      }
    >
      Open booking calendar
    </a>
  );
}
