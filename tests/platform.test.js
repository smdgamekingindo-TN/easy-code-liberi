import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { createStorage } from "../src/storage.js";

test("all advertised module entry points have built files and type declarations", async () => {
  execFileSync(process.execPath, ["scripts/build.mjs"], { cwd: new URL("..", import.meta.url) });
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  for (const name of ["./dom", "./react", "./http", "./storage", "./validate"]) {
    const entry = pkg.exports[name];
    assert.ok(entry?.import && entry?.types, `missing exports for ${name}`);
    for (const path of [entry.import, entry.types]) {
      await readFile(new URL(`../${path}`, import.meta.url));
    }
  }
});

test("server-side import of universal modules requires no window or document", () => {
  execFileSync(process.execPath, ["scripts/build.mjs"], { cwd: new URL("..", import.meta.url) });
  const code = `
    delete globalThis.window;
    delete globalThis.document;
    const [core, dom, http, storage, validate] = await Promise.all([
      import("./dist/index.js"), import("./dist/dom.js"),
      import("./dist/http.js"), import("./dist/storage.js"),
      import("./dist/validate.js")
    ]);
    if (core.clamp(11, 0, 10) !== 10 || typeof dom.one !== "function" ||
        typeof http.fetchJson !== "function" ||
        typeof storage.createStorage !== "function" ||
        !validate.isEmail("a@example.com")) process.exit(1);
  `;
  execFileSync(process.execPath, ["--input-type=module", "-e", code], {
    cwd: new URL("..", import.meta.url), stdio: "pipe"
  });
});

test("React Native-style async storage adapter works without browser globals", async () => {
  const values = new Map();
  const asyncStorage = {
    async getItem(key) { return values.get(key) ?? null; },
    async setItem(key, value) { values.set(key, value); },
    async removeItem(key) { values.delete(key); }
  };
  const storage = createStorage(asyncStorage);
  await storage.set("settings", { notifications: true });
  assert.deepEqual(await storage.get("settings"), { notifications: true });
  await storage.remove("settings");
  assert.equal(await storage.get("settings", "missing"), "missing");
});
