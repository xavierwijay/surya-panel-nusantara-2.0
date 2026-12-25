# Migration and development roadmap

[Review guide](../README.md) · Approved Phase 1 runbook. See the progress entry below for execution status.

## Phase 1 runbook

1. **Reinspect before creating a checkout.** Repeat remote HEAD, all branches, tags, branch rules, open PRs, deployment integrations, hooks and CI checks. Confirm the destination is independent, will not auto-publish the copied site, and cannot affect the original deployment. If either tip has changed, compare the new files and revisit any overlap before importing.
2. **Keep the review folder outside Git.** Use a fresh empty sibling or child for the new clone. Never initialize over existing work. Clone only `https://github.com/xavierwijay/surya-panel-nusantara-2.0.git` as `origin` with `main` checked out. Verify fetch and push URLs, including URL rewrites. Record the initial destination hash locally.
3. **Bring the original history into the destination clone.** Use a full fetch by explicit source HTTPS URL, without creating a persistent pushable source remote. Fetch `refs/heads/master` to a local audit ref, skipping tags. Confirm complete ancestry and compare the tip with the approved SHA. The source receives no writes. Scan history for credentials, sensitive assets, license constraints, unexpected workflows and large objects before publication. Stop for owner resolution on a finding.
4. **Baseline without upgrades.** In a detached disposable worktree of the destination clone at the fetched tip, inspect lifecycle scripts, run the locked `npm ci` and `npm run build` in isolation without production credentials. Record OS, Node, npm, warnings, route list, generated HTML, asset weights and build duration. Serve only on loopback for baseline screenshots. If the lock fails, preserve the error and resolve separately with review.
5. **Reconcile both roots.** Start `migration/preserve-history` from current destination main. Use a [non-fast-forward merge](https://git-scm.com/docs/git-merge) of the pinned source ref with `--allow-unrelated-histories --no-commit`. Inspect the index, including the expected add/add conflict in README.md. Keep the destination title and description verbatim. Add only accurate setup information. The starter text remains accessible through history. Resolve any further conflicts individually. Never use blanket ours/theirs selection.
6. **Prove preservation.** After a meaningful two-parent merge commit, verify both approved tips with `git merge-base --is-ancestor`. Compare the resulting tracked tree with the original tip. Expect only the agreed README change at import. Match all asset blob IDs and exact path casing. Rebuild from a clean install and compare to the recorded baseline. Keep migration, review documentation and later dependency changes in separate commits.
7. **Guard the push.** Re-fetch destination refs, inspect `git remote -v`, `git remote get-url --push --all origin` and the proposed refspec. The only allowed push URL is the 2.0 destination. Check no branch collision or unexpected deployment trigger. Dry-run the explicit new branch refspec, then push only that branch within approval. Open a destination PR against `main` with evidence. Use a merge commit so source ancestry survives. Squash and rebase merges would discard the intended ancestry. Verify default branch and ancestry again on remote main.
8. **Recovery.** Before committing, abort a conflicted merge in the dedicated clean worktree. Before integration, leave the branch unmerged and main intact. After integration, use a reviewed revert PR against the integration merge with its verified first parent. A revert keeps imported history visible, so prevent sensitive imports before pushing. Never reset shared history or force-push.

| Frozen checkpoint | Commit |
| --- | --- |
| Original master | `901738e2d24f29f7ace5de6b9014a96866aa72a9` |
| Destination main | `b0acd1ed778a8d1720a4fe08e772e24f646dc0cb` |

## Milestones and acceptance

| Phase · proposed branch | Work | Evidence needed to finish |
| --- | --- | --- |
| 0 · Local discovery | Inspect both tips, existing deployment, claims, design and compatibility | This package, pending stakeholder review |
| 1 · `migration/preserve-history` | Execute the runbook after approval | Two reachable histories, matching assets, recorded build and no production impact |
| 2 · `feature/platform` | Pin runtime, update one major at a time, add quality commands, content schemas, CI and preview index guards | Clean install, checks and smoke tests pass on each step. No indexable preview. |
| 3 · `feature/design-system` | Implement tokens, type, media, navigation, disclosure, dialog, focus and reduced motion | Review actual project imagery, fallback surfaces, keyboard interaction and contrast at four widths |
| 4 · `feature/company-and-projects` | Restore pages, FAQ, five services, contact, approved proof, project filters, detail pages, galleries, SEO and redirects | Old URL matrix passes. Business owner reviews copy and all 11 photo mappings. |
| 5 · `feature/education` | Add comparison, conceptual diagrams, article collection, navigation and search | Technical sign-off on published pages. Draft exclusion tested. |
| 6 · `feature/solar-tools` | Deliver hub, finder, separate calculation modules, unavailable states and scenario tests | Finder works independently. Each financial tool stays disabled pending its own evidence and model review. |
| 7 · `feature/consultation` | Integrate reviewed contact, editable message and optional context from previous journeys | End-to-end preview and encoding checks, no automatic transmission or persistence |
| 8 · `feature/quality` | Run full browser, accessibility, regression, metadata and performance checks | Reproducible results and documented defects with owners and disposition |
| 9 · `feature/review-preview` | Use a separate protected preview associated only with the destination | Review URL, tested indexing controls, content sign-off, measured results, remaining gates and rollback plan |

Start each later branch from reviewed destination main. Keep each merge independently buildable. Start rights checks, business verification and source review early. Education and consultation can proceed while tariff or pricing review is pending. Production release, DNS changes and changes to the original hosting project require separate explicit authorization.

## Progress · 25 December 2026

Phase 0 approved. Phase 1 executed on migration/preserve-history and held for review. See the [baseline report](PHASE_1_REPORT.md). After approval, retain both histories with a merge commit. Do not squash or rebase this PR. Phase 2 remains pending. First evaluate dependency advisories, compiler compatibility and the current stable Astro options. No major upgrade is predetermined.

## Phase 1 closed · 25 December 2026

PR #1 was approved and merged using a merge commit, `c9bc4bc28e1496388145aec6c14419626ea5eccd`. Parents were the approved main tip b0acd1e and migration head 311c3c2. The resulting 56-commit history includes source master 901738e. Phase 2 started from that merge on `feature/phase-2-modernization`.

## Phase 2 review · 25 December 2026

The [modernization report](PHASE_2_REPORT.md) records completed local checks, staged compatibility tests and five remaining audit findings. Review hosted CI, the SVG dependency exposure, the release guard and the tooling baseline. Collection work stays with future content features. Stop for explicit approval before integration or Phase 3.
