# Testing and quality strategy

> **25 December 2026 · Phase 2 review.** The [implementation and local results](PHASE_2_REPORT.md) supersede the earlier baseline and candidate versions below. PR #1 is merged. Modernization awaits its own review.

[Review guide](../README.md) · Execution plan after migration approval

## Evidence already obtained

Phase 0 included read-only repository checks, dependency metadata comparison, image and template inspection, live HTTP and DNS checks, four representative viewport inspections, one mobile Escape interaction and opaque color calculations. See [observations](EXISTING_PROJECT_AUDIT.md). These are checks on the existing deployment. No local build, automated suite, vulnerability audit, Lighthouse measurement, field metric or accessibility certification has been performed.

## Proposed checks

| Layer | Method and pass criteria |
| --- | --- |
| Migration | Confirm remote URLs, both ancestor hashes, original asset blob IDs, case-sensitive paths, source-to-merge tree diff, clean install and equivalent build. Record failures before repairs. |
| Static checks | Pin npm and Node, run npm ci, Prettier with Astro support, ESLint with Astro and TypeScript rules, astro check, schema validation and production build. Check generated HTML and verify locked dependency compatibility in Linux CI. |
| Unit tests | Use Vitest compatible with the selected Vite version. Test deterministic finder rules, parsing, units, bounds, eligibility, expiration, missing approvals, IDR formatting, message composition and URL encoding. Test no mutation of input and no stale output after edits. |
| Routing and SEO | Crawl generated pages and fragments, assets, indexable page titles, descriptions, heading structure, canonical and social URLs, JSON-LD, robots and sitemap parity. Test both slash variants of /projects on the target host, one permanent redirect, no chains, true 404 and no indexed previews, drafts or disabled tools. |
| User journeys | Playwright against the built site on Chromium, Firefox and WebKit. Cover anchor navigation, menu open/close, FAQ, profile, service links, category reset, deep-linked details, gallery boundaries, search and no results, comparison, finder back/reset, tool gates, preview/edit and direct contact. Intercept outbound WhatsApp navigation before transmission. |
| Privacy and validation | Use synthetic inputs with Unicode, ampersands, newlines, long notes and markup. Check exact recipient and a single round-trip decode. Inspect internal URLs, browser storage and request logs for unwanted user data. Verify no message leaves before explicit action. |
| Accessibility | Aim for WCAG 2.2 AA. Combine axe checks and manual keyboard, VoiceOver/Safari and NVDA/Firefox review. Verify tab order, skip links, visible unobscured focus, drawer and dialog focus return, accessible names, live feedback, error correction, contrast and targets. Test zoom, 320 CSS px reflow, touch, forced colors, reduced motion, JS disabled and unavailable blur. |
| Visual regression | Capture stable images at 390×844, 768×1024, 1280×800 and 1440×900 plus narrow and landscape checks. Pin browser, fonts, content and time. Compare actual crops, header overlap, forms, overlays and long Indonesian labels. Review differences manually before updating baselines. |
| Compatibility | Include real iOS Safari and Android Chrome where available. Check native dialog behavior, input locale, scrolling, zoom and WhatsApp handoff on device. Emulation alone leaves these open. |

## Independently checkable calculation fixtures

The numbers here are dimensionally simple synthetic tests, never tariffs, prices, forecasts or UI defaults.

| Fixture | Expected outcome |
| --- | --- |
| Modeled yield 100 kWh/kWp for a month and 2 kWp | 200 kWh. An additional loss multiplier must not be applied. |
| 200 kWh generated, 60% on-site fraction, demand 90 kWh | 90 used, 0 grid, 110 surplus. With verified zero-credit eligibility, avoided charges equal 90 times the applicable energy rate. |
| Same generation and fraction, demand 250 kWh | 120 used, 130 grid, 80 surplus. No negative imports. |
| No generation, zero demand or 0% self-consumption | Zero avoided energy charges under the supported regime. No division by zero. |
| Missing place, expired tariff, ambiguous legacy status or self-consumption above 100% | No financial output. Explain how to correct or seek advice. |
| Initial outlay 100 units, net inflow 25 per year, five years | First break-even at year 4, closing balance 25, period ROI 25%. |
| Same case, extra replacement of 40 in year 5 | Year 4 crossing remains visible, final balance −15, period ROI −15%. Flag reversal. |
| Zero savings with positive costs | No payback and negative ROI. Zero initial outlay must fail validation. |

## Measurement protocol and CI

1. Establish a baseline in Phase 1 and repeat after each material design change. Record commit, page, environment, browser and Lighthouse versions, CPU and network settings, cache state, hardware and date. Test the production build on loopback and the isolated preview under equivalent conditions. Separate host latency from local results.
2. Use at least three cold mobile and desktop Lighthouse runs per representative template, report medians and spread, and inspect traces. Cover home, image-heavy portfolio, article, an interactive tool and consultation. Track transfer sizes, image choices, font shifts, long tasks and interaction latency. Preserve reports and screenshots as CI artifacts.
3. Targets are Lighthouse performance ≥95, accessibility ≥95 and SEO 100 on indexable output, LCP ≤2.5 s, CLS ≤0.1 and INP ≤200 ms. A deliberate preview noindex will affect SEO scoring. Test an isolated production configuration locally without publishing it. Never remove preview protections for a score.
4. Treat lab traces as diagnostics. Evaluate field Core Web Vitals at the [75th percentile](https://web.dev/articles/vitals) by device class when sufficient approved data exists. Do not substitute Lighthouse blocking time for field INP. Record unknowns when traffic or collection permissions are insufficient.
5. Proposed GitHub Actions workflow runs on destination PRs and main, with read-only contents permission, pinned actions, lock-based caching and no deployment secrets. Run fast checks before browser jobs and retain failure traces without personal data. Require review for visual diffs, broken flows, accessibility defects, unsupported claims or large regressions. Document any accepted exception, rationale, owner and review date.
