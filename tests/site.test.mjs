import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "https://tendedasole.it";
const read = (file) => readFileSync(join(ROOT, file), "utf8");

const sitemap = read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const pages = urls.map((url) => ({
  url,
  file: url === `${BASE}/` ? "index.html" : `${url.slice(BASE.length + 1)}index.html`,
}));

test("sitemap: ogni URL ha una pagina sul disco", () => {
  assert.ok(pages.length > 0, "sitemap.xml non ha URL");
  for (const page of pages) {
    assert.ok(existsSync(join(ROOT, page.file)), `manca ${page.file} per ${page.url}`);
  }
});

test("sitemap: lastmod in formato ISO", () => {
  const dates = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  assert.equal(dates.length, urls.length, "ogni URL deve avere lastmod");
  for (const date of dates) assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
});

test("robots.txt: riga Sitemap assoluta", () => {
  assert.match(read("robots.txt"), new RegExp(`^Sitemap: ${BASE}/sitemap\\.xml$`, "m"));
});

for (const page of pages) {
  test(`${page.file}: canonical, og:url e versione cache`, () => {
    const html = read(page.file);

    assert.match(html, new RegExp(`<link rel="canonical" href="${page.url}"`), "canonical errato");
    assert.match(html, new RegExp(`<meta property="og:url" content="${page.url}"`), "og:url errato");
    assert.match(html, /<html lang="it">/);
    assert.match(html, /<meta name="description" content="[^"]{50,}/);

    for (const asset of ["assets/css/style.css", "assets/js/main.js"]) {
      const versions = [...html.matchAll(new RegExp(`${asset.replace(/[./]/g, "\\$&")}\\?v=([\\w-]+)`, "g"))];
      assert.equal(versions.length, 1, `${asset} deve avere esattamente un ?v=`);
      assert.equal(versions[0][1], "20261212-1", `versione cache diversa per ${asset}`);
    }
  });
}
