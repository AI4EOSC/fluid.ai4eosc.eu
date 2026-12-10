// Fails if any internal href/src in the built site points to a missing file or anchor.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const pages = readdirSync("dist", { recursive: true }).filter((f) => f.endsWith(".html"));
const bad = [];
for (const page of pages) {
  const html = readFileSync(join("dist", page), "utf8");
  for (const [, url] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*|#[^"]+)"/g)) {
    const [path, hash] = url.split("#");
    let file = path ? join("dist", path.split("?")[0]) : join("dist", page);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file)) bad.push(`${page}: ${url}`);
    else if (hash && !readFileSync(file, "utf8").includes(`id="${hash}"`)) bad.push(`${page}: ${url}`);
  }
}
if (bad.length) {
  console.error("Broken links:\n" + bad.join("\n"));
  process.exit(1);
}
console.log(`Links OK (${pages.length} pages)`);
