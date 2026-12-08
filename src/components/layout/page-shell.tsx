import type { ReactNode } from "react";

/** Wraps landing sections; `<main>` lives in `app/layout.tsx`. */
export function PageShell({ children }: { children: ReactNode }): React.ReactElement {
  return <>{children}</>;
}
