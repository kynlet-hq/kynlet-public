import type { ReactElement } from "react";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/lib/seo/site-config";

const GPAP_AI_URL = "https://www.gitpushandpray.ai";

export function LandingFooter(): ReactElement {
  return (
    <footer className="border-t border-border bg-surface py-10">
      <Container>
        <p className="text-center text-sm text-text-primary">{siteConfig.footerTagline}</p>
        <p className="mt-3 text-center text-sm leading-relaxed text-text-secondary">
          © 2026 Kynlet. Built by{" "}
          <a
            href={GPAP_AI_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline-offset-4 transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            GPAP AI
          </a>
          .
        </p>
      </Container>
    </footer>
  );
}
