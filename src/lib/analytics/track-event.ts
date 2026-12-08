"use client";

import type { PostHog } from "posthog-js";
import type { AnalyticsEventName, AnalyticsProperties } from "./events";

let posthogClient: PostHog | null = null;

function analyticsEnabled(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";
}

export async function initPosthog(): Promise<void> {
  if (!analyticsEnabled()) return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return;
  const host =
    process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
  const mod = await import("posthog-js");
  posthogClient = mod.default;
  posthogClient.init(key, {
    api_host: host,
    capture_pageview: false,
    // Privacy defaults until an explicit consent gate ships.
    autocapture: false,
    disable_session_recording: true,
    persistence: "memory",
  });
}

export function trackEvent(
  name: AnalyticsEventName,
  properties?: AnalyticsProperties,
): void {
  const env = process.env.NEXT_PUBLIC_ENVIRONMENT ?? "development";
  const payload = { ...properties, environment: env };

  if (typeof window !== "undefined" && analyticsEnabled()) {
    // Plausible: custom events via window.plausible
    const plausible = (
      window as unknown as { plausible?: (e: string, o?: { props: object }) => void }
    ).plausible;
    if (plausible) {
      try {
        plausible(name, { props: payload as object });
      } catch {
        /* ignore */
      }
    }

    if (posthogClient) {
      try {
        posthogClient.capture(name, payload);
      } catch {
        /* ignore */
      }
    }
  }

  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", name, payload);
  }
}
