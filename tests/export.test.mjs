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
  const sizes = [...html.matchAll(/ srcset="([^"]+)"/gi)].flatMap((match) => match[1].split(",").map((entry) => entry.trim().split(" ")[0]));
  const files = [...attribute("src"), ...attribute("href"), ...sizes].filter((path) => /^\/[^/]/.test(path));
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

const pages = { "/": "index.html", "/hi/": "hi/index.html", "/es/": "es/index.html", "/fr/": "fr/index.html", "/de/": "de/index.html" };
const read = (file) => readFileSync(new URL(file, out), "utf8");
const find = (page, pattern) => page.match(pattern)?.[1];

test("every page has its own title, description and address", () => {
  const seen = new Set();
  for (const [path, file] of Object.entries(pages)) {
    const page = read(file);
    const title = find(page, /<title>([^<]+)<\/title>/);
    const description = find(page, /<meta name="description" content="([^"]+)"/);
    assert.ok(title.length > 30, `${path} has a short title: ${title}`);
    assert.ok(description.length > 70 && description.length <= 160, `${path} description is ${description.length} letters`);
    assert.ok(!seen.has(title) && !seen.has(description), `${path} repeats another page`);
    seen.add(title).add(description);
    assert.equal(find(page, /<link rel="canonical" href="([^"]+)"/), `https://kabeerchaturvedi.com${path}`);
  }
});

test("the sitemap lists exactly the pages that exist, and robots.txt points to it", () => {
  const listed = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  assert.deepEqual(listed.sort(), Object.keys(pages).sort());
  const robots = read("robots.txt");
  assert.match(robots, /^Sitemap: https:\/\/kabeerchaturvedi\.com\/sitemap\.xml$/m);
  assert.doesNotMatch(robots, /^Disallow: \S/m);
});

test("structured data is valid JSON and only says what the page says", () => {
  for (const file of Object.values(pages)) {
    const page = read(file);
    const graph = JSON.parse(find(page, /<script type="application\/ld\+json">(.*?)<\/script>/s))["@graph"];
    const person = graph.find((item) => item["@type"] === "Person");
    const visible = page.replace(/<script.*?<\/script>/gs, "").replaceAll("&amp;", "&");
    for (const text of [person.worksFor.name, ...person.knowsAbout]) assert.ok(visible.includes(text), `${text} is not on ${file}`);
    for (const link of person.sameAs) assert.ok(visible.includes(`href="${link}"`), `${link} is not on ${file}`);
    assert.ok(existsSync(new URL(`.${new URL(person.image).pathname}`, out)));
  }
  assert.ok(html.toLowerCase().includes(JSON.parse(find(html, /ld\+json">(.*?)<\/script>/s))["@graph"][0].jobTitle.toLowerCase()));
});

test("the share image exists at the size link previews expect", () => {
  assert.ok(existsSync(new URL("images/kabeer-chaturvedi-share.jpg", out)));
  assert.match(html, /property="og:image:width" content="1200"/);
});

test("every language is a plain link, and nobody is moved by their browser's language", () => {
  for (const path of Object.keys(pages)) assert.ok(attribute("href").includes(path), `${path} is not linked`);
  assert.ok(!html.includes("navigator.languages"));
});
