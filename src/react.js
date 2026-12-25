import { useEffect, useRef, useState } from "react";

/** Debounced value without DOM mutation; safe for React's rendering model. */
export function useDebounce(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

/** SSR-safe localStorage-backed state. Storage failures are ignored. */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const initialized = useRef(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(key);
      setValue(raw === null ? initialValue : JSON.parse(raw));
    } catch { setValue(initialValue); }
    initialized.current = true;
  }, [key]);
  useEffect(() => {
    if (!initialized.current || typeof window === "undefined") return;
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
  }, [key, value]);
  return [value, setValue];
}
