import test from "node:test";
import assert from "node:assert/strict";
import { createStorage, memoryStorage } from "../src/storage.js";

test("storage supports JSON round trips and missing fallback", async () => {
  const storage = createStorage(memoryStorage());
  assert.equal(await storage.get("missing", "default"), "default");
  await storage.set("user", { name: "Arc", roles: ["dev"] });
  assert.deepEqual(await storage.get("user"), { name: "Arc", roles: ["dev"] });
  await storage.remove("user");
  assert.equal(await storage.get("user"), null);
});

test("storage accepts asynchronous adapters", async () => {
  const data = new Map();
  const storage = createStorage({
    async getItem(k) { return data.get(k) ?? null; },
    async setItem(k, v) { data.set(k, v); },
    async removeItem(k) { data.delete(k); }
  });
  await storage.set("count", 42);
  assert.equal(await storage.get("count"), 42);
});

test("storage handles malformed JSON and invalid values", async () => {
  const adapter = memoryStorage();
  adapter.setItem("broken", "{bad");
  const storage = createStorage(adapter);
  assert.equal(await storage.get("broken", 5), 5);
  await assert.rejects(storage.set("undefined", undefined), TypeError);
});

test("storage validates adapter", () => {
  assert.throws(() => createStorage({}), TypeError);
});
