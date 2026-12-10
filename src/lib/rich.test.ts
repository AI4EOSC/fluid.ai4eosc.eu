import { test } from "node:test";
import assert from "node:assert/strict";
import { rich } from "./rich.ts";
import { words } from "./words.ts";

test("highlight and links", () => {
  assert.equal(rich("a *b* [c](/d/)"), 'a <em>b</em> <a href="/d/">c</a>');
});
test("html typed by an editor stays text, and unsafe links are not made", () => {
  assert.equal(rich('<img onerror="x">'), "&lt;img onerror=&quot;x&quot;&gt;");
  assert.equal(rich("[x](javascript:alert(1))"), "[x](javascript:alert(1))");
});
test("search words ignore case and accents", () => {
  assert.deepEqual(words("Liège, 14-10 AI-ready"), ["liege", "14", "10", "ai", "ready"]);
});
