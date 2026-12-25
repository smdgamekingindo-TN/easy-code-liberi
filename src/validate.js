/** Dependency-free, runtime-neutral input validation helpers. */
export function isEmail(value) {
  if (typeof value !== "string" || value.length > 254 || value.includes(" ")) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Checks whether a string is an absolute http(s) URL. */
export function isUrl(value) {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && Boolean(url.hostname);
  } catch { return false; }
}

export function isEmpty(value) {
  if (value == null) return true;
  if (typeof value === "string" || Array.isArray(value)) return value.length === 0;
  if (value instanceof Map || value instanceof Set) return value.size === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
}

/** Returns a list of error messages; an empty list means the value passed. */
export function validate(value, rules = {}) {
  if (rules === null || typeof rules !== "object" || Array.isArray(rules)) {
    throw new TypeError("rules must be an object");
  }
  const errors = [];
  const missing = value == null || (typeof value === "string" && value.trim() === "");
  if (rules.required && missing) errors.push("Value is required");
  if (missing) return errors;
  if (rules.type && typeof value !== rules.type) errors.push(`Expected ${rules.type}`);
  if (rules.minLength !== undefined && (typeof value?.length !== "number" || value.length < rules.minLength)) errors.push(`Minimum length is ${rules.minLength}`);
  if (rules.maxLength !== undefined && (typeof value?.length !== "number" || value.length > rules.maxLength)) errors.push(`Maximum length is ${rules.maxLength}`);
  if (rules.email && !isEmail(value)) errors.push("Invalid email");
  if (rules.url && !isUrl(value)) errors.push("Invalid URL");
  if (rules.min !== undefined && (typeof value !== "number" || value < rules.min)) errors.push(`Minimum value is ${rules.min}`);
  if (rules.max !== undefined && (typeof value !== "number" || value > rules.max)) errors.push(`Maximum value is ${rules.max}`);
  return errors;
}
