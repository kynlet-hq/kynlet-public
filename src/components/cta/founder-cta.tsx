"use client";

import type { ReactElement } from "react";
import { ctaContent } from "@/content/kynlet/landing-page/ctas";
import { trackEvent } from "@/lib/analytics/track-event";

const primaryButtonClass =
  "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-accent bg-surface-raised px-6 py-3 text-center text-base font-medium text-text-primary transition-colors duration-200 ease-in-out hover:border-border-hover hover:bg-[#1a1f28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const secondaryButtonClass =
  "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-background px-6 py-3 text-center text-base font-medium text-text-primary transition-colors duration-200 ease-in-out hover:border-border-hover hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function FounderCta(): ReactElement {
  return (
    <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:justify-start">
      <a
        href={ctaContent.watchDemo.href}
        className={primaryButtonClass}
        onClick={() =>
          trackEvent("kynlet_landing_hero_cta_click", {
            href: ctaContent.watchDemo.href,
            cta: "watch_demo",
          })
        }
      >
        {ctaContent.watchDemo.label}
      </a>
      <a
        href={ctaContent.talkToFounders.href}
        className={secondaryButtonClass}
        onClick={() =>
          trackEvent("kynlet_landing_hero_cta_click", {
            href: ctaContent.talkToFounders.href,
            cta: "talk_to_founders",
          })
        }
      >
        {ctaContent.talkToFounders.label}
      </a>
      <a
        href={ctaContent.downloadOverview.href}
        download={ctaContent.downloadOverview.download}
        className={secondaryButtonClass}
        onClick={() =>
          trackEvent("kynlet_landing_hero_cta_click", {
            href: ctaContent.downloadOverview.href,
            cta: "download_overview",
          })
        }
      >
        {ctaContent.downloadOverview.label}
      </a>
    </div>
  );
}
