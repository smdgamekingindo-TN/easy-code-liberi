---
name: documentation
description: Write accurate examples and migration notes for EasyCodeJS browser globals and its service-worker-based fncton extension.
---

# Documentation

## Use when
Editing README, examples, changelogs, or API guidance.

## Workflow
1. Verify every documented API against `easycode.js`; avoid inventing packages, imports, or releases.
2. Explain the selector distinction: `$("#id")` returns an element, `$(".class")` a collection, and `$("tag")` the first element.
3. Show chainable DOM helpers with actual method names and CSS values, e.g. `createButton("Go").setBackgroundColor("navy").setColor("white")`.
4. Explain that `sw.js` requires localhost/HTTPS and that `fncton` transformation depends on an active controlling service worker; first load can differ.
5. Warn that `renderHTML` and `inHTML` are for trusted HTML, not unsanitized user input.
6. Include compatibility or migration notes for behavior changes; preserve AGPL-3.0 attribution and avoid unsupported claims.
