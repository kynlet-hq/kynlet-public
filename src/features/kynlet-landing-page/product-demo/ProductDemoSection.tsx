import type { ReactElement } from "react";
import { Section } from "@/components/layout/section";
import { Narrative } from "@/components/layout/narrative";
import { productDemoContent } from "@/content/kynlet/landing-page/product-demo";
import { HeroWalkthroughVideo } from "@/features/kynlet-landing-page/hero/HeroWalkthroughVideo";

export function ProductDemoSection(): ReactElement {
  return (
    <Section
      id="product-demo"
      className="scroll-mt-28"
      aria-labelledby="demo-heading"
    >
      <Narrative>
        <h2 id="demo-heading" className="text-section-title text-text-primary">
          {productDemoContent.title}
        </h2>
        <p className="mt-4 text-body-lg text-text-secondary">
          {productDemoContent.subheading}
        </p>
        <h3 className="mt-6 text-lg font-medium text-text-primary">
          {productDemoContent.videoTitle}
        </h3>
        <p className="mt-2 text-body text-text-secondary">
          {productDemoContent.description}
        </p>
      </Narrative>
      <HeroWalkthroughVideo className="mx-auto mt-8 max-w-5xl" />
    </Section>
  );
}
