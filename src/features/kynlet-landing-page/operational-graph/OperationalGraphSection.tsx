import type { ReactElement } from "react";
import { Section } from "@/components/layout/section";
import { Narrative } from "@/components/layout/narrative";
import { PropagationGraph } from "@/components/operational-graph/propagation-graph";

export function OperationalGraphSection(): ReactElement {
  return (
    <Section
      id="propagation-example"
      className="scroll-mt-28"
      aria-labelledby="graph-heading"
    >
      <Narrative className="text-center md:text-left">
        <h2 id="graph-heading" className="text-section-title text-text-primary">
          How stale context propagates
        </h2>
        <p className="mx-auto mt-3 max-w-3xl text-body text-text-secondary md:mx-0 md:mt-4">
          When a decision changes, dependent paths can stay updated, or drift. The
          example below shows source, updated paths, and a stale branch.
        </p>
      </Narrative>
      <div className="mx-auto mt-8 w-full max-w-5xl md:mt-9">
        <PropagationGraph
          legendId="operational-graph-legend"
          captionId="section-operational-graph-caption"
        />
      </div>
    </Section>
  );
}
