import assert from "node:assert/strict";
import test from "node:test";

import { htmlDocument, isHttpUrl } from "../app/lib/checks.mjs";

test("only http and https pass", () => {
  assert.equal(isHttpUrl("https://example.com/ad"), true);
  assert.equal(isHttpUrl("http://example.com/ad"), true);
  assert.equal(isHttpUrl("javascript:alert(1)"), false);
  assert.equal(isHttpUrl("file:///tmp/ad.html"), false);
  assert.equal(isHttpUrl("not a url"), false);
});

test("a preamble before the doctype is dropped", () => {
  const html = htmlDocument("Here is the page:\n```html\n<!DOCTYPE html><p>Hi</p>\n```");
  assert.equal(html.startsWith("<!DOCTYPE html>"), true);
  assert.equal(html.includes("Here is the page"), false);
  assert.equal(html.includes("```"), false);
});
