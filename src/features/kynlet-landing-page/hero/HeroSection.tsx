import type { ReactElement } from "react";
import { FounderCta } from "@/components/cta/founder-cta";
import { Section } from "@/components/layout/section";
import { heroContent } from "@/content/kynlet/landing-page/hero";
import { HeroPropagationVisual } from "@/features/kynlet-landing-page/hero/HeroPropagationVisual";
import { HeroWalkthroughVideo } from "@/features/kynlet-landing-page/hero/HeroWalkthroughVideo";

export function HeroSection(): ReactElement {
  return (
    <Section className="pt-12 md:pt-20" aria-labelledby="hero-heading">
      <div className="grid min-w-0 items-stretch gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="mx-auto flex min-h-0 min-w-0 max-w-xl flex-col justify-between gap-8 text-center lg:mx-0 lg:max-w-lg lg:text-left">
          <div>
            <p className="label-mono text-text-tertiary">{heroContent.kicker}</p>
            <h1
              id="hero-heading"
              className="mt-3 text-headline text-text-primary lg:max-w-none"
            >
              {heroContent.headline}
            </h1>
            <p className="mt-6 text-body-lg text-text-secondary">
              {heroContent.description}
            </p>
          </div>
          <div className="flex justify-center lg:justify-start">
            <FounderCta />
          </div>
        </div>
        <div className="flex min-h-0 min-w-0 flex-col justify-end">
          <HeroPropagationVisual />
        </div>
      </div>
      {/* Full combined width of both hero columns (incl. gap); same Container as grid. */}
      <HeroWalkthroughVideo className="mt-10 w-full md:mt-12" />
    </Section>
  );
}
