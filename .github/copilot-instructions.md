# GitHub Copilot instructions

Follow the repository root `AGENTS.md` and the task-relevant `.agents/skills/*/SKILL.md` instructions.

This repository consists of browser-side `easycode.js` and `sw.js`, not a framework app. Maintain backward compatibility with global selectors and chainable `HTMLElement.prototype` methods. Do not assume npm scripts or tests exist.

Inspect service-worker registration, scope, and response rewriting when touching `sw.js`. Treat `innerHTML`, HTML fragments, CSS text, and transformed JavaScript as untrusted-input surfaces. Never present unexecuted tests as passing.
