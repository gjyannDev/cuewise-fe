import { cn } from "@/lib/utils";

/** Bar heights of the mark: a voice level caught mid-word, since the product is about answering out loud. */
const BARS = [
  "h-2 group-hover/brand:scale-y-150",
  "h-5 group-hover/brand:scale-y-50",
  "h-3.5 group-hover/brand:scale-y-125",
  "h-4 group-hover/brand:scale-y-75",
] as const;

type BrandMarkProps = {
  className?: string;
};

/**
 * The Cuewise mark: four violet level bars (the favicon draws the same). They move like a level meter while the
 * nearest `group/brand` ancestor is hovered; a named group, so a page-wide `group` (the sidebar's) never sets them off.
 * Reduced motion keeps them still.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span aria-hidden className={cn("flex h-5 items-center gap-[3px]", className)}>
      {BARS.map((bar) => (
        <span
          key={bar}
          className={cn(
            "w-[3px] rounded-full bg-primary transition-transform duration-300 motion-reduce:transition-none motion-reduce:group-hover/brand:scale-y-100",
            bar,
          )}
        />
      ))}
    </span>
  );
}
