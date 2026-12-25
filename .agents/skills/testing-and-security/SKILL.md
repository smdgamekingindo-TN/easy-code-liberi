---
name: testing-and-security
description: Validate browser DOM helpers and service-worker transformations while reviewing injection, compatibility, and supply-chain risks.
---

# Testing and security

## Use when
Reviewing a patch, fixing a defect, or changing security-sensitive behavior.

## Checklist
1. Read the diff and map changed functions to browser-visible behavior.
2. For `easycode.js`, manually test selector return types, null/missing elements, chainable style helpers, element creation, and event listeners.
3. For `sw.js`, test controlled/uncontrolled pages, `fncton` transformation, ordinary JavaScript, non-JS requests, network errors, and registration on localhost/HTTPS.
4. Review DOM XSS risks: `renderHTML` and `inHTML` parse markup; `quickCss` writes CSS text. Prefer safe APIs for untrusted input.
5. Review the worker's response rewriting for altered semantics, content-type handling, headers/status, cross-origin behavior, and unintended interception.
6. Avoid `eval`, `new Function`, unpinned remote scripts, hardcoded secrets, and changes to licensing.
7. State precisely which checks were executed. If browser or CI is unavailable, mark them as not run and provide reproducible steps.

## Lightweight syntax checks
Where Node is available, `node --check easycode.js` and `node --check sw.js` check syntax only; they do not test browser behavior. Do not require Node to use the library.
