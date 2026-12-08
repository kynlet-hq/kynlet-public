"use client";

import type { ReactElement, ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { initPosthog, trackEvent } from "@/lib/analytics/track-event";
import type { AnalyticsEventName } from "@/lib/analytics/events";

function captureUtmAndReferral(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach(
    (k) => {
      const v = params.get(k);
      if (v) utm[k] = v;
    },
  );
  if (Object.keys(utm).length) {
    trackEvent("kynlet_landing_utm", utm as Record<string, string>);
  }
  const ref = document.referrer;
  if (ref) {
    trackEvent("kynlet_landing_referrer", { referrer: ref });
  }
}

function ScrollDepthTracker(): null {
  const fired = useRef<Set<AnalyticsEventName>>(new Set());

  useEffect(() => {
    const milestones: Array<{ pct: number; event: AnalyticsEventName }> = [
      { pct: 0.25, event: "kynlet_landing_scroll_25" },
      { pct: 0.5, event: "kynlet_landing_scroll_50" },
      { pct: 0.75, event: "kynlet_landing_scroll_75" },
      { pct: 1, event: "kynlet_landing_scroll_100" },
    ];

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) return;
      const ratio = doc.scrollTop / max;
      milestones.forEach(({ pct, event }) => {
        if (ratio >= pct - 0.02 && !fired.current.has(event)) {
          fired.current.add(event);
          trackEvent(event, { path: window.location.pathname });
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}

export function AnalyticsProvider({
  children,
}: {
  children: ReactNode;
}): ReactElement {
  useEffect(() => {
    void initPosthog();
    captureUtmAndReferral();
    trackEvent("kynlet_landing_page_open", {
      path:
        typeof window !== "undefined" ? window.location.pathname : "/",
    });
  }, []);

  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const enable = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";

  return (
    <>
      {enable && plausibleDomain ? (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.tagged-events.js"
          strategy="afterInteractive"
        />
      ) : null}
      {enable ? <Analytics /> : null}
      <ScrollDepthTracker />
      {children}
    </>
  );
}
