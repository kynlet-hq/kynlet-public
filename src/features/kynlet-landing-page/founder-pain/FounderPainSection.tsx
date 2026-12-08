import type { ReactElement } from "react";
import { Section } from "@/components/layout/section";
import { Narrative } from "@/components/layout/narrative";
import { founderPainContent } from "@/content/kynlet/landing-page/founder-pain";

export function FounderPainSection(): ReactElement {
  return (
    <Section aria-labelledby="pain-heading">
      <Narrative>
        <h2 id="pain-heading" className="text-section-title text-text-primary">
          {founderPainContent.title}
        </h2>
        <div className="mt-5 space-y-4 text-body text-text-secondary">
          {founderPainContent.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="text-text-primary">{founderPainContent.closing}</p>
        </div>
      </Narrative>
    </Section>
  );
}
