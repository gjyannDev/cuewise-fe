import { Skeleton } from "@/components/ui/skeleton";

/** Same frame as the interview room (fixed-height, title bar, stage with its control bar, transcript column), so nothing jumps when it arrives. */
export function SessionSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="flex h-[calc(100dvh-var(--app-header-height)-2*var(--app-content-py))] min-h-0 w-full flex-col gap-3"
    >
      <span className="sr-only">Loading your interview…</span>
      <div className="flex h-11 shrink-0 items-center justify-between gap-3 pb-2">
        <Skeleton className="h-5 w-56" />
        <Skeleton className="h-4 w-12" />
      </div>
      <div className="grid min-h-0 flex-1 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(320px,400px)]">
        <div className="flex min-h-0 flex-col gap-3">
          <Skeleton className="min-h-0 flex-1 rounded-xl" />
          <div className="flex shrink-0 justify-center gap-2 pt-3">
            {Array.from({ length: 5 }, (_, index) => (
              <Skeleton key={index} className="size-11 rounded-full" />
            ))}
          </div>
        </div>
        <Skeleton className="hidden rounded-xl md:block" />
      </div>
    </div>
  );
}
