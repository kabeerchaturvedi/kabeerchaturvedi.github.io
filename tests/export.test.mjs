import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";

// Checks the built site in out/, so run `npm run build` first.
const out = new URL("../out/", import.meta.url);
const html = readFileSync(new URL("index.html", out), "utf8");
const attribute = (name) => [...html.matchAll(new RegExp(` ${name}="([^"]+)"`, "g"))].map((match) => match[1]);

test("GitHub Pages files are part of the build", () => {
  assert.equal(readFileSync(new URL("CNAME", out), "utf8").trim(), "kabeerchaturvedi.com");
  assert.ok(existsSync(new URL(".nojekyll", out)), "without .nojekyll, Pages skips the _next folder");
  assert.ok(existsSync(new URL("404.html", out)));
});

test("every section in the menu exists", () => {
  const ids = attribute("id");
  const targets = attribute("href").filter((href) => href.startsWith("#"));
  assert.ok(targets.length >= 5);
  for (const target of targets) assert.ok(ids.includes(target.slice(1)), `${target} has no section`);
});

test("every language has its own page", () => {
  for (const code of ["hi", "es", "fr", "de"]) {
    const page = readFileSync(new URL(`${code}/index.html`, out), "utf8");
    assert.ok(page.includes(`<div lang="${code}">`), `${code} is not marked as ${code}`);
    assert.ok(!page.includes("See my experience"), `${code} still has English buttons`);
  }
});

test("every local file the page uses is in the build", () => {
  const files = [...attribute("src"), ...attribute("href")].filter((path) => /^\/[^/]/.test(path));
  assert.ok(files.length > 20);
  for (const file of files) {
    assert.ok(existsSync(new URL(`.${file.split("?")[0]}`, out)), `${file} is missing`);
  }
});

// The deploy publishes hidden files too, so a .env left in public/ would go online.
test("no hidden files are published by accident", () => {
  const hidden = readdirSync(out, { recursive: true }).filter((path) => /(^|[\\/])\./.test(path));
  assert.deepEqual(hidden, [".nojekyll"]);
});
