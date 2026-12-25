/** Async storage facade: supports browser Storage, React Native AsyncStorage, or custom adapters. */
export function createStorage(adapter) {
  if (!adapter || typeof adapter.getItem !== "function" || typeof adapter.setItem !== "function" || typeof adapter.removeItem !== "function") {
    throw new TypeError("adapter must implement getItem, setItem and removeItem");
  }
  return {
    async get(key, fallback = null) {
      const raw = await adapter.getItem(String(key));
      if (raw == null) return fallback;
      try { return JSON.parse(raw); } catch { return fallback; }
    },
    async set(key, value) {
      const serialized = JSON.stringify(value);
      if (serialized === undefined) throw new TypeError("value must be JSON-serializable");
      await adapter.setItem(String(key), serialized);
    },
    async remove(key) { await adapter.removeItem(String(key)); }
  };
}

/** Volatile in-memory adapter, useful in tests and server-side request scopes. */
export function memoryStorage() {
  const values = new Map();
  return {
    getItem(key) { return values.has(String(key)) ? values.get(String(key)) : null; },
    setItem(key, value) { values.set(String(key), String(value)); },
    removeItem(key) { values.delete(String(key)); },
    clear() { values.clear(); }
  };
}
