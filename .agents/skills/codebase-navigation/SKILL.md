---
name: codebase-navigation
description: Map the easy-code-liberi browser JavaScript codebase and choose the right file before making changes.
---

# Codebase navigation

## Use when
Investigating a feature, planning edits, or explaining how the library works.

## Workflow
1. Read `README.md`, then inspect `easycode.js` and `sw.js`.
2. Find selectors (`$`, `$class`, `$id`), creation helpers (`createButton`, `renderHTML`, `createInput`), and `HTMLElement.prototype` extensions in `easycode.js`.
3. Trace service-worker registration at the end of `easycode.js`; inspect install/activate/fetch handlers in `sw.js`.
4. Identify browser dependencies (`document`, `HTMLElement`, `navigator.serviceWorker`, `window`, `clients`).
5. State affected public APIs and potential regressions before editing.

## Do not assume
There is no confirmed `package.json`, build pipeline, test suite, or module export API. Do not invent commands.
