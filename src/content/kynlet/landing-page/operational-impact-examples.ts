/** Illustrative scenarios. Not customer incidents. */

export const operationalImpactExamplesContent = {
  title: "What a changed decision looks like",
  intro:
    "These are illustrative examples of how a decision can leave other work behind. They are not customer incidents.",
  rows: [
    {
      id: "api-contract",
      tag: "API contract changes",
      body: "An endpoint is deprecated. Some consumers adopt the replacement while others may still depend on the old contract.",
    },
    {
      id: "schema",
      tag: "Schema changes",
      body: "A field is renamed. Application code and background processes may depend on different versions of the schema.",
    },
    {
      id: "authorization",
      tag: "Authorization policy changes",
      body: "A permission model changes. Services, documentation and operational procedures may not all reflect the revised policy.",
    },
  ],
} as const;
