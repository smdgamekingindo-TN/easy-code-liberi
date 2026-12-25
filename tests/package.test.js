import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const require = createRequire(import.meta.url);

test("package metadata is public and exports have types", async () => {
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.name, "easy-code-liberi");
  assert.notEqual(pkg.private, true);
  for (const entry of [".", "./dom", "./react"]) {
    assert.ok(pkg.exports[entry].types);
    assert.ok(pkg.exports[entry].import);
  }
});

test("built ESM and CommonJS exports match", async () => {
  execFileSync(process.execPath, ["scripts/build.mjs"], { cwd: resolve(".") });
  const esm = await import(pathToFileURL(resolve("dist/index.js")).href);
  const cjs = require("../dist/index.cjs");
  assert.deepEqual(Object.keys(cjs).sort(), Object.keys(esm).sort());
  assert.equal(cjs.clamp(120, 0, 100), esm.clamp(120, 0, 100));
});

test("DOM module imports without browser globals", async () => {
  const dom = await import("../src/dom.js");
  assert.equal(typeof dom.one, "function");
});
