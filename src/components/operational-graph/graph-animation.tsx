"use client";

import { useEffect, useState } from "react";

const MAX_PHASE = 7;
const PHASE_INTERVAL_MS = 680;
const PAUSE_AFTER_CYCLE_MS = 5000;

/**
 * Sequential reveal: slower steps, loops with a pause between cycles.
 * Respects prefers-reduced-motion (shows full graph, no animation).
 */
export function useGraphRevealPhase(): number {
  const [phase, setPhase] = useState(1);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    if (mq.matches) {
      setPhase(MAX_PHASE);
      return;
    }

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const runCycle = () => {
      if (cancelled) return;
      setPhase(1);
      let step = 1;

      const advance = () => {
        if (cancelled) return;
        if (step < MAX_PHASE) {
          step += 1;
          setPhase(step);
          timeoutId = setTimeout(advance, PHASE_INTERVAL_MS);
        } else {
          timeoutId = setTimeout(runCycle, PAUSE_AFTER_CYCLE_MS);
        }
      };

      timeoutId = setTimeout(advance, PHASE_INTERVAL_MS);
    };

    runCycle();

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  return reduceMotion ? MAX_PHASE : phase;
}
