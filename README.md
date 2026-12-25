# surya-panel-nusantara-2.0
revitalisasi

## Phase 1 · Migration review

This branch preserves the original Astro site for local comparison. It includes historical claims under review and must stay unpublished. Merge only after stakeholder approval, using a merge commit to keep both histories.

### Local baseline

Use Node 24.22.1 and npm 11.19.1 on macOS arm64 to reproduce the recorded environment. Run `npm ci`, then `npm run build` and `npm run preview -- --host 127.0.0.1`. Use the local URL printed by Astro. The empty /projects output is a known legacy defect.

### Review documents

- [Migration evidence and baseline](docs/PHASE_1_REPORT.md)
- [Client validation register](docs/CLIENT_VALIDATION_REGISTER.md) and [decisions](docs/DECISION_LOG.md)
- [Project specification](docs/PROJECT_SPECIFICATION.md), [milestones](docs/DEVELOPMENT_ROADMAP.md) and [testing](docs/TESTING_STRATEGY.md)
- [Architecture](docs/TECHNICAL_ARCHITECTURE.md), [design](docs/DESIGN_SYSTEM.md), [features](docs/FEATURE_SPECIFICATION.md) and [data sources](docs/DATA_SOURCES.md)
- [Discovery review](docs/PHASE_0_REVIEW.md), [source audit](docs/EXISTING_PROJECT_AUDIT.md) and [file inventory](docs/INVENTORY.md)
- [Engineering rules](AGENTS.md) and [change record](CHANGELOG.md)
