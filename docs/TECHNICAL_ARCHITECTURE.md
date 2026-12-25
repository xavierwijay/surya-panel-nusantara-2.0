# Proposed technical architecture

> **25 December 2026 · Phase 2 review.** The [implementation and local results](PHASE_2_REPORT.md) supersede the earlier baseline and candidate versions below. PR #1 is merged. Modernization awaits its own review.

[Review guide](../README.md) · Compatibility snapshot, 24 December 2026

## Baseline and candidate stack

The [manifest](https://github.com/xavierwijay/surya-panel-nusantara/blob/901738e2d24f29f7ace5de6b9014a96866aa72a9/package.json) is ESM. It has dev, build, preview and Astro commands only. The [v3 npm lock](https://github.com/xavierwijay/surya-panel-nusantara/blob/901738e2d24f29f7ace5de6b9014a96866aa72a9/package-lock.json) contains 410 package records including the root. No explicit Node pin, standalone type check, formatting, lint, unit, browser or CI setup exists. The editor config recommends Astro and launches its development server. The observed workstation has Node 24.22.1 and npm 11.19.1. CI and hosting runtimes remain unknown.

Registry metadata and official migration guides support these **candidates**. Compatibility still requires a clean dependency resolution, production build and browser tests. Recheck stable tags, engine ranges, security advisories and peers when implementation begins.

| Area | Source lock | Proposed evaluation and reason |
| --- | --- | --- |
| Astro | 5.16.6 with Vite 6.4.1 | Establish baseline, then evaluate current 5.x patch, [6.4.8](https://registry.npmjs.org/astro/6.4.8) and [7.5.3](https://registry.npmjs.org/astro/7.5.3) in separate steps. The latter requires Node ≥22.23.4 and npm ≥9.6.5. Pin a supported patched Node 24.x consistently. |
| Tailwind and Vite plugin | Both 4.1.18 | Keep the [official plugin approach](https://tailwindcss.com/docs/installation/framework-guides/astro). The [locked plugin](https://registry.npmjs.org/@tailwindcss%2fvite/4.1.18) permits Vite 5.2–7. Upgrade both together to evaluate [4.3.5](https://registry.npmjs.org/@tailwindcss%2fvite/4.3.5) before Vite 8. Avoid peer overrides. |
| TypeScript | Strict Astro config. 5.9.3 transitive. No checker. | Declare a direct compatible compiler. [Astro Check 0.9.12](https://registry.npmjs.org/@astrojs%2fcheck/0.9.12) accepts TS 5 or 6. Start with 5.9.3, test [6.0.3](https://registry.npmjs.org/typescript/6.0.3) with the chosen lint and test stack. Registry latest 7.1.2 falls outside this peer range. |
| Sitemap | 3.6.1 | Evaluate [3.7.8](https://registry.npmjs.org/@astrojs%2fsitemap/3.7.8) and [filters](https://docs.astro.build/en/guides/integrations-guide/sitemap/) with the final site URL, slash convention and page exclusions. |
| Animation | AOS 2.3.4 with @types/aos 3.0.7 | Replace page-wide initialization with CSS and local enhancement after matching intended behavior. Remove package, types, CSS and data attributes together. |
| Data and images | Zod 3.25.76 and Sharp 0.34.5 transitive | Use framework-provided validation and image processing. Test native builds on macOS and Linux and verify rendered source sets. |

[Astro 6](https://docs.astro.build/en/guides/upgrade-to/v6/) moves to Vite 7 and Zod 4. There are no existing collection schemas to port. [Astro 7](https://docs.astro.build/en/guides/upgrade-to/v7/) moves to Vite 8, changes CSS minification and defaults to Sätteri for Markdown. Test browser prefix retention for blur, inline scripts, headings, reference links and image rendering. Use standard Markdown without introducing a plugin dependency. If a stage fails, hold the last green revision on the branch, document the conflict and resolve before continuing. Do not declare the intermediate major fit for release on build success alone.

## Boundaries

| Proposed area | Responsibility |
| --- | --- |
| `src/pages`, `src/layouts` | Static file-based routes, shared shell, landmarks, metadata and error handling. Generate project and article paths only from approved entries. |
| `src/content.config.ts`, `src/content` | Use [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/) with build-time glob loaders and `astro/zod`. Markdown for long-form text and structured entries for project and service records. Validate image references and unique slugs. |
| `src/data` | One business record and navigation map, versioned public sources and approved assumptions. No private evidence or unreviewed personal data in browser bundles. |
| `src/components`, `src/styles` | Reusable shell, section patterns, media and native controls. Semantic CSS properties mapped into Tailwind. |
| `src/lib` | Pure typed functions for validation, recommendation rules, energy, cash flow, formatting and message generation. Return a valid result or a reason for unavailability. No hidden defaults. |
| `src/scripts` | Load only on the relevant route. Enhance HTML controls for filtering, search, gallery, comparison, tools and consultation. No SPA router, global store or UI framework required. |
| `tests`, `.github/workflows` | Unit fixtures, browser journeys, accessibility checks, production output assertions and a minimal-permission pull request workflow. |

Use [responsive Astro images](https://docs.astro.build/en/guides/images/) with explicit dimensions, realistic sizes, optimized formats and fallback. Prioritize one above-the-fold photo, lazy-load galleries and defer full-size media until requested. Keep original assets unchanged. Self-host only licensed font subsets, preload the critical face selectively and measure layout shift.

## Indexing and release isolation

Make publication depend on an explicit approved environment and validated canonical origin. A production-mode static build can still be a preview. Never rely solely on the bundler's production flag.

- Default to protected access for the separate preview, plus noindex metadata and response headers. Suppress sitemap publication, production robots references and links to test data. Publicly crawlable preview responses must allow retrieval of the directive. [Google explains why robots blocking alone is insufficient](https://developers.google.com/search/docs/crawling-indexing/block-indexing).
- For an approved production origin, use one URL builder for canonical, OG, Twitter, sitemap and breadcrumbs. Preserve existing trailing-slash canonical forms for established pages unless host tests establish a different policy. Implement legacy redirects as real host HTTP responses. Verify no chains.
- Populate LocalBusiness from a single verified record with a stable home identifier. Use accurate page metadata, article schema on published articles and breadcrumbs where visible. Exclude unknown facts, reviews without evidence and a business identity attached to error pages.
- Do not copy hosting linkage, tokens or environment files. Inspect destination hooks before the first push. Only a future, separately approved deployment can enable indexing.
