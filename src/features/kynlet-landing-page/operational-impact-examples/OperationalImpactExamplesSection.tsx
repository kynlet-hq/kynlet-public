import type { ReactElement } from "react";
import { Section } from "@/components/layout/section";
import { Narrative } from "@/components/layout/narrative";
import { operationalImpactExamplesContent } from "@/content/kynlet/landing-page/operational-impact-examples";

export function OperationalImpactExamplesSection(): ReactElement {
  return (
    <Section
      id="scenarios"
      className="scroll-mt-28"
      aria-labelledby="scenarios-heading"
    >
      <Narrative>
        <h2
          id="scenarios-heading"
          className="text-section-title text-text-primary"
        >
          {operationalImpactExamplesContent.title}
        </h2>
        <p className="mt-4 text-body text-text-secondary">
          {operationalImpactExamplesContent.intro}
        </p>
      </Narrative>
      <div className="mx-auto mt-8 max-w-4xl space-y-3">
        {operationalImpactExamplesContent.rows.map((row) => (
          <article
            key={row.id}
            className="rounded-xl border border-border bg-surface px-5 py-5"
          >
            <h3 className="text-base font-medium text-text-primary">{row.tag}</h3>
            <p className="mt-2 text-body text-text-secondary">{row.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
