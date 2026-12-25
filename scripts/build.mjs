import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { join } from "node:path";

const source = "src";
const target = "dist";
await mkdir(target, { recursive: true });
for (const name of ["index.js", "index.d.ts", "dom.js", "dom.d.ts", "react.js", "react.d.ts", "http.js", "http.d.ts", "storage.js", "storage.d.ts", "validate.js", "validate.d.ts"]) {
  await copyFile(join(source, name), join(target, name));
}

// Build CommonJS from the same ESM source, avoiding a second implementation.
const esm = await readFile(join(source, "index.js"), "utf8");
const exports = [...esm.matchAll(/^export function ([A-Za-z_$][\w$]*)\(/gm)].map(match => match[1]);
if (exports.length === 0) throw new Error("No named functions found in src/index.js");
const cjs = '"use strict";\n' + esm.replace(/^export function /gm, "function ") +
  '\nmodule.exports = { ' + exports.join(", ") + ' };\n';
await writeFile(join(target, "index.cjs"), cjs);
console.log("Built dist/ with " + exports.length + " universal exports");
