// @vitest-environment happy-dom
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useSecondsUntil } from "@/modules/interviews/hooks/use-seconds-until";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-07T10:00:00Z"));
});
afterEach(() => {
  vi.useRealTimers();
});

const tick = (ms: number) => act(() => void vi.advanceTimersByTime(ms));
const inSeconds = (seconds: number) => Date.now() + seconds * 1000;

describe("useSecondsUntil", () => {
  it("reads 0 when there is nothing to wait for", () => {
    const { result } = renderHook(() => useSecondsUntil(null));
    expect(result.current).toBe(0);
  });

  it("counts down whole seconds, rounding up (EC5)", () => {
    const until = inSeconds(10);
    const { result } = renderHook(() => useSecondsUntil(until));
    expect(result.current).toBe(10);

    tick(3_400);
    expect(result.current).toBe(7);
  });

  it("stops at 0 once the time has passed", () => {
    const until = inSeconds(2);
    const { result } = renderHook(() => useSecondsUntil(until));

    tick(5_000);
    expect(result.current).toBe(0);
  });

  it("reads 0 for a time already in the past", () => {
    const { result } = renderHook(() => useSecondsUntil(Date.now() - 5_000));
    expect(result.current).toBe(0);
  });

  it("starts over when given a new time, and stops ticking when it is cleared", () => {
    const { result, rerender } = renderHook(({ until }) => useSecondsUntil(until), {
      initialProps: { until: inSeconds(5) as number | null },
    });
    tick(2_000);
    expect(result.current).toBe(3);

    rerender({ until: inSeconds(30) });
    expect(result.current).toBe(30);

    rerender({ until: null });
    expect(result.current).toBe(0);
    expect(vi.getTimerCount()).toBe(0);
  });
});
