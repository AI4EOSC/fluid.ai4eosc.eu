// The parts of GUIDELINES.md that a machine can check. They run with `npm test`, also before every deploy.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("..", import.meta.url));
const files = readdirSync(src, { recursive: true, encoding: "utf8" })
  .filter((f) => /\.(astro|css|ts)$/.test(f) && !f.endsWith(".test.ts"))
  .map((f) => ({ name: f, code: readFileSync(join(src, f), "utf8") }));

// The brand palette and the shades of its artwork (waves, gradients, sharing pictures).
const palette = new Set((
  "000 fff ffffff 0b2a4a 1e9aa0 e9557a 0e7fb0 4c5b68 eaf5fb 24313d bfdcea 6fcbf2 " +
  "0b3d63 1786b2 1e93c0 52bdec 7cd4ee 8fd0f5 9edcf9 bfe6fd c4e7fc d3eefe d6edfd d8eefd eef8ff f4fafd"
).split(" "));

test("no colour outside the palette (GUIDELINES.md, section 2)", () => {
  const found = files.flatMap(({ name, code }) =>
    [...code.matchAll(/(?:#|%23)([0-9a-f]{6}|[0-9a-f]{3})(?![\w-])/gi)]
      .filter((m) => !palette.has(m[1].toLowerCase()))
      .map((m) => `${name}: #${m[1]}`));
  assert.deepEqual(found, []);
});

test("every CSS variable in use is defined (GUIDELINES.md, section 12)", () => {
  const all = files.map((f) => f.code).join("\n");
  const defined = new Set([...all.matchAll(/(--[\w-]+)\s*:|setProperty\("(--[\w-]+)/g)].map((m) => m[1] ?? m[2]));
  // var(--x, fallback) is allowed to be undefined
  const missing = [...new Set([...all.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]))].filter((v) => !defined.has(v));
  assert.deepEqual(missing, []);
});

test("fonts are self-hosted (GUIDELINES.md, section 3)", () => {
  assert.deepEqual(files.filter((f) => /fonts\.(googleapis|gstatic)\.com|use\.typekit/.test(f.code)).map((f) => f.name), []);
});
