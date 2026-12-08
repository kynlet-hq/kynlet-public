import type { ReactElement } from "react";
import { Section } from "@/components/layout/section";
import { Narrative } from "@/components/layout/narrative";
import { downstreamImpactContent } from "@/content/kynlet/landing-page/downstream-impact";

export function DownstreamImpactSection(): ReactElement {
  return (
    <Section aria-labelledby="impact-heading">
      <Narrative>
        <h2 id="impact-heading" className="text-section-title text-text-primary">
          {downstreamImpactContent.title}
        </h2>
        <div className="mt-5 space-y-4 text-body text-text-secondary">
          {downstreamImpactContent.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Narrative>
    </Section>
  );
}
