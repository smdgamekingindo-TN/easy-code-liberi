import test from "node:test";
import assert from "node:assert/strict";
import { isEmail, isUrl, isEmpty, validate } from "../src/validate.js";

test("isEmail checks basic email shape", () => {
  assert.equal(isEmail("dev@example.com"), true);
  assert.equal(isEmail("not-an-email"), false);
  assert.equal(isEmail("a b@example.com"), false);
});

test("isUrl accepts absolute http(s) only", () => {
  assert.equal(isUrl("https://example.com/path"), true);
  assert.equal(isUrl("javascript:alert(1)"), false);
  assert.equal(isUrl("/relative"), false);
});

test("isEmpty handles common containers", () => {
  assert.equal(isEmpty(null), true);
  assert.equal(isEmpty([]), true);
  assert.equal(isEmpty(new Map()), true);
  assert.equal(isEmpty({ a: 1 }), false);
  assert.equal(isEmpty(0), false);
});

test("validate returns readable rule errors", () => {
  assert.deepEqual(validate("", { required: true }), ["Value is required"]);
  assert.deepEqual(validate("a", { minLength: 2 }), ["Minimum length is 2"]);
  assert.deepEqual(validate(4, { min: 5 }), ["Minimum value is 5"]);
  assert.deepEqual(validate("dev@example.com", { required: true, email: true }), []);
  assert.throws(() => validate("x", null), TypeError);
});
