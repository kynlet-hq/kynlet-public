"use client";

import Link from "next/link";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { AnalyticsEventName } from "@/lib/analytics/events";
import { trackEvent } from "@/lib/analytics/track-event";

export function TrackedLink({
  href,
  event,
  properties,
  className,
  children,
  ...rest
}: {
  href: string;
  event: AnalyticsEventName;
  properties?: Record<string, string | number | boolean | null | undefined>;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "onClick">): ReactElement {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => trackEvent(event, { href, ...properties })}
      {...rest}
    >
      {children}
    </Link>
  );
}
