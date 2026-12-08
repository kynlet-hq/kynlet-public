import type { ReactNode } from "react";

/**
 * Readable line length for long-form narrative blocks.
 */
export function Narrative({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}): React.ReactElement {
  return (
    <div className={`mx-auto w-full max-w-4xl ${className}`}>{children}</div>
  );
}
