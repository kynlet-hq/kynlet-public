"use client";

import type { ReactElement } from "react";
import { useCallback, useRef } from "react";
import { trackEvent } from "@/lib/analytics/track-event";
import { GraphEdgeHealthy, GraphEdgeSource, GraphEdgeStale } from "./graph-edge";
import { GraphLegend } from "./graph-legend";
import { GraphNodeLabel, GraphNodeRect } from "./graph-node";
import { useGraphRevealPhase } from "./graph-animation";

const DEFAULT_LEGEND_ID = "operational-graph-legend";

/**
 * Layout matches Kynlet mark / logo topology:
 * - Left: source (blue), center-aligned with middle "updated" in column 2.
 * - Center column (stack): top updated, middle updated, bottom stale — equal vertical gaps.
 * - Right: merged (green, between top and middle updated), drift (hollow, same row as stale).
 *
 * Reveal sequence: 1 source → 2 blue spokes → 3 two updated → 4 stale →
 * 5 green merge edges only → 6 merged box → 7 drift + dashed edge.
 */
const COL1 = 16;
const COL2 = 200;
const COL3 = 376;
const NODE_W_MID = 86;
const NODE_W_SRC = 88;
const NODE_W_MERGED = 100;
const NODE_W_DRIFT = 96;
const NODE_H = 48;

/** Equal spacing between stacked middle-column boxes. */
const ROW_TOP = 20;
const MID_GAP = 52;
const ROW_MID = ROW_TOP + NODE_H + MID_GAP;
const ROW_BOTTOM = ROW_MID + NODE_H + MID_GAP;

