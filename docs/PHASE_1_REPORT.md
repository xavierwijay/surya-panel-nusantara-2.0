# Phase 1 migration review · 25 December 2026

**Hold for stakeholder review.** Branch `migration/preserve-history` targets destination main. Use a merge commit only after approval. Keep this historical snapshot unpublished.

## History and integrity

| Reference | Git object |
| --- | --- |
| Original master, 52 commits | `901738e2d24f29f7ace5de6b9014a96866aa72a9` |
| Destination main, one initial commit | `b0acd1ed778a8d1720a4fe08e772e24f646dc0cb` |
| Two-parent import, destination first | `428110ee488ad59bec6cac933688ab8b9cb3567a` |
| Preserved package-lock.json blob | `bfe23c6f8646ef017e0de20f3e8b67133da9ce8a` |

Cloned the independent destination with main as default. Fetched the source master into a local audit ref by URL. The first transfer timed out. A full HTTP/1.1 retry and git fsck succeeded. Reviewed historical paths and ran a limited credential pattern scan with no matches. This does not certify licensing, consent or absence of secrets.

The only merge conflict was README.md (add/add). Retained the complete destination text and appended current documentation in a separate commit. The starter README remains accessible through the original parent. Compared Git tree entries by path, mode and object ID. All 51 original paths other than README match, including all 11 project photos, 10 public graphics, application files, manifest and lockfile. See the [original inventory](INVENTORY.md).

## Reproducible baseline

macOS arm64, Node 24.22.1, npm 11.19.1, Astro 5.16.6. Ran npm ci and npm run build separately in a detached worktree at the source tip and on the destination migration branch. Both installs added 316 packages and audited 317. Both builds exited successfully, initially in 1.53 s and 1.61 s respectively. Each produced five pages, 14 image transformations and 34 output files, about 4.5 MiB. No install or build errors.

- npm reported 26 vulnerabilities, including 1 low, 2 moderate, 21 high and 2 critical. Review applicability and remediation before release. No automatic fixes applied.
- npm warned that esbuild 0.25.12, fsevents 2.3.3 and sharp 0.34.5 install scripts lacked allowScripts coverage. No policy changes made.
- Vite warned that Astro remotePattern.js imports matchHostname, matchPathname, matchPort and matchProtocol without using them.
- Tailwind scans Markdown. Documentation changes affect generated CSS utility selection and the stylesheet filename. The five HTML files match after normalizing that filename. The added utility selectors were absent from rendered class lists. Review content scanning in Phase 2. No source style changes.

Local Astro preview on 127.0.0.1 port 4387 returned HTTP 200 for home, company profile, portfolio, both sitemap files, robots.txt, the wide logo and the explicit 404.html file. A missing path returned 404. The legacy /projects path still returned 200 with zero bytes and remains in the sitemap. Full browser and performance testing are outside this baseline.

## Isolation and outstanding work

The public GitHub repositories have distinct IDs 1129161681 and 1509883669 and neither is a fork. Destination checks returned no hooks, workflows, deployments, rulesets or open PRs before migration. Pages was disabled. The connected Vercel team returned one project for the source ID and zero for the destination ID. The latest original GitHub production deployment at inspection was 3757813052 at the source tip. No deployment configuration was copied from a local environment. No DNS, aliases, environment variables or hosting settings changed. External automation outside accessible accounts cannot be ruled out.

Review the [validation register](CLIENT_VALIDATION_REGISTER.md) before any public-facing changes. Keep the historical claims out of subsequent public output unless verified. Phase 2 remains pending explicit approval. Prioritize advisory triage, stable framework and plugin compatibility, reproducible tooling and indexing protection.
