import type { ReactElement } from "react";

/**
 * Figma-aligned propagation topology for the hero column only.
 * Motion is CSS-only (stroke dash + opacity) so there is no hydration mismatch.
 */
export function HeroPropagationVisual(): ReactElement {
  return (
    <figure
      className="hero-propagation-panel mx-auto w-full min-w-0 lg:mx-0"
      aria-labelledby="hero-propagation-title"
    >
      <p
        id="hero-propagation-title"
        className="label-mono text-text-secondary"
      >
        Propagation topology
      </p>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-secondary">
        Decision flows through the coordination graph.{" "}
        <span className="text-updated">Three paths converge to a merged state.</span>{" "}
        <span className="text-stale">One path drifts.</span>
      </p>

      <div className="mt-4 w-full rounded-xl border border-border bg-surface-raised/25 p-4 md:mt-5 md:p-6 min-h-[clamp(200px,28vw,300px)] lg:min-h-[min(100%,320px)]">
        <svg
          viewBox="0 0 440 212"
          className="mx-auto block h-auto w-full max-w-[min(100%,28rem)] select-none"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <title>Propagation topology illustration</title>

          {/* SOURCE */}
          <circle
            className="hero-prop-node-pulse"
            cx="44"
            cy="46"
            r="10"
            fill="#58a6ff"
            fillOpacity={0.92}
          />

          {/* MERGED */}
          <circle
            cx="386"
            cy="164"
            r="11"
            fill="#3fb950"
            fillOpacity={0.9}
          />

          {/* DRIFT (hollow) */}
          <circle
            cx="58"
            cy="174"
            r="9"
            stroke="#d29922"
            strokeWidth="2"
            fill="#111318"
            fillOpacity={0.85}
          />

          {/* Three converging paths (synced) */}
          <path
            className="hero-prop-path-flow"
            d="M 54 50 C 140 12 260 28 378 154"
            stroke="#3fb950"
            strokeWidth="1.75"
            strokeLinecap="round"
            fill="none"
            opacity={0.85}
          />
          <path
            className="hero-prop-path-flow hero-prop-path-flow--b"
            d="M 54 50 C 160 56 280 76 378 158"
            stroke="#3fb950"
            strokeWidth="1.75"
            strokeLinecap="round"
            fill="none"
            opacity={0.85}
          />
          <path
            className="hero-prop-path-flow hero-prop-path-flow--c"
            d="M 54 50 C 130 100 240 146 378 168"
            stroke="#3fb950"
            strokeWidth="1.75"
            strokeLinecap="round"
            fill="none"
            opacity={0.85}
          />

          {/* Stale branch */}
          <path
            className="hero-prop-path-stale"
            d="M 44 58 L 44 122 Q 52 160 58 164"
            stroke="#d29922"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="4 4"
            opacity={0.75}
          />

          {/* Path labels */}
          <text
            x="168"
            y="38"
            fill="#8b949e"
            style={{
              fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Mobile
          </text>
          <text
            x="198"
            y="82"
            fill="#8b949e"
            style={{
              fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            API gateway
          </text>
          <text
            x="152"
            y="128"
            fill="#8b949e"
            style={{
              fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Web
          </text>
          <text
            x="44"
            y="146"
            fill="#d29922"
            style={{
              fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
              fontSize: 9,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Docs
          </text>
          <text
            x="312"
            y="184"
            fill="#3fb950"
            style={{
              fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
              fontSize: 8,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            convergence
          </text>
          <text
            x="72"
            y="194"
            fill="#d29922"
            style={{
              fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
              fontSize: 8,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            divergence
          </text>
        </svg>

        <div className="mt-3 flex flex-wrap items-center justify-end gap-x-6 gap-y-2 border-t border-border/60 pt-3 text-xs text-text-secondary md:mt-4 md:pt-4">
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-updated"
              aria-hidden
            />
            <span className="label-mono text-[10px] text-text-tertiary">
              Synced
            </span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full border border-stale bg-transparent"
              aria-hidden
            />
            <span className="label-mono text-[10px] text-text-tertiary">
              Stale
            </span>
          </span>
        </div>
      </div>
    </figure>
  );
}
