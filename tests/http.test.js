import test from "node:test";
import assert from "node:assert/strict";
import { safeFetch, fetchJson } from "../src/http.js";

test("fetchJson parses successful JSON response", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ ok: true }), { status: 200 });
  try { assert.deepEqual(await fetchJson("https://example.test"), { ok: true }); }
  finally { globalThis.fetch = original; }
});

test("safeFetch rejects HTTP errors", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Response("no", { status: 404 });
  try { await assert.rejects(safeFetch("https://example.test"), /HTTP 404/); }
  finally { globalThis.fetch = original; }
});

test("safeFetch validates timeout", async () => {
  await assert.rejects(safeFetch("https://example.test", { timeout: -1 }), RangeError);
});

test("safeFetch respects external abort", async () => {
  const controller = new AbortController();
  controller.abort();
  const original = globalThis.fetch;
  globalThis.fetch = async (_url, options) => {
    assert.equal(options.signal.aborted, true);
    throw options.signal.reason;
  };
  try { await assert.rejects(safeFetch("https://example.test", { signal: controller.signal })); }
  finally { globalThis.fetch = original; }
});
