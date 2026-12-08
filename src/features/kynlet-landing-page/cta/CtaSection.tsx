import type { ReactElement } from "react";
import { Section } from "@/components/layout/section";
import { ValidationSessionForm } from "@/components/cta/validation-session-form";
import { WaitlistForm } from "@/components/cta/waitlist-form";
import { ctaContent } from "@/content/kynlet/landing-page/ctas";

export function CtaSection(): ReactElement {
  return (
    <Section id="contact" className="scroll-mt-28" aria-labelledby="cta-heading">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <h2
          id="cta-heading"
          className="text-section-title text-text-primary max-md:text-2xl"
        >
          {ctaContent.contact.heading}
        </h2>
        <p className="mt-4 text-body text-text-secondary">
          {ctaContent.contact.description}
        </p>
      </div>
      <div className="mx-auto mt-8 w-full max-w-md md:max-w-lg md:mt-9">
        <div className="rounded-2xl border border-border bg-surface-raised/60 p-6 shadow-sm md:p-8">
          <ValidationSessionForm compact />
        </div>
      </div>
      <div className="mx-auto mt-11 max-w-md text-center md:mt-12">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-text-tertiary">
          {ctaContent.newsletter.heading}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {ctaContent.newsletter.description}
        </p>
        <div className="mt-5 flex justify-center">
          <WaitlistForm />
        </div>
      </div>
    </Section>
  );
}
