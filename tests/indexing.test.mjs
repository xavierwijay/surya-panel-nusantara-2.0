import test from "node:test";
import assert from "node:assert/strict";
import { productionOrigin, publicationEnabled, includeInSitemap } from "../indexing.mjs";

test("only explicitly authorized production builds qualify", () => {
  const allowed = { VERCEL_ENV: "production", SPN_INDEXABLE_ORIGIN: productionOrigin };
  assert.equal(publicationEnabled(allowed), true);
  for (const environment of [
    {},
    { NODE_ENV: "production" },
    { VERCEL_ENV: "production" },
    { ...allowed, VERCEL_ENV: "preview" },
    { ...allowed, VERCEL_ENV: "development" },
    { ...allowed, SPN_INDEXABLE_ORIGIN: productionOrigin + ".invalid" },
  ]) {
    assert.equal(publicationEnabled(environment), false);
  }
});

test("sitemap excludes the legacy stub and error pages", () => {
  for (const path of ["/projects", "/projects/", "/404", "/404/", "/404.html"]) {
    assert.equal(includeInSitemap(productionOrigin + path), false);
  }
  for (const path of ["/", "/portfolio/", "/company-profile/"]) {
    assert.equal(includeInSitemap(productionOrigin + path), true);
  }
});
