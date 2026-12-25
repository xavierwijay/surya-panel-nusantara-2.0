# Decisions, risks and approvals

[Review guide](../README.md) · 24 December 2026 · Initial proposals. See dated decisions below.

## Original decision request

**D01 · Repository owner.** Approve Phase 1 only, or amend the [migration runbook](DEVELOPMENT_ROADMAP.md). Recommended scope is to preserve both histories and the destination README, create a destination migration branch, establish a locked build baseline and prepare a reviewed destination PR after verifying deployment isolation. Keep integration into main subject to PR review. No production or domain changes. A branch-only or file-only copy that drops the original history would lose useful provenance.

## Decisions that can wait

| ID and timing | Owner | Evidence or decision needed | Default while unresolved |
| --- | --- | --- | --- |
| D02 · Before destination push | Repository and hosting owners | Confirm no inherited auto-deploys, production hooks or linked aliases. Confirm public history and rights review. Consider protecting main with reviewed PRs and required checks. | Keep work local if push could publish or expose restricted data. |
| D03 · Phase 2 | Engineering | Approve static Astro direction, supported browsers and runtime pins after clean compatibility tests. | Retain last verified baseline and record any peer conflict. |
| D04 · Before design sign-off | Brand owner | Confirm active logo variants, public name, legal attribution, existing typefaces and legible Dark/Cream usage. | Preserve original files and omit disputed legal fields. |
| D05 · Before core content review | SPN owner | Resolve 2017 versus 2020, business identity, coverage, phone and WhatsApp ownership, email, address, map, social channels, service wording and warranty terms. | Preserve source records. Hold disputed assertions and unconfirmed outgoing recipient. |
| D06 · Before publishing proof | SPN and clients | Verify counts and dates, satisfaction method, original quotes, rating permission, project years, client names, imagery rights, location precision, PJUTS grouping and system details. | Only approved evidence appears. No generic replacements, fake capacities or stock imagery as proof. |
| D07 · Before education release | Technical and editorial reviewers | Name a reviewer, select priority topics, validate sources, system behavior, backup caveats and review intervals. | Keep unapproved material in draft. |
| D08 · Before calculator release | Energy and finance reviewers | Select eligible service territories, billing classes, resource method, licensing, validity and update owner. Confirm export treatment, model assumptions, costs, replacement rules, scenario bounds and test calculations. | Both financial tools unavailable. Allow explicit customer costs after model review. |
| D09 · Before consultation release | SPN owner | Confirm message wording, minimum personal fields, contact route and external handoff notice. | Local-only preview with synthetic tests. No automatic sending. |
| D10 · Before Phase 9 | Hosting and SEO owners | Select isolated preview project and access policy, establish actual intended canonical domain and obtain legacy analytics or Search Console export if available. | Protect preview, suppress indexing, leave DNS and original Vercel project alone. |
| D11 · After Phase 9 | Stakeholder | Review defects, measured results, content approval, release scope and rollback. Explicitly authorize any later production action. | Stop at review preview. |

## Risk priorities

- **Before any push.** An unnoticed deployment integration or sensitive history could expose material immediately. Check both before importing to the public destination. A later revert cannot remove past public disclosure.
- **Before indexing.** The configured canonical hostname failed resolution and the site advertises a blank page. Confirm ownership and canonical policy, verify real redirects, check sitemap membership and preserve old anchor targets. Current rankings and external backlinks were unavailable.
- **Before making claims.** Founding date, corporate name, proof, project labels and economic promises could mislead customers. Treat presence in source as evidence of previous use only. Verification should survive in a dated, access-controlled record.
- **Before relying on interactivity.** Hidden drawer links, scroll-based visibility and recurring gallery motion can interfere with keyboard or reduced-motion use. Implement HTML-first behavior and verify with scripts disabled.
- **Before launch.** A framework jump, remote fonts, glass effects and large imagery may regress browser compatibility or load time. Use separate commits, comparative measurements and tested solid fallbacks.

For each decision append the actual decision date, approver, evidence reference, scope, consequences and any revisit date. No approval is inferred from this document.

## 25 December 2026 · Phase 1 decisions

Stakeholder approved Phase 0 and D01 for migration only. D02 checks found no connected destination deployment in the inspected GitHub and Vercel scope. Preserve both roots and the destination README. Leave main unchanged until separate approval. Astro remains the framework. D03 is open and no major version is mandated.

The [validation register](CLIENT_VALIDATION_REGISTER.md) records open decisions on V01 founding years 2017/2020, V02 statistics, V03 testimonials, V04 100% savings, V05 3–5 year payback, V06 mislabeled capacity, V07 canonical DNS, V08 missing financial inputs and V09 identity and permissions. Preserve source wording in this historical baseline only. Withhold unsupported claims from subsequent public-facing work until verified. No replacements inferred.

## Phase 2 · 25 December 2026

- D01 closed by the approved merge of PR #1. D03 proposed for review after successful staged builds. Adopt Astro 7.5.3 for its patched image pipeline, retain Tailwind 4 and AOS, and use TypeScript 6 within checker peer constraints.
- D12 open for engineering and stakeholder review. Two high and three moderate transitive audit entries remain. Reject the proposed framework downgrade. Review the current critical-only CI failure threshold and require re-evaluation before release.
- D13 proposed. Default to non-indexable output. Never infer release approval from an optimized build. Require a production environment and matching explicit origin. Do not set the release opt-in during development.
- D04–D11 remain pending. See [evidence](PHASE_2_REPORT.md) and the [validation register](CLIENT_VALIDATION_REGISTER.md).
