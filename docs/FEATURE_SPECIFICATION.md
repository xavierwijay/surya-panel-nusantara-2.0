# Feature plan and acceptance criteria

[Review guide](../README.md) · [Data rules](DATA_SOURCES.md)

## Company pages and services

Lead with the real installation, the type of work SPN does and an Indonesian consultation link. Follow with the company summary, five service paths, approved statistics, project highlights, FAQ, approved testimonials and full contacts. Keep a direct contact option even when the guided flow is available. Carry the profile's process from survey and design through installation and maintenance, vision and three missions into the dedicated profile.

| Verified source category | Proposed detail focus | Relevant documentation |
| --- | --- | --- |
| Instalasi Perumahan | Household needs, daytime demand, consultation | No separate residential case in the source |
| Sistem Komersial | Offices, factories and business operations | PT Ziyad and Resto Aperto |
| Pemeliharaan | Cleaning, checks and support requests | Do not imply a documented contract |
| Instalasi Integrated Farming System | Farm electricity and irrigation | Integrated Farm |
| Pemasangan Lampu PJUTS | Independent outdoor lighting | PJUTS Area |

Review the four existing FAQ topics of cost, cloudy weather, lifetime and staged expansion. Use native disclosure elements with descriptive summaries. Retain evidence-dependent sections as reusable components and render them only with approved content.

## 1. Interactive project showcase

Build the full list in HTML. Derive category controls from approved records, initially agriculture, commercial and public infrastructure. Provide “Semua”, a result count, clear filters, an empty state and keyboard-operable links. Preserve meaningful filters across back navigation. Never imply a commercial client is residential to fill a category.

Each approved detail shows the recorded description, place and year where known, system label, photo captions, related service and a consultation action carrying the project ID. Preserve image order. A normal link can open an enlarged derivative without JS. Enhance with a named native dialog, explicit close, next and previous buttons, keyboard arrows, Escape, visible position, focus containment and return. No timed slide changes. Missing optional data disappears cleanly.

## 2. Knowledge center

Use Indonesian labels for fundamentals, technology, installation, maintenance, efficiency and Indonesian regulations. Show populated categories only. Begin with reviewed material that answers recurring questions. Do not publish placeholders or assign fictional authors.

Generate a static listing and detail pages from approved Markdown. Provide category navigation, a labelled search field, clear action, result count and no-match guidance. Filter a small build-generated index of published titles, summaries and topic terms locally. Maintain readable listings without JavaScript. Include headings, a calculated reading-time estimate, real publication and update dates, sources, related articles, article metadata and a contextual next step. Corrections trigger re-review. If no articles are approved, omit the public listing and link to available education.

## 3. Solar system comparison

Render a side-by-side table or stacked equivalents with a native selection control. Selecting a system emphasizes its explanation and conceptual energy flow. Each state covers grid dependency, batteries, outages, benefits, limits and likely use cases. Provide a text equivalent for the diagram and a visible label such as “Ilustrasi aliran energi, bukan diagram instalasi listrik.”

| System | Educational distinction to verify before publication |
| --- | --- |
| On-Grid | Grid-connected daytime use. A standard grid-tied configuration without backup should not promise electricity during an outage. |
| Off-Grid | Independent operation. Continuous supply depends on storage or another source, demand and available energy. |
| Hybrid | Can coordinate generation, storage and the grid. Backup depends on compatible equipment, configuration, available energy and designated loads. |

Explain tradeoffs in plain language. Diagrams remain conceptual, contain no wiring instructions and remain meaningful with motion disabled. Submit the selected preference to the editable consultation only on request.

## 4. Solution finder

Collect property type, grid availability, primary goal, daytime demand, backup needs and city or district. Include “belum tahu” options, back, reset and a summary. Preserve answers in memory during the flow. A deterministic rule table provides reasons.

- No grid → explore independent supply and ask about loads and autonomy.
- Grid available, daytime use and savings objective → explore grid-connected generation. Low daytime use calls for load-profile review.
- Backup essential → explore appropriately configured backup options and identify priority loads. Grid availability still matters.
- Conflicting or unknown inputs → explain what is missing and offer consultation. Relevant farm and lighting needs also link to their service.

The result explains uncertainty and alternatives. It cannot specify final capacity, engineering suitability, approval or guaranteed savings. Transfer selected answers into the consultation for review.

## 5–6. Savings and ROI

Each hub link describes inputs, outputs and availability. Apply separate eligibility checks described in the [data specification](DATA_SOURCES.md). Block incomplete or unsupported scenarios with a clear Indonesian explanation and a consultation path. Never show sample numbers as a customer result.

Savings presents monthly and annual energy, the portion used on-site, estimated remaining grid consumption and a range of avoided energy charges with assumptions and source dates. ROI requires a cost and a supported annual savings basis. Show side-by-side scenario assumptions, annual net and cumulative cash flows, simple payback status and period ROI. Provide a table alongside any chart. Recalculate or clear obsolete results after editing inputs. Include a clear estimate disclaimer next to outputs and in shared summaries.

## 7. Smart WhatsApp consultation

Ask for name, property type, city or district, system preference including undecided, primary requirements and optional notes. Explain that the visitor will review the message before leaving the site. Provide visible labels, length limits, field-level hints, error summary, edit, reset and an accessible message preview.

Use a shared consultation component on the standalone route and optionally inline after tool results. Pass personal context in memory on the same page. Cross-page URLs may contain only allowlisted public identifiers such as project slugs. Provide copy and paste for voluntary transfer if a full page change would discard private inputs. Do not send private answers in internal query strings.

Generate plain Indonesian text with the approved company name, relevant fields and only the summaries the visitor elected to include. Display as text. Encode the final message once for the fixed, confirmed WhatsApp recipient. Only an explicit “Lanjut ke WhatsApp” action opens the external URL. Explain that WhatsApp receives the text and the visitor completes sending there. Offer copy and direct contact if the link is too long or the app is unavailable. No local storage, database, tracking payloads or automatic sending. Test the destination without contacting the company.
