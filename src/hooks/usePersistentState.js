import { useEffect, useState } from "react";

// Like useState, but remembers the value in localStorage. Works even when storage is blocked.
export function usePersistentState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* private window or blocked storage: keep it in memory only */
    }
  }, [key, value]);

  return [value, setValue];
}