export function PropagationGraph({
  legendId = DEFAULT_LEGEND_ID,
  captionId: captionIdProp,
  showLegend = true,
}: {
  legendId?: string;
  captionId?: string;
  showLegend?: boolean;
}): ReactElement {
  const phase = useGraphRevealPhase();
  const tracked = useRef(false);
  const captionId = captionIdProp ?? `graph-caption-${legendId}`;

  const interact = useCallback(() => {
    if (tracked.current) return;
    tracked.current = true;
    trackEvent("kynlet_landing_graph_interact", { surface: "landing" });
  }, []);

  const fade = (minPhase: number) => ({
    opacity: phase >= minPhase ? 1 : 0.06,
    transition: "opacity 520ms cubic-bezier(0.33, 1, 0.68, 1)",
  });

  const cx = (
    x: number,
    y: number,
    w: number,
    h: number,
  ): { x: number; y: number } => ({
    x: x + w / 2,
    y: y + h / 2,
  });

  const labelY = (rowY: number): number => rowY + NODE_H / 2;

  const srcR = cx(COL1, ROW_MID, NODE_W_SRC, NODE_H);
  const topC = cx(COL2, ROW_TOP, NODE_W_MID, NODE_H);
  const midC = cx(COL2, ROW_MID, NODE_W_MID, NODE_H);
  const staleC = cx(COL2, ROW_BOTTOM, NODE_W_MID, NODE_H);

  const mergeCY = (topC.y + midC.y) / 2;
  const mergeY = mergeCY - NODE_H / 2;
  const mergedC = cx(COL3, mergeY, NODE_W_MERGED, NODE_H);
  const driftY = ROW_BOTTOM;
  const driftC = cx(COL3, driftY, NODE_W_DRIFT, NODE_H);

  const srcExit = { x: COL1 + NODE_W_SRC, y: srcR.y };
  const midEnterL = COL2;
  const topEnter = { x: midEnterL, y: topC.y };
  const midEnter = { x: midEnterL, y: midC.y };
  const staleEnter = { x: midEnterL, y: staleC.y };

  const mergeEnter = { x: COL3, y: mergedC.y };
  const topExit = { x: COL2 + NODE_W_MID, y: topC.y };
  const midExit = { x: COL2 + NODE_W_MID, y: midC.y };
  const staleExit = { x: COL2 + NODE_W_MID, y: staleC.y };
  const driftEnter = { x: COL3, y: driftC.y };

  const svg = (
    <svg
      viewBox="0 0 520 276"
      className="mx-auto h-auto w-full min-w-0 max-w-full"
      role="img"
    >
      <title>
        Decision at source branches to three paths: two updated contexts merge;
        a stale path continues to drift
      </title>

      <g
        style={fade(1)}
        tabIndex={0}
        role="group"
        aria-label="Source node aligned with middle updated row"
        className="outline-none focus-visible:opacity-100"
      >
        <GraphNodeRect
          kind="source"
          x={COL1}
          y={ROW_MID}
          width={NODE_W_SRC}
          height={NODE_H}
        />
        <GraphNodeLabel
          x={COL1 + NODE_W_SRC / 2}
          y={labelY(ROW_MID)}
          color="#58a6ff"
        >
          source
        </GraphNodeLabel>
      </g>

      <g
        style={fade(2)}
        tabIndex={0}
        role="group"
        aria-label="Blue branches from source"
        className="outline-none focus-visible:opacity-100"
      >
        <GraphEdgeSource
          x1={srcExit.x}
          y1={srcExit.y}
          x2={topEnter.x}
          y2={topEnter.y}
          strokeWidth={2.5}
        />
        <GraphEdgeSource
          x1={srcExit.x}
          y1={srcExit.y}
          x2={midEnter.x}
          y2={midEnter.y}
          strokeWidth={2.5}
        />
        <GraphEdgeSource
          x1={srcExit.x}
          y1={srcExit.y}
          x2={staleEnter.x}
          y2={staleEnter.y}
          strokeWidth={2.5}
        />
      </g>

      <g
        style={fade(3)}
        tabIndex={0}
        role="group"
        aria-label="Top and middle updated paths"
        className="outline-none focus-visible:opacity-100"
      >
        <GraphNodeRect
          kind="updated"
          x={COL2}
          y={ROW_TOP}
          width={NODE_W_MID}
          height={NODE_H}
        />
        <GraphNodeLabel
          x={COL2 + NODE_W_MID / 2}
          y={labelY(ROW_TOP)}
          color="#3fb950"
        >
          updated
        </GraphNodeLabel>
        <GraphNodeRect
          kind="updated"
          x={COL2}
          y={ROW_MID}
          width={NODE_W_MID}
          height={NODE_H}
        />
        <GraphNodeLabel
          x={COL2 + NODE_W_MID / 2}
          y={labelY(ROW_MID)}
          color="#3fb950"
        >
          updated
        </GraphNodeLabel>
      </g>

      <g
        style={fade(4)}
        tabIndex={0}
        role="group"
        aria-label="Stale path"
        className="outline-none focus-visible:opacity-100"
      >
        <GraphNodeRect
          kind="stale"
          x={COL2}
          y={ROW_BOTTOM}
          width={NODE_W_MID}
          height={NODE_H}
        />
        <GraphNodeLabel
          x={COL2 + NODE_W_MID / 2}
          y={labelY(ROW_BOTTOM)}
          color="#d29922"
        >
          stale
        </GraphNodeLabel>
      </g>

      <g
        style={fade(5)}
        tabIndex={0}
        role="group"
        aria-label="Green convergence lines to merged node"
        className="outline-none focus-visible:opacity-100"
      >
        <GraphEdgeHealthy
          x1={topExit.x}
          y1={topExit.y}
          x2={mergeEnter.x}
          y2={mergeEnter.y}
        />
        <GraphEdgeHealthy
          x1={midExit.x}
          y1={midExit.y}
          x2={mergeEnter.x}
          y2={mergeEnter.y}
        />
      </g>

      <g
        style={fade(6)}
        tabIndex={0}
        role="group"
        aria-label="Merged node"
        className="outline-none focus-visible:opacity-100"
      >
        <GraphNodeRect
          kind="updated"
          x={COL3}
          y={mergeY}
          width={NODE_W_MERGED}
          height={NODE_H}
        />
        <GraphNodeLabel
          x={COL3 + NODE_W_MERGED / 2}
          y={labelY(mergeY)}
          color="#e6edf3"
        >
          merged
        </GraphNodeLabel>
      </g>

      <g
        style={fade(7)}
        tabIndex={0}
        role="group"
        aria-label="Drift: hollow node aligned with stale row"
        className="outline-none focus-visible:opacity-100"
      >
        <GraphEdgeStale
          x1={staleExit.x}
          y1={staleExit.y}
          x2={driftEnter.x}
          y2={driftEnter.y}
        />
        <rect
          x={COL3}
          y={driftY}
          width={NODE_W_DRIFT}
          height={NODE_H}
          rx={4}
          fill="#111318"
          stroke="#d29922"
          strokeWidth={2}
          strokeDasharray="4 3"
        />
        <GraphNodeLabel
          x={COL3 + NODE_W_DRIFT / 2}
          y={labelY(driftY)}
          color="#d29922"
        >
          drift
        </GraphNodeLabel>
      </g>
    </svg>
  );

  const figcaption = (
    <figcaption
      id={captionId}
      className="label-mono mb-3 text-text-secondary md:mb-4"
    >
      Propagation example (illustrative)
    </figcaption>
  );

  return (
    <div
      data-testid="operational-graph-panel"
      className="rounded-2xl border border-border bg-surface p-5 shadow-sm md:p-8 lg:p-10"
    >
      <figure
        className="min-w-0 rounded-xl border border-border bg-surface-raised/40 p-4 md:p-6"
        aria-labelledby={captionId}
        aria-describedby={showLegend ? legendId : undefined}
        onPointerDown={interact}
        onFocus={interact}
      >
        {figcaption}
        {svg}
      </figure>
      {showLegend ? (
        <div className="mx-auto mt-6 w-full max-w-none md:mt-7">
          <GraphLegend id={legendId} className="mb-0 max-w-none shadow-none" />
        </div>
      ) : null}
    </div>
  );
}
