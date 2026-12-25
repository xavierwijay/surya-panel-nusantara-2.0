# Data sources and release conditions

[Review guide](../README.md) · Source review on 24 December 2026 · No numeric dataset approved

## Evidence register

| Evidence | What it establishes | What is missing |
| --- | --- | --- |
| [Original company data](https://github.com/xavierwijay/surya-panel-nusantara/blob/901738e2d24f29f7ace5de6b9014a96866aa72a9/src/data/site.ts) and [project records](https://github.com/xavierwijay/surya-panel-nusantara/blob/901738e2d24f29f7ace5de6b9014a96866aa72a9/src/data/portfolio.ts), snapshot 3 Feb 2026 | Existing channels, descriptions, image references, places, system labels and years | Current owner confirmation, rights, dates, verified capacities and results |
| [ESDM tariff structure](https://gatrik.esdm.go.id/assets/uploads/download_index/files/b33bc-bahan-tayang-sosialisasi-permen-esdm-nomor-7-tahun-2024-direktur-pembinaan-pengusahaan-ketenagalistrikan.pdf) and [example of a quarter-specific announcement](https://esdm.go.id/en/media-center/news-archives/lebaran-tenang-tarif-listrik-triwulan-ii-2026-tidak-naik) | Tariff classification and the need to specify the applicable period | Obtain the applicable PLN or ESDM schedule by customer class, power band, subsidy, billing method and dates. The direct PLN page could not be verified during discovery. No tariff inferred. |
| [Global Solar Atlas output definitions](https://www.globalsolaratlas.info/support/data-outputs) and [methodology](https://www.globalsolaratlas.info/support/methodology) | Difference between irradiation in kWh/m² and specific PV output in kWh/kWp | Select a licensed release, period, location resolution, tilt, orientation, system model, included losses and monthly values. No local resource values extracted. |
| [Permen ESDM 2/2024, arts. 12–13, 47–48](https://jdih.esdm.go.id/storage/document/Permen%20ESDM%20Nomor%202%20Tahun%202024.pdf) | Source text addresses capacity and quota, excess production and transitional arrangements | Check current amendments, installation approval date, capacity changes, applicable contract and customer eligibility with a qualified reviewer before release. |
| Customer consumption, timing, cost and maintenance | Inputs for the visitor's own scenario | No measured load series, price list, replacement schedule, degradation evidence or signed-off scenario ranges exist in the repository. Require explicit inputs or approved evidence. |

**Release status.** Savings and ROI are unavailable for public calculation. The references establish a review process. They do not supply a verified current tariff, a location model or approved project pricing. The solution finder remains a separate educational feature. No technical or regulatory article has been approved in this audit.

## Validation rules

- For each sourced quantity record provider, exact URL or private evidence reference, version, data period, publication and retrieval dates, effective dates, geography, customer scope, units, aggregation, transformations, included losses, license, reviewer, review date and next review. Use versioned snapshots with provenance. Invalidate expired or superseded data at build time and at use time. Schedule a refresh before expiration.
- Explicitly identify measured inputs, visitor estimates, external data and model assumptions. A user-entered bill is not independently measured consumption. Keep private evidence and personally identifiable records outside the public repository.
- Project schema requires unique slug, title, description, category, valid service IDs, ordered images, cover membership, meaningful alt text and publication clearance. Allow unknown year, place and capacity. Numeric capacity must be positive, supported and tagged kWp. Distinguish storage energy in kWh.
- For claims, require an evidence reference, period, owner and publication authorization. For testimonials verify wording, attribution, rating and permission. Never auto-create a rating from a quote. Reuse approved facts across pages.
- Articles require slug, title, summary, category, author, publication state, sources, reviewer and actual dates. Update date cannot precede publication. A draft, missing approval, future publication or expired regulatory review excludes the record from all public outputs. Keep confidential drafts outside GitHub.
- Validate runtime input before calculating or constructing a message. Use explicit Indonesian number parsing, show the interpretation of separators, reject ambiguous input, non-finite values and incompatible units. Validate bounds before converting percentages to fractions. Never silently coerce blanks to zero. Use full internal precision and format outputs using id-ID conventions.

## Savings model proposed for technical review

Start with a supported grid-connected installation and a simple eligible energy tariff. Require kWh per month, eligible customer class and period, mapped location, proposed DC capacity in kWp and an approved self-consumption range. Prefer twelve months of usage. If repeating one month, label the constant-load assumption and require confirmation. Do not divide a whole bill by a headline rate. Exclude customers with unsupported minimum, time-of-use, demand, tax or other billing structures.

Choose one production path for each scenario. Reject an unsupported combination.

1. **Specific yield.** Monthly production in kWh equals capacity in kWp times modeled monthly PVOUT in kWh/kWp. Do not apply another blanket performance ratio to modeled delivered yield.
2. **Irradiation.** If separately approved, divide monthly plane-of-array irradiation in kWh/m² by reference irradiance of 1 kW/m² to obtain equivalent hours. Multiply by capacity and one documented performance ratio. Do not substitute horizontal irradiation directly or assume orientation. Distinguish daily averages from monthly totals.

For each month use the smaller of demand and production times the fraction of generation consumed on site. This is a simplified coincidence estimate. Monthly totals cannot establish interval matching. Remaining grid use is demand less on-site use. Surplus is production less on-site use. Distinguish surplus from measured exports. For an eligible simple tariff, avoided energy charges equal on-site kWh times applicable IDR/kWh. Show energy charge savings separately from total bill effects. Sum monthly results for the year. Report low and high scenarios with their actual assumptions, never a guarantee.

Article 13 of the [2024 regulation](https://jdih.esdm.go.id/storage/document/Permen%20ESDM%20Nomor%202%20Tahun%202024.pdf#page=7) excludes excess energy delivered to the grid from bill calculations under that regime. [Article 47](https://jdih.esdm.go.id/storage/document/Permen%20ESDM%20Nomor%202%20Tahun%202024.pdf#page=17) includes ten-year transitional cases counted from approval and addresses capacity changes. Support zero export credit only after confirming applicability. Exclude legacy, changed or uncertain cases until modeled and reviewed. Do not assume a grid connection is approved or that storage can shift all surplus.

## ROI and payback model proposed for review

Require positive installed cost in IDR from a user or a dated approved quotation, a reviewed annual savings basis, annual maintenance, component replacement amounts and years, degradation, tariff assumptions and a positive integer analysis horizon. An explicit zero where valid differs from an unknown value. Use one consistent nominal basis. Show exclusions such as financing, discounting, tax effects and residual value.

- Year zero cumulative cash flow equals negative installed cost.
- In year t, apply degradation to first-year production for t−1 periods. Recompute consumption caps and avoided charges with that year's tariff scenario. Do not degrade a savings series a second time. If only an annual savings input exists, describe any simplified projection separately and require review.
- Net flow equals avoided charges less maintenance and scheduled replacements. Cumulative flow adds each year's net flow to the preceding balance.
- Simple payback is the first year-end at which cumulative cash flow reaches zero or above. Show a later reversal if replacement costs make it negative again. Do not interpolate without a stated timing convention.
- Period ROI equals final cumulative cash flow divided by initial cost, expressed as a percentage. Label the horizon and distinguish it from an annualized or discounted return. Compare scenarios with the same horizon and baseline.
- Zero savings, net losses and negative ROI are valid results. Show “Belum balik modal dalam periode analisis” if no crossing occurs. Reject a zero denominator, unsupported escalation, invalid replacement dates and missing required inputs.

Before activating either tool, obtain independent hand calculations, a signed-off model version, dated source coverage, a named maintainer, error-state tests and a fail-closed expiry check. Preserve the unavailable state if any required dependency is unresolved.
