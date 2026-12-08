import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        "surface-raised": "var(--color-surface-raised)",
        border: "var(--color-border)",
        "border-hover": "var(--color-border-hover)",
        "text-primary": "var(--color-text-primary)",
        "text-secondary": "var(--color-text-secondary)",
        "text-tertiary": "var(--color-text-tertiary)",
        source: "var(--color-propagation-source)",
        updated: "var(--color-updated)",
        stale: "var(--color-stale)",
        accent: "var(--color-accent-primary)",
        error: "var(--color-semantic-error)",
        info: "var(--color-semantic-info)",
        focus: "var(--color-state-focus)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: [
          "var(--font-jetbrains-mono)",
          "Cascadia Code",
          "Menlo",
          "ui-monospace",
          "monospace",
        ],
      },
      spacing: {
        section: "96px",
        "section-sub": "64px",
      },
      maxWidth: {
        content: "72rem",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      transitionTimingFunction: {
        DEFAULT: "ease-in-out",
      },
    },
  },
  plugins: [],
};

export default config;
