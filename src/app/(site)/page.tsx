import type { Metadata } from "next";
import type { ReactElement } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { AboutSection } from "@/features/kynlet-landing-page/about/AboutSection";
import { CapabilitiesSection } from "@/features/kynlet-landing-page/capabilities/CapabilitiesSection";
import { CtaSection } from "@/features/kynlet-landing-page/cta/CtaSection";
import { FounderPainSection } from "@/features/kynlet-landing-page/founder-pain/FounderPainSection";
import { HeroSection } from "@/features/kynlet-landing-page/hero/HeroSection";
import { HowItWorksSection } from "@/features/kynlet-landing-page/how-it-works/HowItWorksSection";
import { OperationalImpactExamplesSection } from "@/features/kynlet-landing-page/operational-impact-examples/OperationalImpactExamplesSection";
import { ProductDemoSection } from "@/features/kynlet-landing-page/product-demo/ProductDemoSection";
import { getSiteUrl, siteConfig } from "@/lib/seo/site-config";

export const metadata: Metadata = {
  alternates: { canonical: getSiteUrl() },
  openGraph: {
    url: getSiteUrl(),
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function HomePage(): ReactElement {
  return (
    <PageShell>
      <HeroSection />
      <ProductDemoSection />
      <FounderPainSection />
      <HowItWorksSection />
      <CapabilitiesSection />
      <OperationalImpactExamplesSection />
      <AboutSection />
      <CtaSection />
    </PageShell>
  );
}
