/** Problem section. */

export const founderPainContent = {
  title: "A decision changed. The rest of the system didn't change at once.",
  paragraphs: [
    "An API contract changes. A requirement is revised. An architectural assumption no longer holds.",
    "But the code, documentation and delivery plans built around the original decision don't necessarily change with it.",
    "Teams keep moving. The context they're working from gets older. The consequences surface later - often as rework, integration problems or unexpected dependencies.",
  ],
  closing:
    "The difficult part isn't making the decision. It's understanding what the decision changes.",
} as const;
