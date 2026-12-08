/**
 * Re-export for consumers that import from `components/analytics/track-event`
 * per PRO-77 structure.
 */
export { trackEvent, initPosthog } from "@/lib/analytics/track-event";
export type { AnalyticsEventName, AnalyticsProperties } from "@/lib/analytics/events";
