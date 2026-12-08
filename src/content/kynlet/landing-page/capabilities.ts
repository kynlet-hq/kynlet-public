/**
 * Capability copy limited to surfaces shown in the synthetic lineage demo
 * and the current product build: Decision Explorer, impact graph, Change Review,
 * and Snapshot Diff.
 */

export const capabilitiesContent = {
  items: [
    {
      id: "decision-explorer",
      title: "Start with the decision.",
      kicker: "Decision Explorer",
      body: "Understand the decision, its context and the relationships that matter before exploring its downstream consequences.",
    },
    {
      id: "impact-map",
      title: "See how far the change travels.",
      kicker: "Impact Map",
      body: "Explore connected dependencies and identify the areas that may need attention when an upstream decision changes.",
    },
    {
      id: "change-review",
      title: "Review impact. Don't blindly accept it.",
      kicker: "Change Review",
      body: "Not every connected item is necessarily affected. Review the evidence, confirm what needs attention, identify what doesn't and retain the rationale behind the decision.",
    },
    {
      id: "snapshot-diff",
      title: "See how the impact changed.",
      kicker: "Snapshot Diff",
      body: "Compare supported snapshots to understand how the recorded impact picture evolved between reviews.",
    },
  ],
} as const;
