/** Cross-runtime HTTP helpers for environments with Fetch API (browser, Node 20+, workers). */
export async function safeFetch(url, options = {}) {
  const { timeout, ...init } = options;
  if (timeout !== undefined && (!Number.isFinite(timeout) || timeout < 0)) {
    throw new RangeError("timeout must be a non-negative finite number");
  }
  const controller = new AbortController();
  const external = init.signal;
  if (external?.aborted) controller.abort(external.reason);
  const onAbort = () => controller.abort(external.reason);
  external?.addEventListener("abort", onAbort, { once: true });
  const timer = timeout === undefined ? undefined : setTimeout(() => controller.abort(new Error("Request timed out")), timeout);
  try {
    const response = await fetch(url, { ...init, signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`.trim());
    return response;
  } finally {
    if (timer !== undefined) clearTimeout(timer);
    external?.removeEventListener("abort", onAbort);
  }
}

export async function fetchJson(url, options = {}) {
  const response = await safeFetch(url, options);
  return response.json();
}
