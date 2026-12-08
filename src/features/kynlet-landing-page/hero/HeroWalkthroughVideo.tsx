import type { ReactElement } from "react";
import { productDemoContent } from "@/content/kynlet/landing-page/product-demo";
import {
  KYNLET_HOMEPAGE_WALKTHROUGH_POSTER_PATH,
  KYNLET_HOMEPAGE_WALKTHROUGH_VIDEO_PATH,
} from "@/lib/kynlet/public-assets";

type HeroWalkthroughVideoProps = {
  className?: string;
};

/** Native player for the founder-supplied synthetic lineage recording. */
export function HeroWalkthroughVideo({
  className,
}: HeroWalkthroughVideoProps): ReactElement {
  const rootClass = ["w-full", className].filter(Boolean).join(" ");

  return (
    <figure id="walkthrough" className={`scroll-mt-28 ${rootClass}`.trim()}>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-surface-raised">
        <video
          controls
          playsInline
          preload="metadata"
          poster={KYNLET_HOMEPAGE_WALKTHROUGH_POSTER_PATH}
          src={KYNLET_HOMEPAGE_WALKTHROUGH_VIDEO_PATH}
          title={productDemoContent.videoTitle}
          className="absolute inset-0 h-full w-full bg-background object-contain"
        />
      </div>
      <figcaption className="mt-3 text-center text-body text-text-secondary lg:text-left">
        {productDemoContent.videoTitle}. {productDemoContent.disclosure}
      </figcaption>
    </figure>
  );
}
