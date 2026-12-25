import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { wait, debounce, throttle, clamp, unique, groupBy, safeJsonParse } from "../src/index.js";
const require = createRequire(import.meta.url);
test("ESM and CommonJS both load", () => {
  assert.equal(require("../src/index.cjs").clamp(12, 0, 10), 10);
  assert.equal(clamp(-1, 0, 10), 0);
});
test("unique, groupBy, safeJsonParse", () => {
  assert.deepEqual(unique([1, 1, 2]), [1, 2]);
  assert.deepEqual([...groupBy(["a", "ab"], x => x.length)["1"]], ["a"]);
  assert.deepEqual(safeJsonParse("{", { ok: false }), { ok: false });
});
test("debounce only calls last invocation", async () => {
  const calls = [];
  const fn = debounce(x => calls.push(x), 10);
  fn(1); fn(2); await wait(35);
  assert.deepEqual(calls, [2]);
});
test("throttle suppresses immediate repeat", () => {
  let count = 0;
  const fn = throttle(() => ++count, 1000);
  fn(); fn();
  assert.equal(count, 1);
});
test("wait aborts", async () => {
  const controller = new AbortController();
  const pending = wait(1000, { signal: controller.signal });
  controller.abort();
  await assert.rejects(pending);
});
