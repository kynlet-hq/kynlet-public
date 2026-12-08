import type { ReactNode } from "react";
import { KynletLogo } from "@/components/brand/kynlet-logo";
import { Container } from "@/components/layout/container";
import { HeaderNav } from "@/components/layout/header-nav";
import { LandingFooter } from "@/features/kynlet-landing-page/footer/LandingFooter";

export default function SiteLayout({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="fixed left-4 top-[env(safe-area-inset-top,0px)] z-[110] -translate-y-full rounded-b-md border border-border bg-surface-raised px-3 py-2 text-sm text-text-primary shadow-lg transition-transform focus:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-[100] w-full border-b border-border bg-background/[0.88] pt-[env(safe-area-inset-top,0px)] backdrop-blur-md supports-[backdrop-filter]:bg-background/[0.78]">
        <Container className="flex min-h-16 min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 md:min-h-20">
          <div className="min-w-0 shrink">
            <KynletLogo href="/" />
          </div>
          <HeaderNav />
        </Container>
      </header>
      <main id="main-content" className="flex min-h-0 flex-1 flex-col">
        {children}
      </main>
      <LandingFooter />
    </div>
  );
}
