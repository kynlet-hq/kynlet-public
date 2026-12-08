import type { ReactElement, SVGProps } from "react";

/** Healthy propagation edge (solid). Brand: 2.5px default, 3.5px high; use 2.5 here. */

export function GraphEdgeHealthy(
  props: SVGProps<SVGLineElement>,
): ReactElement {
  return (
    <line
      stroke="#3fb950"
      strokeWidth={2.5}
      strokeLinecap="round"
      {...props}
    />
  );
}

/** Stale / drift edge (dashed, low weight 2px). Dash 4 / gap 3 per spec. */
export function GraphEdgeStale(
  props: SVGProps<SVGLineElement>,
): ReactElement {
  return (
    <line
      stroke="#d29922"
      strokeWidth={2}
      strokeLinecap="round"
      strokeDasharray="4 3"
      opacity={0.7}
      {...props}
    />
  );
}

/** Source / decision stem (blue). */
export function GraphEdgeSource(
  props: SVGProps<SVGLineElement>,
): ReactElement {
  return (
    <line
      stroke="#58a6ff"
      strokeLinecap="round"
      {...props}
    />
  );
}
