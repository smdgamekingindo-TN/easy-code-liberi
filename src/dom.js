/** Browser-only helpers. Importing is safe during SSR; invoking requires a DOM. */
export function one(selector, root) { return (root ?? document).querySelector(selector); }
export function all(selector, root) { return [...(root ?? document).querySelectorAll(selector)]; }
export function element(tag, { text, className, attrs = {}, parent } = {}) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = String(text);
  if (className !== undefined) node.className = className;
  for (const [name, value] of Object.entries(attrs)) {
    if (/^on/i.test(name)) throw new TypeError("Event handler attributes are not supported");
    node.setAttribute(name, String(value));
  }
  if (parent) parent.appendChild(node);
  return node;
}
export function on(target, event, handler, options) {
  target.addEventListener(event, handler, options);
  return () => target.removeEventListener(event, handler, options);
}
export function ready(callback) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", callback, { once: true });
  } else callback();
}
