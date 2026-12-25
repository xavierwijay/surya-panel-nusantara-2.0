# Solar Modernism · Design strategy

[Review guide](../README.md) · Proposed direction for Phase 3

Use the original photography, compact display type and dark olive identity as the starting point. The PT Ziyad roof already frames a strong opening. Move the copy onto a reliable contrast surface and let visitors reach the installation work quickly. Avoid using the same project crop twice in sequence.

## Palette and legibility

| Token | Exact value | Role |
| --- | --- | --- |
| SPN Dark | `#3D4022` | Primary ink, navigation base, dark sections, strong CTAs |
| SPN Gold | `#CE8938` | Accents, directional details and emphasis on dark surfaces |
| SPN Cream | `#E1CCA5` | Reading surface, text on dark surfaces, light glass base |
| SPN Rust | `#A24B25` | Emphasis, larger marks and boundaries on cream |

Calculated pairwise contrast for opaque sRGB swatches using the [WCAG 2.2](https://www.w3.org/TR/WCAG22/) relative luminance method. Ratios are rounded for display. Recheck actual pixels when overlays, opacity or photos intervene.

| Pair | Ratio | Allowed use |
| --- | ---: | --- |
| Dark and Cream | 6.85∶1 | Body text, control labels and primary actions |
| Dark and Gold | 3.71∶1 | Large text or essential non-text boundaries only |
| Cream and Rust | 3.75∶1 | Large text or essential non-text boundaries only |
| Gold and Rust | 2.03∶1 | Decoration only |
| Cream and Gold | 1.84∶1 | Decoration only |
| Dark and Rust | 1.83∶1 | Decoration only |

Use the Dark/Cream pair for normal text. Keep at least 4.5∶1 for ordinary text and 3∶1 for qualifying large text and necessary control visuals. Back the unchanged logo with Dark so the embedded light lettering stays legible. Preserve the logo pixels and natural photo colors. Do not add neutral or status swatches. Use text, shape and icons as well as color to identify errors and selection.

## Implementation sequence

1. Map the four existing tokens to semantic surface, text, accent, border, focus, shadow and overlay variables. Derive translucent layers only from these swatches. Define fluid spacing, gutters, radii and type with CSS custom properties and Tailwind theme aliases.
2. Retain Oswald for short headings and evaluate Roboto Condensed for body copy against long Indonesian articles and numeric tables. Use sentence case for paragraphs, readable line length around 60–70 characters, generous line height, tabular numbers and 200% zoom tests.
3. Compose a photo-led hero, concise introduction, editorial service rows and asymmetric project grid. Use a quieter single reading column for articles and conventional labelled forms for tools. Reserve bento layouts for meaningful image groupings. Collapse in logical reading order.
4. Build reusable navigation, glass surface, disclosure, image viewer, action and form patterns. Specify default, keyboard focus, hover, selected, disabled, error and no-script behavior. Use a consistent inline SVG stroke style with accessible control names.
5. Start with a solid surface. Enhance a single layer with a restrained palette tint, subtle edge and supported backdrop blur. Prefer a solid panel for text over variable photography. Avoid stacked filters, full-screen live blur and distortion of content. Test disabled blur, forced colors, reduced transparency where supported and slow devices.
6. Use brief CSS transitions for state feedback. Apply the Web Animations API only when a diagram needs coordinated timing. Keep the static explanation visible, disable nonessential movement and smooth scrolling for reduced motion, and avoid autoplay. Pointer lighting is optional on fine pointers after performance and contrast checks.

Design review requires narrow and wide screenshots, keyboard and touch checks, readable captions across all crops, visible focus on glass and a functional fallback without effects.
