import type { ReactElement } from "react";

/**
 * Visible legend for the operational graph.
 * Referenced by the figure via `aria-describedby`; always rendered, not tied to animation.
 */
export function GraphLegend({
  id,
  className = "",
}: {
  id: string;
  className?: string;
}): ReactElement {
  return (
    <div
      id={id}
      className={`mb-6 max-w-3xl rounded-lg border border-border bg-surface-raised/80 p-4 text-sm text-text-secondary md:p-5 ${className}`}
    >
      <h3 className="label-mono text-text-secondary">Legend</h3>
      <dl className="mt-3 space-y-3 text-body">
        <div>
          <dt className="font-medium text-text-primary">Source node</dt>
          <dd>Where a decision or change originates before it propagates.</dd>
        </div>
        <div>
          <dt className="font-medium text-text-primary">Updated path</dt>
          <dd>
            Work that received the new context and reflects the decision. This
            is the path where coordination actually caught up.
          </dd>
        </div>
        <div>
          <dt className="font-medium text-text-primary">Stale path</dt>
          <dd>
            Work that should have been updated but still reflects the old
            assumption. This is coordination lag you care about before it ships.
          </dd>
        </div>
        <div>
          <dt className="font-medium text-text-primary">Drift</dt>
          <dd>
            A downstream state where the graph shows execution diverging from
            the intended propagation, often where risk concentrates.
          </dd>
        </div>
        <div>
          <dt className="font-medium text-text-primary">Merged state</dt>
          <dd>
            Where separate updated paths reconcile into a single coherent
            outcome: convergence after the decision landed in multiple places.
          </dd>
        </div>
      </dl>
    </div>
  );
}
