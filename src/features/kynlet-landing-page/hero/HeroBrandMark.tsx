import type { ReactElement } from "react";

/** Non-semantic hero visual: large official icon mark only; graph is in `OperationalGraphSection`. */
export function HeroBrandMark(): ReactElement {
  return (
    <figure
      aria-hidden
      className="mx-auto flex aspect-square w-full max-w-[min(100%,18rem)] flex-col items-center justify-center rounded-2xl border border-border bg-surface p-10 sm:max-w-[20rem] sm:p-12 lg:mx-0 lg:max-w-[22rem] lg:translate-y-8 lg:p-14 xl:max-w-[24rem] xl:translate-y-10"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset from /public */}
      <img
        src="/brand/icon-only.svg"
        alt=""
        width={320}
        height={320}
        className="h-auto w-[min(100%,14rem)] select-none sm:w-[min(100%,15rem)] lg:w-[min(100%,17rem)] xl:w-[min(100%,18rem)]"
        draggable={false}
      />
    </figure>
  );
}
