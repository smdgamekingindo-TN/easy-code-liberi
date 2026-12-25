/** Runtime-neutral helpers: safe to import in Node.js, browsers and React. */
export function wait(ms, { signal } = {}) {
  if (!Number.isFinite(ms) || ms < 0) return Promise.reject(new RangeError("ms must be a non-negative finite number"));
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason ?? new Error("Aborted"));
    let timer;
    const abort = () => { clearTimeout(timer); reject(signal.reason ?? new Error("Aborted")); };
    timer = setTimeout(() => { signal?.removeEventListener("abort", abort); resolve(); }, ms);
    signal?.addEventListener("abort", abort, { once: true });
  });
}
export function debounce(fn, delay = 250) {
  if (typeof fn !== "function") throw new TypeError("fn must be a function");
  if (!Number.isFinite(delay) || delay < 0) throw new RangeError("delay must be non-negative");
  let timer;
  function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => { timer = undefined; fn.apply(this, args); }, delay);
  }
  debounced.cancel = () => { clearTimeout(timer); timer = undefined; };
  return debounced;
}
export function throttle(fn, delay = 250) {
  if (typeof fn !== "function") throw new TypeError("fn must be a function");
  if (!Number.isFinite(delay) || delay < 0) throw new RangeError("delay must be non-negative");
  let last = -Infinity;
  return function(...args) {
    const now = Date.now();
    if (now - last >= delay) { last = now; return fn.apply(this, args); }
  };
}
export function clamp(value, min, max) {
  if ([value, min, max].some(v => typeof v !== "number" || Number.isNaN(v)) || min > max) throw new RangeError("invalid clamp arguments");
  return Math.min(max, Math.max(min, value));
}
export function unique(values) { return [...new Set(values)]; }
export function groupBy(values, key) {
  if (typeof key !== "function") throw new TypeError("key must be a function");
  const groups = Object.create(null);
  for (const item of values) {
    const group = String(key(item));
    if (!Object.hasOwn(groups, group)) Object.defineProperty(groups, group, { value: [], enumerable: true });
    groups[group].push(item);
  }
  return groups;
}
export function safeJsonParse(input, fallback = null) {
  try { return JSON.parse(input); } catch { return fallback; }
}
