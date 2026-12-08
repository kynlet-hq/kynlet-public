import type { ReactElement } from "react";
import { Section } from "@/components/layout/section";
import { Narrative } from "@/components/layout/narrative";
import { howItWorksContent } from "@/content/kynlet/landing-page/how-it-works";

export function HowItWorksSection(): ReactElement {
  return (
    <Section
      id="how-it-works"
      className="scroll-mt-28"
      aria-labelledby="how-it-works-heading"
    >
      <Narrative>
        <h2
          id="how-it-works-heading"
          className="text-section-title text-text-primary"
        >
          {howItWorksContent.title}
        </h2>
        <p className="mt-4 text-body text-text-secondary">
          {howItWorksContent.intro}
        </p>
        <ol className="mt-8 space-y-6">
          {howItWorksContent.steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="label-mono mt-1 text-text-tertiary">
                {index + 1}
              </span>
              <div>
                <h3 className="text-base font-medium text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-1 text-body text-text-secondary">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Narrative>
    </Section>
  );
}
