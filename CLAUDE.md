# Claude Code guidance

Follow [AGENTS.md](AGENTS.md) as the repository's source of truth for AI-assisted changes.

Before modifying code, inspect `easycode.js` and/or `sw.js`, then load the applicable `.agents/skills/*/SKILL.md` file.

Key invariants: this is a plain browser script; global helpers and `HTMLElement.prototype` methods form the public API; `$class` returns an HTMLCollection; the service worker rewrites `fncton` to `function` in intercepted JavaScript responses. Avoid introducing Node tooling as a prerequisite.

Report verification truthfully. For DOM and service-worker changes, recommend or perform browser checks on localhost/HTTPS; distinguish manual verification from automated tests.
