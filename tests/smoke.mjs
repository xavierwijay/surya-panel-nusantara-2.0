import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, parse } from "node:path";
import test from "node:test";
import { productionOrigin } from "../indexing.mjs";

const files = readdirSync("dist", { recursive: true });
const read = (path) => readFileSync(join("dist", path), "utf8");

test("every preview page opts out of indexing and omits sitemap discovery", () => {
  for (const file of files.filter((name) => name.endsWith(".html"))) {
    const html = read(file);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/, file);
    assert.doesNotMatch(html, /content="index, follow"/, file);
  }
  assert.equal(
    files.some((name) => /^sitemap.*\.xml$/.test(name)),
    false,
  );
  assert.doesNotMatch(read("robots.txt"), /sitemap:|disallow:\s*\//i);
});

test("original routes, canonical origin and contact path survive the build", () => {
  for (const path of [
    "index.html",
    "company-profile/index.html",
    "portfolio/index.html",
    "404.html",
  ]) {
    const html = read(path);
    assert.match(html, /<html lang="id"/);
    assert.match(html, /<h1[ >]/);
    assert.ok(html.includes(`rel="canonical" href="${productionOrigin}/`));
    if (path !== "404.html") assert.ok(html.includes("https://wa.me/6282135720009?"));
  }
  assert.match(read("404.html"), /Halaman Tidak Ditemukan/);
  assert.match(read("projects/index.html"), /noindex/);
  const home = read("index.html");
  for (const fragment of home.matchAll(/href="\/?#([^"]+)"/g)) {
    assert.ok(home.includes(`id="${fragment[1]}"`), fragment[1]);
  }
});

test("bundles, project images and local media references resolve", () => {
  for (const ext of ["js", "css", "webp"]) {
    assert.ok(
      files.some((name) => name.endsWith("." + ext)),
      ext,
    );
  }
  for (const path of files.filter((name) => name.endsWith(".html"))) {
    for (const [, url] of read(path).matchAll(
      /(?:src|href)="(\/(?:_astro\/[^"]+|[^"]+\.(?:png|svg)))"/g,
    )) {
      assert.ok(statSync(join("dist", url)).size > 0, url);
    }
  }
  const portfolio = read("portfolio/index.html");
  const photos = readdirSync("src/assets/projects", { recursive: true }).filter((file) =>
    /\.jpe?g$/i.test(file),
  );
  assert.ok(photos.length >= 11, "preserve all original project images");
  for (const photo of photos) {
    assert.ok(portfolio.includes("/_astro/" + parse(photo).name + "."), photo);
  }
});
