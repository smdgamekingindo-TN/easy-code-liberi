---
name: dom-api-maintenance
description: Safely modify EasyCodeJS selectors, element factories, and chainable DOM styling/event methods.
---

# DOM API maintenance

## Use when
Changing `easycode.js` selectors, DOM creation, styles, or events.

## Existing contracts
- `$("#id")`: element or null.
- `$(".class")`: live HTMLCollection; do not assume array indexing through a custom wrapper.
- `$("tag")`: first matching tag.
- `$class("name")` and `$class(".name")`: HTMLCollection.
- `$id("name")` and `$id("#name")`: element or null.
- Most `HTMLElement.prototype` methods return `this` for chaining; aliases include `sizeWh`, `sizeWhPx`, `setCenterAlign`, and `setFontWeight`.

## Workflow
1. Locate existing method and callers; preserve its name, argument meaning, and return type.
2. Keep styles assigned via DOM style properties; preserve CSS unit conventions (some methods accept strings, `*Px` helpers add px for numbers).
3. Prefer `textContent` for user-controlled content. Never interpolate untrusted strings into `inHTML` or `renderHTML` without explicit sanitization.
4. If fixing a bug, note compatibility implications. Existing examples of suspicious code include `createInput` not setting a value and `setAcsept` spelling; do not change them incidentally.
5. Verify selectors, chaining, and element creation in a browser with a small HTML fixture.

## Example manual checks
Check `$id` with and without '#', `$class` with and without '.', `$("div")`, `createButton`, and `document.createElement("div").setColor("red").setMarginPx(4)`.
