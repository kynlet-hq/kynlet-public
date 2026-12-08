import type { ReactNode } from "react";
import { Container } from "./container";

export function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  "aria-labelledby": labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Extra classes on inner Container (e.g. flex layouts). */
  containerClassName?: string;
  "aria-labelledby"?: string;
}): React.ReactElement {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`max-md:py-16 md:py-[4.125rem] ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
