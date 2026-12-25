# EasyCodeJS — easy-code-liberi

A small browser-side JavaScript helper library for writing less DOM boilerplate. This fork adds bug fixes and convenience methods while keeping the original global APIs.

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
