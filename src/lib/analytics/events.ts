/**
 * Analytics event contract (PRO-77).
 * Convention: `kynlet_landing_<snake_case>` (product-scoped, lowercase, Plausible-safe).
 * Implementations: PostHog, Plausible (tagged events), Vercel Analytics (pageviews only).
 */

export const ANALYTICS_EVENTS = [
  "kynlet_landing_page_open",
  "kynlet_landing_hero_cta_click",
  "kynlet_landing_validation_form_start",
  "kynlet_landing_validation_form_submit",
  "kynlet_landing_validation_form_invalid",
  "kynlet_landing_waitlist_submit",
  "kynlet_landing_waitlist_invalid",
  "kynlet_landing_contact_submit",
  "kynlet_landing_calendar_click",
  "kynlet_landing_scroll_25",
  "kynlet_landing_scroll_50",
  "kynlet_landing_scroll_75",
  "kynlet_landing_scroll_100",
  "kynlet_landing_graph_interact",
  "kynlet_landing_referrer",
  "kynlet_landing_utm",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number];

export type AnalyticsProperties = Record<
  string,
  string | number | boolean | null | undefined
>;
