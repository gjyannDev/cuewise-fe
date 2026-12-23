import { cn } from "@/lib/utils";
import { FOOTER_COPY } from "@/modules/marketing/constants";
import { BrandMark } from "@/shared/ui/BrandMark";

type BrandWordmarkProps = {
  className?: string;
};

/** The Cuewise wordmark: the level-bar mark and the name. The bars move like a level meter on hover. */
export function BrandWordmark({ className }: BrandWordmarkProps) {
  return (
    <span
      className={cn(
        "group/brand inline-flex items-center gap-2.5 font-display tracking-[-0.02em]",
        className,
      )}
    >
      <BrandMark />
      {FOOTER_COPY.brand}
    </span>
  );
}
