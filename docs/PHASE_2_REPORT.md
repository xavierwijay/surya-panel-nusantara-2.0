# Phase 2 · Technology and dependency review

25 December 2026 · Destination branch `feature/phase-2-modernization` · Pending stakeholder review

## History and scope

[Migration PR #1](https://github.com/xavierwijay/surya-panel-nusantara-2.0/pull/1) was open, clean and mergeable. Its approved head and base matched. GitHub used the expected-head check and created merge `c9bc4bc28e1496388145aec6c14419626ea5eccd`. Parents in order were `b0acd1ed778a8d1720a4fe08e772e24f646dc0cb` and `311c3c2fc8f5042ca380660f2934382276d51969`. The 56-commit main history passed ancestor checks for both parents and original master `901738e2d24f29f7ace5de6b9014a96866aa72a9`. Original master and GitHub production deployment 3757813052 still matched after integration.

The destination had no matching Vercel project in the connected team and no recorded GitHub deployments or hooks at inspection. No production changes or deployments were performed. Retain the [Phase 1 baseline](PHASE_1_REPORT.md) for comparison. No new marketing content or visual features were introduced. Formatting was isolated in commit ef09d48. Across the five generated HTML files the ordered tag names, class attributes and whitespace-normalized text outside scripts and styles matched before and after formatting.

## Security results

Fresh npm registry audit counts are affected **package entries**. Counts include inherited findings and are neither unique advisory counts nor a measure of reachable browser vulnerabilities. All stages built locally. Results are specific to these locked installations and the audit date.

| Stage | Critical | High | Moderate | Low | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Migration lock, Astro 5.16.6 | 2 | 21 | 2 | 1 | 26 |
| Astro 5.18.2, updated Tailwind and sitemap | 2 | 14 | 2 | 1 | 19 |
| Astro 6.4.8 | 1 | 10 | 2 | 1 | 14 |
| Astro 7.5.3 | 0 | 2 | 3 | 0 | 5 |
| Final clean install including developer tools | 0 | 2 | 3 | 0 | 5 |

Both before and after, `npm audit --omit=dev` reported the same affected packages as the full audit. Astro, sitemap and Tailwind are installed as dependencies because they generate the site. They run on the developer or builder machine. Static hosting serves the compiled files without a Node request server. The browser still runs AOS and the site's menu, gallery and counter scripts. Keep AOS pending a tested replacement. No findings were attributed solely to the new development tools.

### Critical findings resolved

- [Astro image optimization](https://github.com/advisories/GHSA-26w7-cxv4-gfx2) affected the direct Astro 5.16.6 dependency. The advisory's fixed release is 7.2.8. The project builds local JPEGs without visitor uploads or on-demand remote transforms. Image processing still occurs on build machines. Astro 7.5.3 resolves Sharp 0.35.6.
- [Vite development server](https://github.com/advisories/GHSA-p4f5-76q4-ffq7) affected Astro → Vite 6.4.1, also shared with the Tailwind plugin. Network exposure of a dev server differs from serving the static output. Use loopback locally. The final lock resolves Vite 8.4.6.

### Original high findings by dependency path

Representative paths from the original npm lock. Each bold package was rated high. Transitive parents may carry findings inherited from children.

| Path or group | Exposure and disposition |
| --- | --- |
| **@astrojs/sitemap** → **zod** and Astro → **zod-to-ts** → **zod** | Configuration and schema work during builds. Resolved by the updated integration and framework. |
| Astro → **svgo** → **css-select** → **domutils** | SVG processing. Two high entries remain. See below. |
| Astro → unstorage → **h3** → **defu** | Server or storage helpers. No deployed server adapter or visitor storage. Cleared on upgrade. |
| Astro → **devalue**, **http-cache-semantics**, **js-yaml**, **smol-toml** | Serialization, caching and content parsing. No user-submitted documents. Cleared. |
| Astro → @astrojs/markdown-remark → **hast-util-from-html** → **parse5** and rehype-raw → **hast-util-raw** → **parse5** | Markdown and HTML build pipeline. No active third-party article input. Old pipeline absent from the affected graph. |
| Astro → **sharp** | Image build processing, cleared. |
| Astro → **picomatch** and Astro → unstorage → anymatch → **picomatch** | File matching on the development and build host, cleared. |
| Astro → Vite → **postcss** → **nanoid**, Vite → **rollup**, @tailwindcss/vite → @tailwindcss/node → **source-map-js** | CSS processing, bundling and source maps. Cleared on the compatible Vite and Tailwind chain. |

### Residual risk and remediation

The remaining chain is Astro 7.5.3 → SVGO 4.1.0 → css-select 6.0.0 → domutils 3.2.2. The high entries are css-select (inherited) and domutils. Moderate entries are Astro, SVGO and css-what 7.0.0. The latter is required by both SVGO and css-select. The [DOM traversal advisories](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) concern resource consumption with complex documents. [Selector parsing](https://github.com/advisories/GHSA-2xp8-p559-r942) also warrants controlling inputs.

This site has no untrusted SVG ingestion. The public SVG is copied, inline icons are authored in templates and gallery inputs are JPEGs. Keep review of new media mandatory and reassess before adding user or third-party SVG processing. The build chain still merits remediation even when static delivery limits direct exposure.

SVGO requires css-select ^6.0.0 and css-what ^7.0.0. css-select 6 requires domutils ^3.2.2. Available fixes fall outside the supported ranges. npm proposed downgrading to Astro 5.15.9, which would reintroduce critical exposure. No forced fix, cross-major override, or audit suppression was applied. Engineering should recheck the SVGO chain on the next compatible release and before deployment. CI displays the complete audit and fails at critical severity. High findings require manual review. Stakeholders should review this temporary threshold and the outstanding risk before merging.

## Framework choice and support

The [Astro 6 guide](https://docs.astro.build/en/guides/upgrade-to/v6/) covers Vite 7 and Zod 4. The [Astro 7 guide](https://docs.astro.build/en/guides/upgrade-to/v7/) covers Vite 8, CSS minification and the new Markdown pipeline. The staged builds and critical advisory fix support adopting the registry stable Astro 7.5.3. No custom Markdown plugins or existing collections needed porting. Verify blur, vendor prefixes, older mobile browsers and future article rendering during their respective milestones.

- Preserve the [Tailwind Vite integration](https://tailwindcss.com/docs/installation/framework-guides/astro). The old 4.1.18 plugin excluded Vite 8. Both Tailwind packages now use 4.3.5. Vite is deduplicated.
- The [sitemap integration](https://docs.astro.build/en/guides/integrations-guide/sitemap/) at 3.7.8 emitted the expected URLs in a local production simulation. Keep the existing canonical origin unchanged.
- [Astro 7.5.3](https://registry.npmjs.org/astro/7.5.3) requires Node ≥22.23.4 and npm ≥9.6.5. The reference toolchain is Node 24.24.0 and its bundled npm 11.21.3. The earlier local Node 24.22.1 and npm 11.19.1 ran the staged builds. The project restricts compatible installs to the tested Node 24 and npm 11 lines.
- [Astro Check 0.9.12](https://registry.npmjs.org/@astrojs%2fcheck/0.9.12) permits TypeScript 5 or 6. TypeScript 6.0.3 also satisfies typescript-eslint 8.77.0. TypeScript 7.1.2 falls outside these ranges.

## Local verification and release boundary

Performed on macOS arm64 using an isolated Node 24.24.0 distribution verified against the published SHA-256 checksum. No system runtime or deployment settings were changed.

| Command or inspection | Observed result |
| --- | --- |
| npm ci --no-audit and npm ls --all | Clean install added 402 packages. Tree valid. npm warned about fsevents 2.3.3 install-script policy on macOS. No blanket approval applied. |
| npm run format:check and npm run lint | Prettier and ESLint passed with zero lint warnings. |
| npm run check | Strict Astro check passed with zero errors, warnings or hints after removing unused bindings. |
| npm test | Two unit tests passed, including missing, preview, mismatched and authorized release inputs plus sitemap exclusions. |
| npm run build and npm run smoke | Five HTML pages built. Three artifact checks passed for indexing, routes, metadata, links, bundles and gallery assets. |
| npm audit and npm audit --omit=dev | Both reported five findings. Only the critical severity gate passed. |
| Local HTTP | Astro dev and preview returned 200 for four page routes, robots and a logo. Unknown page and omitted sitemap returned 404. Normal responses included X-Robots-Tag. The preview 404 lacked the header but retained HTML noindex. |
| Isolated release and preview builds | Release simulation produced three canonical sitemap URLs. Both legacy stub and error page stayed noindex. A simulated preview with the origin set still omitted the sitemap and passed smoke tests. |

The GitHub workflow was configured for destination PRs to main and pushes to main. Hosted results are separate from local validation. Full browser regression, assistive technology tests, performance benchmarks and real hosting checks remain future work.

Noindex is not access control. Keep the build private. [Google's guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) requires crawler access to read noindex. Development and preview HTML opt out by default, robots allows retrieval and omits the sitemap. Custom host response headers and deployment protection need verification when a separate preview exists. Never reuse an indexable release artifact for previews.

No client evidence was supplied. All [nine validation items](CLIENT_VALIDATION_REGISTER.md) remain open, including legacy claims, project capacities, canonical DNS and financial data. The historical pages still contain unverified copy. Do not publish them. No Phase 3 work or deployment is authorized by this PR.

## Hosted CI investigation · 25 December 2026

[Run 51775794320](https://github.com/xavierwijay/surya-panel-nusantara-2.0/actions/runs/51775794320) failed on PR #2 at `8eff1ec1f3e7006323ad26b6ce1085f5286b13dd`. GitHub's [validate job 160063498830](https://github.com/xavierwijay/surya-panel-nusantara-2.0/actions/runs/51775794320/job/160063498830) had no assigned runner and zero steps. No execution log was available. The check annotation was explicit:

> The job was not started because your account is locked due to a billing issue.

GitHub created the workflow run. The failure occurred before runner allocation. There was no reported workflow syntax error. Checkout, Node setup, installation, formatting, lint, type checking, unit tests, build, smoke checks and audit all remained unexecuted on that runner.

**Resolution required.** The account owner must clear the GitHub billing lock. No repository change can remove it. Keep the existing workflow and every validation threshold intact. After clearance, rerun the [latest Site checks run on this branch](https://github.com/xavierwijay/surya-panel-nusantara-2.0/actions/workflows/ci.yml?query=branch%3Afeature%2Fphase-2-modernization) and verify success against the current [PR #2 head](https://github.com/xavierwijay/surya-panel-nusantara-2.0/pull/2/checks). Local results alone do not satisfy the hosted review condition.

Local recheck on Node 24.24.0 and npm 11.21.3 passed `npm ci` and `npm run validate` (format, lint, type check, two unit tests, five-page build and three smoke tests). The macOS fsevents warning persisted. Full and production-only audits each reported the existing two high and three moderate findings, with no critical findings. The critical gate passed. V01–V09 remain open.
