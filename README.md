# EasyCodeJS — easy-code-liberi

A small browser-side JavaScript helper library for writing less DOM boilerplate. This fork adds bug fixes and convenience methods while keeping the original global APIs.

## Upstream attribution and license

This project is a modified fork of [bijkarprogramyt/easy-code-liberi](https://github.com/bijkarprogramyt/easy-code-liberi), the original EasyCodeJS project by GitHub user [bijkarprogramyt](https://github.com/bijkarprogramyt). Credit for the original browser helper and its underlying work belongs to its original author(s). This fork preserves the legacy API while adding bug fixes, modern JavaScript and Node.js utilities, TypeScript declarations, DOM helpers, React hooks, packaging, and tests. These changes are made in this fork; they should not be attributed to the upstream author.

The original repository and this modified fork are distributed under the **GNU Affero General Public License version 3 (AGPL-3.0-only)**. See [LICENSE](LICENSE) for the full terms. Existing copyright and license notices must be preserved. Source for this modified version is available in this repository.

## Getting started

Put `easycode.js` and `sw.js` together and load the library from an HTML page:

```html
<script src="./easycode.js"></script>
<script>
  createButton("Hello").setBackgroundColor("navy").setColor("white");
  createInput("Starting value").setPlaceholder("Type here");
  createElement("p", "Welcome!", document.body);
</script>
```

The library uses browser globals and extends `HTMLElement.prototype`. No npm installation is required. Load it after the DOM elements you intend to access, or use `defer`.

## Selectors

```js
$("#heading");        // element by ID
$(".item");           // live HTMLCollection by class
$("button");          // first button element
$id("#heading");      // element by ID
$class(".item");      // HTMLCollection
$one(".item.active"); // NEW: first match using CSS selector
$all(".item");        // NEW: static NodeList of matches
```

## Elements and chainable styling

```js
var button = createButton("Save")
  .setBackgroundColor("green")
  .setColor("white")
  .setPadding("10px")
  .setBorderRadius("8px")
  .addClass("action")
  .setEvent("click", function() { console.log("Saved"); });

var input = createInput("Hello").setPlaceholder("Your name");
var fileInput = createInput().openFile(".png,.jpg");
var note = createElement("p", "Safe text", document.body);
note.toggleClass("highlight").setAttributeValue("title", "Note");
```

New chainable methods: `addClass`, `removeClass`, `toggleClass`, `setAttributeValue`, `setPlaceholder`, and correctly spelled `setAccept` (the old `setAcsept` name remains supported).

## Service worker and custom keyword

The optional `sw.js` service worker transforms the word `fncton` into `function` in same-origin JavaScript responses. Service workers generally require HTTPS or localhost, an eligible scope, and a controlled page. The first page load may not be controlled; reload once if testing the custom keyword. The library no longer forces an automatic reload. Be aware this is a textual substitution, not a JavaScript parser: it can also replace the word inside comments or strings.

## Security and compatibility

Use `setTextElement`, `textContent`, or `createElement` for untrusted text. `inHTML` and `renderHTML` parse HTML and should only receive trusted/sanitized markup.

The fork preserves the existing selector behavior and the historic `setAcsept` spelling. Changes to service-worker registration and fetch interception should be browser-tested before production use. This project is licensed under AGPL-3.0; see the repository license.

## Modern JavaScript, TypeScript, Node.js, and React

The original `easycode.js` global browser script remains available. New code can use **importable, environment-specific modules**. This fork is published as **`easy-code-liberi@0.1.0`** on npm and **`@smdgamekingindo-tn/easy-code-liberi@0.1.0`** on GitHub Packages. Install from npm with `npm install easy-code-liberi`.

### JavaScript (ES modules)

```js
import { debounce, unique, groupBy, wait } from "easy-code-liberi";
const search = debounce(query => console.log(query), 300);
search("hello");
console.log(unique([1, 1, 2]));
await wait(100);
```

### Node.js (CommonJS)

```js
const { clamp, safeJsonParse } = require("easy-code-liberi");
console.log(clamp(120, 0, 100));
console.log(safeJsonParse('{"ok":true}'));
```

### TypeScript

```ts
import { groupBy, debounce } from "easy-code-liberi";
const byRole = groupBy([{ role: "admin" }, { role: "user" }], user => user.role);
const log = debounce((message: string) => console.log(message), 200);
```

The `src/*.d.ts` files provide type declarations. In TypeScript projects, resolve the package root or matching local module declaration using your existing configuration.

### Browser DOM (modern module)

```js
import { one, all, element, on, ready } from "easy-code-liberi/dom";
ready(() => {
  const button = element("button", { text: "Save", parent: document.body });
  const unsubscribe = on(button, "click", () => console.log("Saved"));
});
```

### React

```jsx
import { useState } from "react";
import { useDebounce, useLocalStorage } from "easy-code-liberi/react";
function Search() {
  const [query, setQuery] = useState("");
  const delayed = useDebounce(query, 300);
  const [theme, setTheme] = useLocalStorage("theme", "light");
  return <div>
    <input value={query} onChange={event => setQuery(event.target.value)} />
    <p>Search: {delayed}</p>
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>{theme}</button>
  </div>;
}
```

The React entry requires React 18+ installed in the consuming project. React hooks do not patch `HTMLElement.prototype`. For SSR, storage is read after hydration.

### Cross-platform HTTP helpers (upcoming release; source branch only)

The new `easy-code-liberi/http` entry point is being prepared for the next version. It requires a Fetch API implementation (built into modern browsers and Node.js 20+). It is **not available in npm v0.1.0** yet.

```js
import { fetchJson, safeFetch } from "easy-code-liberi/http";
const data = await fetchJson("/api/items", { timeout: 5000 });
const response = await safeFetch("/api/health");
```

`safeFetch` rejects non-2xx HTTP responses and supports an external AbortSignal or a timeout. `fetchJson` parses JSON from the response. Neither function retries requests automatically.

### Cross-platform storage (upcoming release; source branch only)

Use the same async API with browser localStorage, React Native AsyncStorage, or an in-memory adapter:

```js
import { createStorage, memoryStorage } from "easy-code-liberi/storage";
const storage = createStorage(memoryStorage());
await storage.set("settings", { theme: "dark" });
console.log(await storage.get("settings", { theme: "light" }));

// Browser: createStorage(window.localStorage)
// React Native: createStorage(AsyncStorage) from @react-native-async-storage/async-storage
```

This entry point is **not yet available in the published v0.1.0**. Storage values are JSON-serialized; do not use it to store secrets or authentication tokens without platform-appropriate secure storage. In-memory data is not persistent.

### Input validation helpers (upcoming release; source branch only)

```js
import { isEmail, isUrl, isEmpty, validate } from "easy-code-liberi/validate";

isEmail("dev@example.com"); // true
isUrl("https://example.com"); // true
isEmpty([]); // true
validate("abc", { required: true, minLength: 5 }); // ["Minimum length is 5"]
```

These are lightweight convenience checks, not full email standards validation, URL security policy, or server-side authorization. **Not yet available in npm v0.1.0.**

### Platform compatibility checks

The repository includes smoke tests for importing the universal modules in a Node.js environment without browser globals (a useful SSR safeguard), package entry-point completeness, and an asynchronous storage adapter shaped like React Native AsyncStorage. These are **not** substitutes for testing inside a real Next.js, Expo, or React Native application. Framework integration tests remain on the roadmap.

### Validation

With Node.js 20+ installed, run `npm test`, `npm run check`, `npm run build`, and `npm pack --dry-run` from the repository root. These commands check the universal helpers and syntax; they do not replace browser, React integration, or TypeScript compiler testing. The original service-worker-based `fncton` feature is browser-only and does not work in Node.js or during server-side rendering.

## npm release preparation

The npm package name is [`easy-code-liberi`](https://www.npmjs.com/package/easy-code-liberi), first published at version `0.1.0`. The package uses `dist/` for generated ESM, CommonJS, and TypeScript declarations; `npm run build` generates it from `src/`. The `prepack` script builds automatically for packing or publishing. The original browser script is exposed separately as `easy-code-liberi/legacy`, and the modern subpaths are `easy-code-liberi/dom` and `easy-code-liberi/react`. See [release checklist](docs/RELEASING.md) and [changelog](CHANGELOG.md). Version `0.1.0` is also available from GitHub Packages under the scoped name `@smdgamekingindo-tn/easy-code-liberi`. GitHub Packages installation requires a registry mapping for that scope and appropriate package access.
