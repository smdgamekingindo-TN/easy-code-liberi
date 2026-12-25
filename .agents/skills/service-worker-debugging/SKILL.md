---
name: service-worker-debugging
description: Diagnose and safely change EasyCodeJS service-worker registration and fncton JavaScript response rewriting.
---

# Service-worker debugging

## Use when
Changing `sw.js`, registration in `easycode.js`, loading behavior, or the `fncton` language extension.

## Existing behavior
`easycode.js` registers `sw.js` and may reload when the page is not controlled. `sw.js` calls `skipWaiting()`, claims clients on activation, and intercepts URLs ending in `.js` except those containing `sw.js`. It fetches JavaScript as text, replaces word-boundary `fncton` with `function`, then returns a new JavaScript response.

## Workflow
1. Reproduce on localhost or HTTPS, with DevTools > Application > Service Workers and Network open.
2. Check registration errors, active controller, script scope, install/activate lifecycle, and reload loops.
3. Inspect which requests are intercepted. Account for query strings, non-OK responses, redirects, cross-origin/CORS, MIME types, fetch rejection, and lost response headers/status.
4. Check whether rewriting strings/comments or third-party scripts is possible; avoid widening interception without tests.
5. If modifying responses, preserve appropriate status and headers and make failures explicit. Avoid serving sensitive or opaque responses as rewritten JavaScript.
6. Test first load, controlled reload, offline/fetch failure, and an ordinary `.js` request plus one containing `fncton`.
7. Document breaking behavior and rollback steps; never assert offline support merely because a service worker exists.
