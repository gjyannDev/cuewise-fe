// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FORMAT_CARD_STORAGE_PREFIX } from "@/modules/interviews/constants";
import { useFormatCardPreference } from "@/modules/interviews/hooks/use-format-card-preference";

const keyFor = (userId: string) => `${FORMAT_CARD_STORAGE_PREFIX}${userId}`;

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("useFormatCardPreference (AC4, AC5, EC8-EC10)", () => {
  it("shows the card by default (AC4)", () => {
    const { result } = renderHook(() => useFormatCardPreference("user-default"));

    expect(result.current.shown).toBe(true);
  });

  it("remembers a toggle for the next drill (AC5)", () => {
    const first = renderHook(() => useFormatCardPreference("user-remember"));

    act(() => first.result.current.toggle());

    expect(first.result.current.shown).toBe(false);
    expect(localStorage.getItem(keyFor("user-remember"))).toBe("false");
    first.unmount();
    const next = renderHook(() => useFormatCardPreference("user-remember"));
    expect(next.result.current.shown).toBe(false);
  });

  it("stores only the on/off value, nothing else (privacy)", () => {
    const { result } = renderHook(() => useFormatCardPreference("user-only"));

    act(() => result.current.toggle());

    expect(Object.keys(localStorage)).toEqual([keyFor("user-only")]);
    expect(localStorage.getItem(keyFor("user-only"))).toBe("false");
  });

  it("keeps working for this page when storage throws, and shows the card (EC8)", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const { result } = renderHook(() => useFormatCardPreference("user-blocked"));

    expect(result.current.shown).toBe(true);
    act(() => result.current.toggle());
    expect(result.current.shown).toBe(false);
    act(() => result.current.toggle());
    expect(result.current.shown).toBe(true);
  });

  it.each(["maybe", "1", "null", '"false"'])("treats a stored %s as not set (EC9)", (stored) => {
    localStorage.setItem(keyFor("user-bad"), stored);
    const { result } = renderHook(() => useFormatCardPreference("user-bad"));

    expect(result.current.shown).toBe(true);
  });

  it("gives each signed-in user their own choice (EC10)", () => {
    localStorage.setItem(keyFor("user-a"), "false");

    const a = renderHook(() => useFormatCardPreference("user-a"));
    const b = renderHook(() => useFormatCardPreference("user-b"));

    expect(a.result.current.shown).toBe(false);
    expect(b.result.current.shown).toBe(true);
  });

  it("follows a change made in another tab", () => {
    const { result } = renderHook(() => useFormatCardPreference("user-tabs"));

    act(() => {
      localStorage.setItem(keyFor("user-tabs"), "false");
      window.dispatchEvent(new StorageEvent("storage", { key: keyFor("user-tabs") }));
    });

    expect(result.current.shown).toBe(false);
  });
});
