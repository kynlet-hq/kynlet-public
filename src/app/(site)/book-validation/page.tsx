import type { Metadata } from "next";
import type { ReactElement } from "react";
import { siteConfig, getSiteUrl, getPublicBookingUrl } from "@/lib/seo/site-config";
import { ValidationSessionForm } from "@/components/cta/validation-session-form";
import { Container } from "@/components/layout/container";
import { ctaContent } from "@/content/kynlet/landing-page/ctas";
import { CalendarButton } from "./calendar-button";

const canonical = `${getSiteUrl()}/book-validation`;
const bookingUrl = getPublicBookingUrl();

export const metadata: Metadata = {
  title: `Talk to the founders - ${siteConfig.name}`,
  description: siteConfig.description,
  alternates: { canonical },
  openGraph: {
    title: `Talk to the founders - ${siteConfig.name}`,
    description: siteConfig.description,
    url: canonical,
  },
  twitter: {
    title: `Talk to the founders - ${siteConfig.name}`,
    description: siteConfig.description,
  },
};

export default function BookValidationPage(): ReactElement {
  return (
    <Container className="py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-md flex-col items-center text-center">
        <div className="w-full">
          <p className="label-mono text-text-tertiary">Pre-seed · Product validation</p>
          <h1 className="mt-4 text-subheadline text-text-primary max-md:text-2xl">
            Request a conversation
          </h1>
          <p className="mt-6 text-body text-text-secondary">
            We&apos;re speaking with technical founders and engineering leaders
            about how decisions affect downstream engineering work.
          </p>
        </div>

        {bookingUrl ? (
          <div className="mt-10 flex w-full justify-center px-1 sm:px-0">
            <div className="w-full max-w-md">
              <CalendarButton prominent />
            </div>
          </div>
        ) : null}

        <div
          className={`w-full min-w-0 ${
            bookingUrl ? "mt-12 border-t border-border pt-10" : "mt-10"
          }`}
        >
          {bookingUrl ? (
            <div className="mb-8 w-full">
              <h2 className="text-section-title text-text-primary">
                {ctaContent.bookingContextLabel}
              </h2>
              <p className="mt-2 text-sm text-text-secondary">
                Optional. Use this if you want us to read context before we meet.
              </p>
            </div>
          ) : null}
          <div className="w-full rounded-2xl border border-border bg-surface-raised/40 p-6 text-left shadow-sm md:p-8">
            <ValidationSessionForm />
          </div>
        </div>
      </div>
    </Container>
  );
}
