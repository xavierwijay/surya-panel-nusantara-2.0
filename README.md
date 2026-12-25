# surya-panel-nusantara-2.0
revitalisasi

## Phase 2 · Engineering review

[PR #1](https://github.com/xavierwijay/surya-panel-nusantara-2.0/pull/1) is merged. The modernization branch requires separate review. Keep historical content private while the validation register remains open.

### Local setup

Use Node 24.24.0 and npm 11.21.3. With nvm, run `nvm install` and `nvm use` from this folder. Install with `npm ci`, then run `npm run validate`. Start development with `npm run dev` or serve the built output with `npm run preview`. Keep these servers on loopback.

- `npm run format` writes code formatting. `npm run format:check` verifies it.
- `npm run lint`, `npm run check` and `npm test` check lint, Astro types and unit behavior.
- `npm run build` generates static output. `npm run smoke` checks a default non-indexable build.
- `npm audit` and `npm audit --omit=dev` report outstanding advisories. Review the [risk assessment](docs/PHASE_2_REPORT.md) before changing dependency versions.

Ordinary builds, including preview builds, default to noindex. Production sitemap generation requires both the production Vercel environment and an explicit matching SPN_INDEXABLE_ORIGIN. Leave the latter unset. No public release is approved. The legacy /projects route remains visually empty pending the redirect milestone.

### Review documents

- [Phase 2 checks and dependency assessment](docs/PHASE_2_REPORT.md)
- [Migration evidence and baseline](docs/PHASE_1_REPORT.md)
- [Client validation register](docs/CLIENT_VALIDATION_REGISTER.md) and [decisions](docs/DECISION_LOG.md)
- [Project specification](docs/PROJECT_SPECIFICATION.md), [milestones](docs/DEVELOPMENT_ROADMAP.md) and [testing](docs/TESTING_STRATEGY.md)
- [Architecture](docs/TECHNICAL_ARCHITECTURE.md), [design](docs/DESIGN_SYSTEM.md), [features](docs/FEATURE_SPECIFICATION.md) and [data sources](docs/DATA_SOURCES.md)
- [Discovery review](docs/PHASE_0_REVIEW.md), [source audit](docs/EXISTING_PROJECT_AUDIT.md) and [file inventory](docs/INVENTORY.md)
- [Engineering rules](AGENTS.md) and [change record](CHANGELOG.md)
