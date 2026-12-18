import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "https://tendedasole.it";
const read = (file) => readFileSync(join(ROOT, file), "utf8");
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const sitemap = read("public/sitemap.xml");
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
  assert.match(read("public/robots.txt"), new RegExp(`^Sitemap: ${BASE}/sitemap\\.xml$`, "m"));
});

for (const page of pages) {
  test(`${page.file}: canonical, og:url e meta base`, () => {
    const html = read(page.file);

    assert.match(
      html,
      new RegExp(`<link rel="canonical" href="${escapeRegExp(page.url)}"`),
      "canonical errato"
    );
    assert.match(
      html,
      new RegExp(`<meta property="og:url" content="${escapeRegExp(page.url)}"`),
      "og:url errato"
    );
    assert.match(html, /<html lang="it">/);
    assert.match(html, /<meta name="description" content="[^"]{50,}/);
    assert.doesNotMatch(html, /\?v=/, "niente cache ?v=: usa gli hash di Vite");
    assert.doesNotMatch(html, /assets\/css\/style\.css/);
    assert.doesNotMatch(html, /assets\/js\/main\.js/);
  });
}

test("index.html: entry React di Vite", () => {
  const html = read("index.html");
  assert.match(html, /<div id="root"><\/div>/);
  assert.match(html, /<script type="module" src="\/src\/main\.jsx">/);
});

test("file statici presenti in public/", () => {
  for (const file of [
    "public/img/hero.jpg",
    "public/img/pergotenda.jpg",
    "public/img/tenda-interno.jpg",
    "public/img/zanzariera.jpg",
    "public/favicon.svg",
    "public/robots.txt",
    "public/sitemap.xml",
  ]) {
    assert.ok(existsSync(join(ROOT, file)), `manca ${file}`);
  }
});

test("nessun riferimento a Cloudflare nelle pagine", () => {
  for (const file of ["index.html", "privacy/index.html"]) {
    assert.doesNotMatch(read(file), /cloudflare/i, `${file} cita Cloudflare`);
  }
});
