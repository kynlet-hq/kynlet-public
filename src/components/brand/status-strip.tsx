import type { ReactElement } from "react";

type Variant = "healthy" | "drift";

const copy: Record<
  Variant,
  { line1: string; line2: string; indicator: string }
> = {
  healthy: {
    line1: "STATUS: INTERVIEWING FOUNDERS",
    line2: "",
    indicator: "●",
  },
  drift: {
    line1: "Drift detected",
    line2: "Stale path still carrying old context",
    indicator: "●",
  },
};

export function StatusStrip({
  variant = "healthy",
  line1,
  line2,
  className = "",
}: {
  variant?: Variant;
  /** When set, overrides default copy for the variant (e.g. hero validation note). */
  line1?: string;
  line2?: string;
  className?: string;
}): ReactElement {
  const base = copy[variant];
  const c = {
    line1: line1 ?? base.line1,
    line2: line2 ?? base.line2,
    indicator: base.indicator,
  };
  const border =
    variant === "drift"
      ? "border-stale/40"
      : "border-border";
  const dot = variant === "drift" ? "text-stale" : "text-updated";

  return (
    <div
      className={`rounded-lg border bg-surface-raised px-4 py-3 ${border} ${className}`}
      role="status"
    >
      <div className="flex items-start gap-3">
        <span className={`font-mono text-lg leading-none ${dot}`} aria-hidden>
          {c.indicator}
        </span>
        <div>
          <p className="font-mono text-sm font-medium uppercase tracking-wide text-text-primary">
            {c.line1}
          </p>
          {c.line2 ? (
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {c.line2}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
