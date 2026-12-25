import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  // Crawlers must be able to read noindex on non-production HTML.
  const sitemap =
    import.meta.env.PROD && __SPN_PUBLISH__
      ? `Sitemap: ${new URL("/sitemap-index.xml", site)}\n`
      : "";
  return new Response(`User-agent: *\nAllow: /\n\n${sitemap}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
