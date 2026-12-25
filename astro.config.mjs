// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { productionOrigin, publicationEnabled, includeInSitemap } from "./indexing.mjs";

const publish = publicationEnabled(process.env);

export default defineConfig({
  site: productionOrigin,
  image: {
    domains: ["images.unsplash.com", "plus.unsplash.com"],
  },
  server: { headers: { "X-Robots-Tag": "noindex, nofollow" } },
  integrations: publish ? [sitemap({ filter: includeInSitemap })] : [],
  vite: {
    define: { __SPN_PUBLISH__: JSON.stringify(publish) },
    plugins: [tailwindcss()],
  },
});
