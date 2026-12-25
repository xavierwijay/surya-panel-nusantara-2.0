# Existing project audit

[Review guide](../README.md) · Observations on 24 December 2026

## Repository evidence

| Property | [Original at 901738e2](https://github.com/xavierwijay/surya-panel-nusantara/tree/901738e2d24f29f7ace5de6b9014a96866aa72a9) | [Destination at b0acd1ed](https://github.com/xavierwijay/surya-panel-nusantara-2.0/tree/b0acd1ed778a8d1720a4fe08e772e24f646dc0cb) |
| --- | --- | --- |
| Default and only advertised branch | `master`, tip 3 Feb 2026 | `main`, tip 24 Dec 2026 |
| Reachable commits | 52, linear from `aa51ca12` | 1, separate initial commit |
| Files at tip | 52, including npm lock and Astro starter README | 1, a 41-byte README headed `surya-panel-nusantara-2.0` with the text `revitalisasi` |
| Hosting evidence | GitHub records a Production deployment for the tip. Repository homepage links to [Vercel](https://surya-panel-nusantara.vercel.app/). | No GitHub deployment records returned. External hooks and auto-deploy settings remain to be checked. |
| Controls observed | Public, branch reported unprotected, no advertised tags | Public, branch reported unprotected, no advertised tags, merge commits enabled |

GitHub metadata, commit lists, recursive trees, file content, lock metadata and Git remote refs were read without a checkout. The workspace was empty and outside Git. Both trees were complete. No license file, workflows, submodules, LFS configuration or checked-in environment file appeared at either tip. The project images were readable binaries. A historical secrets, rights and license review remains necessary before importing history. Repository visibility does not establish permission to republish customer material.

See the [inventory](INVENTORY.md) for sizes and source links. Static review covered every page, component, data file, layout, script, stylesheet and configuration file. The lock was parsed for resolved dependencies. All 20 local rasters were visually inspected and the SVG markup reviewed. This audit did not build the application or test the proposed dependency combination.

## What customers can reach

Read-only HTTP checks on the repository-linked Vercel host produced the following results. Body sizes are observed response bytes, not page weight.

| URL | HTTP | Observed body and behavior | Required disposition |
| --- | --- | --- | --- |
| [Home](https://surya-panel-nusantara.vercel.app/) | 200 | 43,308 bytes. Full-screen PT Ziyad roof photo, one heading, eight section anchors, direct WhatsApp. No main landmark. | Keep project-led opening and Indonesian consultation action. Restore a main landmark and skip link. |
| [Profile](https://surya-panel-nusantara.vercel.app/company-profile) | 200 | 29,310 bytes. Introduction, survey through maintenance, statistics, vision, three mission points. Four external Unsplash images loaded. English metadata and some English labels. | Preserve business narrative. Verify dates and imagery, localize metadata. |
| [Portfolio](https://surya-panel-nusantara.vercel.app/portfolio) | 200 | 56,762 bytes. Four inline carousels and click overlays, 22 image elements including shared UI. | Keep the gallery content. Give each project a stable URL and accessible controls. |
| [Projects](https://surya-panel-nusantara.vercel.app/projects) and trailing slash | 200 | Zero bytes in each response. `src/pages/projects.astro` is empty. | Permanent HTTP redirect to canonical portfolio, exclude from sitemap. |
| [404](https://surya-panel-nusantara.vercel.app/404) and a missing path | 404 | 3,319 bytes. Indonesian explanation and home link. Shares indexable metadata and business schema. | Keep status, add noindex and omit error-page business markup. |
| [Robots](https://surya-panel-nusantara.vercel.app/robots.txt), [index](https://surya-panel-nusantara.vercel.app/sitemap-index.xml), [child sitemap](https://surya-panel-nusantara.vercel.app/sitemap-0.xml) | 200 | Allow-all robots. Four URLs including `/projects/`. Profile and portfolio also served 200 with trailing slash. | Apply one consistent slash policy. Generate only approved, canonical pages. |

**Host discrepancy.** Astro site config, observed canonicals, social image and sitemap target `https://www.panelsuryasolo.com`. The local resolver could not reach that hostname. Google Public DNS A queries returned status 3 (NXDOMAIN) for both the apex and www during this check. This is a point-in-time observation. Domain ownership, the intended production host, other aliases and actual search traffic remain unknown. Do not redirect the old domain, edit DNS or promote the Vercel alias based on this observation.

## Browser inspection

Inspected the existing deployment in the in-app browser, using viewport screenshots and the accessibility tree. The observations below are samples, not a conformance score.

- **1440 × 900, home.** The wide logo and floating navigation already establish the visual identity. The white hero headline crosses pale sky. The supporting line is easy to lose against the photograph. Use a predictable dark backing and recheck each crop.
- **390 × 844, home.** The portrait logo, two-line heading and CTA fit. The collapsed drawer still exposed its links in the accessibility tree. After opening, Escape left the toggle expanded. Make the closed region inert and restore focus when dismissed.
- **768 × 1024, portfolio.** The same farm aerial appears in the banner and immediately below as the first project image. Project text sits on a changing background. Use distinct crops and persistent captions with visible gallery controls.
- **1280 × 800, profile.** White lettering on cream weakens the wide logo. The four external images loaded but do not establish company work. Place the unchanged logo over Dark and prefer cleared local project imagery.
- The custom error page exposed headings and the return link. No consultation was sent. Full browser coverage, real devices, performance and assistive technology tests remain planned.

## Code and interaction findings

| Source | Evidence | Plan |
| --- | --- | --- |
| `src/layouts/BaseLayout.astro`, `src/pages/index.astro` | Site language, descriptions, canonical URLs, Open Graph, Twitter and LocalBusiness exist. Static address is duplicated. Business URL and description change with the page. Robots always says index. | Retain metadata intent. Derive identity from one record and emit page-appropriate schema and indexing. |
| `BrandLogo`, `DesktopNavbar`, `MobileMenu`, `src/scripts/site.ts` | Logo uses local `#home` even on inner pages. Six navigation links target home. Scroll hides the desktop header. Mobile toggle icon depends on JS. No Escape or focus restoration. | Cross-page logo points home. Maintain fragment support, avoid hiding focused controls and offer usable HTML navigation. |
| `FloatingSocial`, `Footer` | A clickable div with button role has no keyboard activation handler. Closed links have zero opacity. Repeated icon and text names. Footer has usable map, tel, email and social links. | Use a real disclosure or visible links, hide closed content semantically and retain footer fallback. |
| `Hero`, `About`, `Projects` | Eager local hero, restaurant image for introduction and first three projects by array order. Cards have pointer styling but no destination. About alt is generic. | Link actual details, curate featured order, add descriptive Indonesian alternatives. |
| `Services`, `FAQ`, `Stats`, `Testimonials` | Five services, four native disclosures, three counters initialized at zero and three hardcoded five-star testimonials. Text and SVG markup are embedded in templates. | Preserve native FAQ interaction. Separate evidence from presentation. Render verified final values without animation dependencies. |
| `src/pages/portfolio.astro`, lines 53–235 onward | Focusable div opens on click only. Eight arrow buttons lack accessible names. Autoscroll repeats every 5–6 seconds. Duplicate initialization paths and drag handlers complicate interaction. Missing year falls back to 2024. | Replace with links, explicit manual controls and native dialog. Remove invented fallbacks. |
| Global CSS, layout and scripts | Four tokens already exist. Additional white, black and gray utilities are widespread. Two Google font stylesheets, global AOS, smooth scroll and timer counters have no reduced-motion path. Home has 21 AOS attributes. No responsive srcset in the sampled HTML. | Keep palette, reduce external requests, make content visible by default, reserve image space and load scripts by feature. |

## Content requiring reconciliation

- [Company profile](https://github.com/xavierwijay/surya-panel-nusantara/blob/901738e2d24f29f7ace5de6b9014a96866aa72a9/src/pages/company-profile.astro#L76) says 2020 in the narrative and [2017 in the statistics](https://github.com/xavierwijay/surya-panel-nusantara/blob/901738e2d24f29f7ace5de6b9014a96866aa72a9/src/pages/company-profile.astro#L129). Brand artwork reads “Surya Nusantara” and “CV. Solo Surya Panel”, while site data says “Surya Panel Nusantara”. Confirm trading and legal names separately. Preserve artwork regardless.
- Home and profile cite 115+ projects and 15+ cities. Home adds 96% satisfaction. No dated counts or survey method are recorded. Three attributed quotes in `Testimonials.astro` lines 24, 44 and 64 need authenticity, rating and consent records.
- The homepage description promises up to 100% electricity savings. FAQ lines 19, 47 and 61 discuss incentives, 3–5 year returns, panel lifetime, warranty and expansion. Also review claims of leadership, property appreciation and maintenance-free PJUTS. Keep the questions and intent, publish only supported answers.
- [Contact data](https://github.com/xavierwijay/surya-panel-nusantara/blob/901738e2d24f29f7ace5de6b9014a96866aa72a9/src/data/site.ts) agrees with the sampled footer. Phone +62 821-3572-0009, WhatsApp 6282135720009, email suryanusantara02@gmail.com, Jl. Porong No.17, Pucangsawit, Kec. Jebres, Kota Surakarta, Jawa Tengah 57125. Instagram @surya__nusantara and TikTok @panel.surya.solo. Confirm control and availability with SPN. The unused map embed describes Solo generally. Avoid inferring an exact pin.

## Assets and projects

[Four source records](https://github.com/xavierwijay/surya-panel-nusantara/blob/901738e2d24f29f7ace5de6b9014a96866aa72a9/src/data/portfolio.ts) account for all 11 project images, totaling 9,475,936 original bytes. Descriptors in the capacity field are system labels. No rated kWp, battery capacities, measured production or financial results are recorded.

| Source title and recorded place | Recorded year and system label | Photographs in source order | Proposed slug |
| --- | --- | --- | --- |
| Integrated Farm, Jawa Tengah | 2024 · Hybrid System | Aerial with arrays, ponds, covered enclosure | `integrated-farm` |
| PT Ziyad, Solo | 2023 · Commercial On-Grid | Lobby, rooftop arrays, equipment room | `pt-ziyad` |
| Resto Aperto, Yogyakarta | 2024 · Hybrid Backup | Roof, equipment, street frontage | `resto-aperto` |
| PJUTS Area, “VARIOUS” | 2023 · Stand-alone | Two views of outdoor solar lighting | `pjuts-area` |

Confirm whether PJUTS represents several sites, whether years are completion dates and whether each image may be republished. Omit unspecified places and capacities. Preserve `intergrated-farm` spelling on disk until an intentional path migration. Review customer names, identifiable signage, equipment details and location metadata before serving derivatives.

Public assets include six logo or icon variants, three social PNGs and a starter Astro SVG. The wide, portrait and tab PNGs are the active brand set. Preserve alternate files and exact case including `LOGOSURYANUSANTARAPOTRAIT.png`. Do not substitute the starter SVG. Profile photos are remote references. Confirm licenses and attribution before reuse.
