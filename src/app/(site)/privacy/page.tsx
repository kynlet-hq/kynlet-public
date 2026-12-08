import type { Metadata } from "next";
import type { ReactElement } from "react";
import { siteConfig, getSiteUrl, getPrivacyContactEmail } from "@/lib/seo/site-config";
import { Container } from "@/components/layout/container";

const canonical = `${getSiteUrl()}/privacy`;

export const metadata: Metadata = {
  title: `Privacy - ${siteConfig.name}`,
  description:
    "How Kynlet handles information on this site and how to reach us with privacy questions.",
  alternates: { canonical },
  openGraph: {
    title: `Privacy - ${siteConfig.name}`,
    description:
      "How Kynlet handles information on this site and how to reach us with privacy questions.",
    url: canonical,
  },
  twitter: {
    title: `Privacy - ${siteConfig.name}`,
    description:
      "How Kynlet handles information on this site and how to reach us with privacy questions.",
  },
};

export default function PrivacyPage(): ReactElement {
  const privacyEmail = getPrivacyContactEmail();

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl space-y-6 text-body text-text-secondary">
        <h1 className="text-subheadline text-text-primary max-md:text-2xl">
          Privacy
        </h1>
        <p>
          Kynlet does not operate a sign-in or account system on this site. If you
          share your email in a form, we use it only to respond to that request and
          related follow-up you expect from a founder-led conversation.
        </p>
        <h2 className="text-section-title text-text-primary">Form submissions</h2>
        <p>
          Contact and waitlist forms are delivered through our transactional email
          provider (Resend) to{" "}
          <span className="text-text-primary">hello@kynlet.com</span> so founders
          can reply from that mailbox. We apply short-lived technical abuse
          controls (rate limiting and duplicate protection) using a Redis provider
          (Upstash). Those controls store hashed identifiers only and do not store
          message bodies. Providers process data under their terms and data
          processing addenda, which may include international processing; contact
          us if you need details.
        </p>
        <h2 className="text-section-title text-text-primary">Analytics</h2>
        <p>
          Analytics are off unless explicitly enabled for a deployment. When
          enabled, this site may use privacy-conscious tools such as PostHog,
          Plausible, and/or Vercel Analytics to understand which pages are useful.
          PostHog may process events in the United States depending on
          configuration. Prefer declining browser tracking where those controls
          exist; ask us if you need a deployment-specific description.
        </p>
        <h2 className="text-section-title text-text-primary">Contact</h2>
        <p>
          Privacy questions:{" "}
          <a
            className="text-accent underline-offset-4 hover:text-text-primary"
            href={`mailto:${privacyEmail}?subject=${encodeURIComponent("Kynlet privacy question")}`}
            aria-label={`Contact us by email at ${privacyEmail} for privacy questions`}
          >
            {privacyEmail}
          </a>
          .
        </p>
      </div>
    </Container>
  );
}
