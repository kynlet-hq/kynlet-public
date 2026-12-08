"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
} from "react";

import { ctaContent } from "@/content/kynlet/landing-page/ctas";

const links = [
  { href: "/#product", label: "Product" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#scenarios", label: "Scenarios" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Talk to us" },
] as const;

const watchDemo = ctaContent.headerWatchDemo;

const linkClassName =
  "rounded-md px-2 py-2 text-text-secondary transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Region below sticky header (safe area + 4rem row) for mobile overlays. */
const mobileOverlayTop =
  "top-[calc(env(safe-area-inset-top,0px)+4rem)]" as const;

export function HeaderNav(): ReactElement {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const toggle = useCallback(() => {
    setOpen((v) => !v);
  }, []);

  return (
    <>
      <div className="relative z-[100] md:hidden">
        <button
          ref={menuButtonRef}
          type="button"
          className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface px-4 text-sm font-medium text-text-primary"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          aria-haspopup="true"
          aria-label={open ? "Close site menu" : "Open site menu"}
          onClick={toggle}
        >
          {open ? "Close" : "Menu"}
        </button>
        {open ? (
          <>
            <div
              data-testid="mobile-nav-backdrop"
              className={`fixed inset-x-0 bottom-0 z-[90] ${mobileOverlayTop} bg-background/65 md:hidden`}
              aria-hidden
              onClick={close}
            />
            <nav
              id={menuId}
              aria-label="Site pages"
              className={`fixed right-6 z-[95] flex min-w-[12rem] max-w-[min(100vw-3rem,16rem)] flex-col gap-1 rounded-lg border border-border bg-surface-raised p-2 shadow-lg md:hidden ${mobileOverlayTop} mt-2`}
            >
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`text-sm ${linkClassName}`}
                  onClick={close}
                >
                  {label}
                </Link>
              ))}
              <Link
                href={watchDemo.href}
                className={`text-sm ${linkClassName}`}
                onClick={close}
              >
                {watchDemo.label}
              </Link>
            </nav>
          </>
        ) : null}
      </div>
      <nav
        aria-label="Primary"
        className="hidden items-center gap-4 text-sm md:flex md:flex-wrap md:justify-end"
      >
        {links.map(({ href, label }) => (
          <Link key={href} href={href} className={linkClassName}>
            {label}
          </Link>
        ))}
        <Link
          href={watchDemo.href}
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-accent bg-surface-raised px-4 text-sm font-medium text-text-primary hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {watchDemo.label}
        </Link>
      </nav>
    </>
  );
}
