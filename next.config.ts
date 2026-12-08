import type { NextConfig } from "next";

/**
 * Marketing surface CSP for www.kynlet.com.
 *
 * Canonical repository: kynlet-hq/kynlet-public (KYN-PUBLIC-CONTACT-003).
 * Allowlist derived from live HTML + source:
 * - Next.js App Router self-hosted chunks/fonts/CSS/media
 * - Optional analytics when NEXT_PUBLIC_ENABLE_ANALYTICS=true:
 *   Plausible (script + connect), PostHog (connect), Vercel Analytics
 *
 * HSTS preload / includeSubDomains omitted pending separate authority.
 */
const marketingCsp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  // Next.js flight/runtime needs 'unsafe-inline'; production bundling may use eval in edge cases.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://plausible.io https://va.vercel-scripts.com",
  [
    "connect-src 'self'",
    "https://plausible.io",
    "https://*.posthog.com",
    "https://us.i.posthog.com",
    "https://eu.i.posthog.com",
    "https://vitals.vercel-insights.com",
    "https://va.vercel-scripts.com",
  ].join(" "),
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  reactStrictMode: true,

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: marketingCsp },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
        ],
      },
    ];
  },
};

export default nextConfig;
