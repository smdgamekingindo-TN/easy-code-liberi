# AI Agent Instructions — easy-code-liberi

## Project map
This is a small, browser-first JavaScript utility library, not a Node/React application.
- `easycode.js`: global DOM selectors (`$`, `$class`, `$id`), element creation helpers, chainable `HTMLElement.prototype` styling and event helpers, and service-worker registration.
- `sw.js`: service worker that intercepts JavaScript requests and replaces the custom token `fncton` with `function`.
- `README.md`: currently minimal. `LICENSE`: AGPL-3.0.

## Operating rules
1. Read the relevant source before editing. Keep the library usable as a plain browser script; do not assume a bundler, package manager, test runner, or module system exists.
2. Preserve public global names and chainability unless the task explicitly authorizes a breaking change. `$(".class")` returns an HTMLCollection, `$("#id")` returns one element, and a tag selector returns its first element. Use `$class` for class collection access.
3. Avoid unrelated refactors and do not silently change `fncton` behavior or service-worker registration.
4. Prefer `textContent` for untrusted strings. Treat `renderHTML`, `inHTML`, `quickCss`, and the service-worker JavaScript rewrite as security-sensitive.
5. Service workers require secure contexts (HTTPS or localhost) and have scope, lifecycle, caching, and fetch-failure implications. Test changes in a real browser.
6. For every change, describe behavior before/after, compatibility impact, manual checks performed, and any untested risks. Do not claim CI/tests passed when they were not run.
7. Keep changes focused, retain the AGPL-3.0 license, and never commit credentials or generated secrets.

## Relevant skills
Read the matching skill before work:
- `.agents/skills/codebase-navigation/SKILL.md`
- `.agents/skills/dom-api-maintenance/SKILL.md`
- `.agents/skills/service-worker-debugging/SKILL.md`
- `.agents/skills/testing-and-security/SKILL.md`
- `.agents/skills/documentation/SKILL.md`
