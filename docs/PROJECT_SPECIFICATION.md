# Project specification · Review draft

> **25 December 2026 · Phase 2 review.** The [implementation and local results](PHASE_2_REPORT.md) supersede the earlier baseline and candidate versions below. PR #1 is merged. Modernization awaits its own review.

[Review guide](../README.md) · Primary language Bahasa Indonesia · Static company site

## Purpose and boundaries

Help a home owner, business operator, farmer or organization in Indonesia understand what SPN installs, see evidence of completed work and start an informed WhatsApp conversation. Support industrial and public lighting needs without inventing additional service lines. Preserve Solo and Central Java search intent without asserting unsupported coverage.

The first release needs no accounts, CRM, database, e-commerce, payment processing, live pricing feed, customer uploads, automated outbound messaging or background personal-data capture. A user opening WhatsApp is an observable handoff only. A sent message, qualified lead or conversion cannot be inferred from it.

## Priority journeys

1. **Home owner** → understand the service → compare grid and backup behavior → explore a preliminary option → review and edit a WhatsApp message.
2. **Business or industrial buyer** → filter commercial work → inspect a project and related service → include that project in a consultation.
3. **Farm or public-sector operator** → select integrated farming or PJUTS → review relevant documentation → ask about needs and location even without a grid connection.
4. **Existing customer** → maintenance service or FAQ → direct contact with no calculator or questionnaire prerequisite.
5. **Research visitor** → search a reviewed article → follow its references → compare systems or request help.

## Information architecture

| Navigation group | Public paths | Purpose |
| --- | --- | --- |
| Logo and Tentang Kami | `/`, `/company-profile` | Introduction, services, project highlights, evidence, FAQ, contact, history, process, vision and mission |
| Layanan | `/services`, `/solar-systems` | Five service categories and educational comparison |
| Proyek | `/portfolio`, `/portfolio/[slug]` | Filterable index and documented galleries |
| Panduan | `/insights`, `/insights/[slug]` | Reviewed Indonesian educational articles |
| Alat Surya | `/solar-tools`, `/solar-tools/solution-finder`, `/solar-tools/savings`, `/solar-tools/roi` | Explain each tool, its limits and availability |
| Konsultasi | `/consultation` | Optional guided contact and direct WhatsApp link |
| Recovery | Custom 404, old `/projects` alias | Return a true missing status or one permanent redirect as applicable |

Keep the footer as a full contact and social fallback. Avoid exposing empty categories or unavailable features as working tools. Group links into fewer controls as space narrows. Preserve `/#home`, `/#about`, `/#services`, `/#stats`, `/#projects`, `/#faq`, `/#testimonials` and `/#contact`. Fragments are browser-side targets. Retain the summary sections with links to detailed routes. Place legacy IDs next to relevant content when evidence-dependent sections are withheld. Ensure fixed controls never cover anchor headings.

## Acceptance conditions

- Each service has an accessible path from home and a relevant contact action. Each approved project has a permanent, shareable page. Complete gallery order and image provenance survive migration.
- Approved business facts are consistent across visible text, metadata, schema and generated messages. Unsupported claims and unreviewed technical articles are absent from public output, feeds, search and previews intended for external audiences.
- Customers can use navigation, read the service and project content, open FAQ answers and contact SPN without client scripts. Interactive tools explain any requirement for JavaScript and offer another route to help.
- Tool results show assumptions, scope and limits. The visitor controls what transfers to a consultation. Missing data disables the relevant computation.
- All page types pass the [quality plan](TESTING_STRATEGY.md) or have documented, explicitly accepted exceptions. A separate preview and stakeholder review precede any production authorization.

## Proposed documentation ownership

| File | Owner and update trigger |
| --- | --- |
| [AGENTS.md](../AGENTS.md) | Engineering lead maintains permanent brand, repository, safety and review rules. |
| [README.md](../README.md) | Maintainer preserves destination introduction and adds setup, commands, supported runtimes, project map and preview instructions once proven. |
| [CHANGELOG.md](../CHANGELOG.md) | Release owner records completed work, compatibility changes and known limitations. |
| PROJECT_SPECIFICATION.md | Product owner signs off scope and route compatibility. |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Design and accessibility reviewers approve tokens, surfaces and component states. |
| [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) | Engineering documents framework, content, browser and hosting choices. |
| [FEATURE_SPECIFICATION.md](FEATURE_SPECIFICATION.md) | Product and engineering maintain expected behavior and fallbacks. |
| [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) | Delivery lead tracks branch scope, prerequisites and exit criteria. |
| [DATA_SOURCES.md](DATA_SOURCES.md) | SPN and technical reviewers track sources, validity periods, rights and assumptions. Store sensitive evidence privately. |
| [TESTING_STRATEGY.md](TESTING_STRATEGY.md) | QA records reproducible checks and evidence by commit. |
| [DECISION_LOG.md](DECISION_LOG.md) | Decision owners record approvals and unresolved risks. |

Archive the [audit](EXISTING_PROJECT_AUDIT.md) and [inventory](INVENTORY.md) as dated discovery evidence after review.

## Phase 1 status · 25 December 2026

Discovery approved. [Migration baseline](PHASE_1_REPORT.md) prepared for stakeholder review. All planned features remain in scope. The [client validation register](CLIENT_VALIDATION_REGISTER.md) controls publication. The migration branch must remain unpublished. Phase 2 requires explicit approval.
