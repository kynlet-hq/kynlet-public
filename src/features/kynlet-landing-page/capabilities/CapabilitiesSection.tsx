import type { ReactElement } from "react";
import { Section } from "@/components/layout/section";
import { capabilitiesContent } from "@/content/kynlet/landing-page/capabilities";

export function CapabilitiesSection(): ReactElement {
  return (
    <Section
      id="product"
      className="scroll-mt-28"
      aria-labelledby="capabilities-heading"
    >
      <h2 id="capabilities-heading" className="sr-only">
        Product
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {capabilitiesContent.items.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-border bg-surface px-5 py-5"
          >
            <p className="label-mono text-text-tertiary">{item.kicker}</p>
            <h3 className="mt-2 text-lg font-medium text-text-primary">
              {item.title}
            </h3>
            <p className="mt-2 text-body text-text-secondary">{item.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
