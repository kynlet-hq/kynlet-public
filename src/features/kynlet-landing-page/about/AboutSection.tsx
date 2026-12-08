import type { ReactElement } from "react";
import { Section } from "@/components/layout/section";
import { Narrative } from "@/components/layout/narrative";
import { aboutContent } from "@/content/kynlet/landing-page/validation-stage";

export function AboutSection(): ReactElement {
  return (
    <Section id="about" className="scroll-mt-28" aria-labelledby="about-heading">
      <Narrative>
        <h2 id="about-heading" className="text-section-title text-text-primary">
          {aboutContent.title}
        </h2>
        <div className="mt-5 space-y-4 text-body text-text-secondary">
          {aboutContent.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Narrative>
    </Section>
  );
}
