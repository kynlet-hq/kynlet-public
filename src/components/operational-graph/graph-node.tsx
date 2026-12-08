import type { ReactElement, SVGProps } from "react";

type NodeKind = "source" | "updated" | "stale";

const styles: Record<
  NodeKind,
  { fill: string; stroke: string; strokeWidth: number; rx: number }
> = {
  source: {
    fill: "rgba(88, 166, 255, 0.2)",
    stroke: "#58a6ff",
    strokeWidth: 2,
    rx: 6,
  },
  updated: {
    fill: "#111318",
    stroke: "#3fb950",
    strokeWidth: 2,
    rx: 4,
  },
  stale: {
    fill: "#111318",
    stroke: "#d29922",
    strokeWidth: 2,
    rx: 4,
  },
};

export function GraphNodeRect({
  kind,
  x,
  y,
  width,
  height,
  ...rest
}: {
  kind: NodeKind;
  x: number;
  y: number;
  width: number;
  height: number;
} & SVGProps<SVGRectElement>): ReactElement {
  const s = styles[kind];
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={s.rx}
      fill={s.fill}
      stroke={s.stroke}
      strokeWidth={s.strokeWidth}
      {...rest}
    />
  );
}

export function GraphNodeLabel({
  x,
  y,
  color,
  textAnchor = "middle",
  children,
}: {
  x: number;
  y: number;
  color: string;
  textAnchor?: "start" | "middle" | "end";
  children: string;
}): ReactElement {
  return (
    <text
      x={x}
      y={y}
      fill={color}
      textAnchor={textAnchor}
      dominantBaseline="central"
      style={{
        fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
      }}
    >
      {children}
    </text>
  );
}
