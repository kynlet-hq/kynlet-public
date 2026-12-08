import { describe, expect, it } from "vitest";
import { aboutContent } from "../src/content/kynlet/landing-page/validation-stage";
import { capabilitiesContent } from "../src/content/kynlet/landing-page/capabilities";
import { ctaContent } from "../src/content/kynlet/landing-page/ctas";
import { founderPainContent } from "../src/content/kynlet/landing-page/founder-pain";
import { heroContent } from "../src/content/kynlet/landing-page/hero";
import { howItWorksContent } from "../src/content/kynlet/landing-page/how-it-works";
import { operationalImpactExamplesContent } from "../src/content/kynlet/landing-page/operational-impact-examples";
import { productDemoContent } from "../src/content/kynlet/landing-page/product-demo";
import { siteConfig } from "../src/lib/seo/site-config";

const visibleCopy = JSON.stringify({
  aboutContent,
  capabilitiesContent,
  ctaContent,
  founderPainContent,
  heroContent,
  howItWorksContent,
  operationalImpactExamplesContent,
  productDemoContent,
  siteConfig,
});

describe("homepage copy", () => {
  it("uses the product-led headline and status", () => {
    expect(heroContent.headline).toBe("See what breaks when a decision changes.");
    expect(heroContent.kicker).toBe("Pre-seed · Product validation");
    expect(siteConfig.title).toBe(
      "Kynlet - See What Breaks When a Decision Changes",
    );
  });

  it("points the primary actions at the demo and the contact section", () => {
    expect(ctaContent.watchDemo.href).toBe("/#walkthrough");
    expect(ctaContent.headerWatchDemo.href).toBe("/#walkthrough");
    expect(ctaContent.talkToFounders.href).toBe("/#contact");
    expect(ctaContent.contact.submitLabel).toBe("Request a conversation");
    expect(ctaContent.newsletter.submitLabel).toBe("Get updates");
  });

  it("discloses that the demo is synthetic", () => {
    expect(productDemoContent.disclosure).toMatch(/synthetic data/i);
  });

  it("does not keep the retired validation-stage claims", () => {
    expect(visibleCopy).not.toMatch(/no product demo/i);
    expect(visibleCopy).not.toMatch(/no demo theatre/i);
    expect(visibleCopy).not.toMatch(/became wrong/i);
    expect(visibleCopy).not.toMatch(/borrowed enterprise logos/i);
  });

  it("does not show a founders block", () => {
    expect(visibleCopy).not.toMatch(/Meet the founders/i);
    expect(visibleCopy).not.toMatch(/Engineering Co-Founder/);
    expect(visibleCopy).not.toMatch(/Aleksy Pyrz|Joanna Pyrz/);
  });
});
