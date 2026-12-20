import { useCallback, useSyncExternalStore } from "react";

import { FORMAT_CARD_STORAGE_PREFIX } from "../constants";

// Used when the browser's storage can't be read or written (private mode, blocked): the choice then lasts for the page.
const memory = new Map<string, boolean>();
const listeners = new Set<() => void>();

function read(key: string): boolean {
  try {
    const stored = JSON.parse(localStorage.getItem(key) ?? "null");
    if (typeof stored === "boolean") {
      return stored;
    }
  } catch {
    // Unreadable storage or a value that isn't JSON: treated as not set.
  }
  return memory.get(key) ?? true;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/**
 * Whether the drill's format card is shown, and the toggle that changes it (AF4b). Remembered per signed-in user in this
 * browser as one boolean; never an answer or a token. Shown by default, also on the server and when storage fails.
 */
export function useFormatCardPreference(userId: string) {
  const key = `${FORMAT_CARD_STORAGE_PREFIX}${userId}`;
  const shown = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => true,
  );

  const toggle = useCallback(() => {
    const next = !read(key);
    memory.set(key, next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // The in-memory value above still applies for this page.
    }
    listeners.forEach((listener) => listener());
  }, [key]);

  return { shown, toggle };
}
