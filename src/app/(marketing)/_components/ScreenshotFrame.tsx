import Image from "next/image";

import { cn } from "@/lib/utils";
import type { LandingShot } from "@/modules/marketing/constants";

type ScreenshotFrameProps = {
  shot: LandingShot;
  sizes: string;
  preload?: boolean;
  className?: string;
};

/** A real app screenshot behind one hairline border: the product itself, with no fake browser around it. */
export function ScreenshotFrame({ shot, sizes, preload = false, className }: ScreenshotFrameProps) {
  return (
    <figure className={cn("overflow-hidden rounded-xl border bg-card", className)}>
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        sizes={sizes}
        preload={preload}
        className="h-auto w-full"
      />
    </figure>
  );
}
