import Link from "next/link";

type Props = {
  href?: string;
  className?: string;
};

/** Horizontal lockup: icon + outlined wordmark (G4). Assets from `public/brand/`. */
export function KynletLogo({ href = "/", className = "" }: Props) {
  const inner = (
    <span className={`inline-flex items-center gap-0 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/icon-only.svg"
        alt=""
        width={32}
        height={32}
        className="h-7 w-7 shrink-0 translate-y-[2px] md:h-8 md:w-8 md:translate-y-[3px]"
        aria-hidden
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/wordmark-only.svg"
        alt=""
        width={160}
        height={48}
        className="h-[1.625rem] w-auto -translate-x-[1.02rem] md:h-[1.875rem] md:-translate-x-[1.22rem]"
      />
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="Kynlet home"
        className="inline-flex rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {inner}
      </Link>
    );
  }
  return inner;
}
