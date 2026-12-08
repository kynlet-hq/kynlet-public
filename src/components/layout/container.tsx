import type { ReactNode } from "react";

/**
 * Primary page gutter: centered, max-w-6xl (premium landing rhythm).
 */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}): React.ReactElement {
  return (
    <div
      className={`mx-auto w-full max-w-6xl px-6 md:px-8 lg:px-12 ${className}`}
    >
      {children}
    </div>
  );
}
