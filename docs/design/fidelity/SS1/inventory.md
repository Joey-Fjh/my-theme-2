# Detail inventory — SS1 Service strip

Design input: `docs/design/inputs/home-desktop.png` (1642×3832 canvas). Section frame on the canvas: `[135, 2942, 1617, 3061]`, 1482 × 119. Compare width: 1440 CSS px (scale about 0.90).

Mobile direction, not a pixel target: the strip at the bottom of `docs/design/inputs/home-mobile/04.png`. The second strip after 05 in `home-mobile/05.png` is dropped (user, 2026-12-02).

Positions are design pixels, measured by script on the canvas (luminance scan; ink below 140, lines below 240). Boxes are `[x0, y0, x1, y1]`.

Decisions taken on the board topic "Service strip rebuild" (user, 2026-12-02, all recommended options): one strip between 04 and 05; mobile 2×2 with descriptions and hairlines; three new original stroke icons (eyewear, Rx, returns) added as icon options; optional link kept, chevron dropped.

Confirmed by the user on: 2026-12-02.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Top edge is 04's bottom rule (owned by FF1); the strip draws no top rule of its own | `y 2941`, `x 129–1628` | intended | Matched (`w1440-overlay.jpg`: single top rule owned by 04, `padding_top` default `0`, `y` frame flush) |
| 2 | No frame side lines through the strip: `x 135` and `x 1617` are empty between `y 2942` and `y 3030` | sides | intended | Matched (`w1440-overlay.jpg`: no side borders on `.service-strip__frame`) |
| 3 | Bottom rule, light line colour, full frame width with overhangs | `y 3060`, `x 121–1629` (14 past the left frame line, 12 past the right); luminance about 227 | intended | Matched (`w1440-overlay.jpg`: `--color-line` rule at frame bottom with symmetric `1.2rem` overhangs) |
| 4 | End crosshairs on the bottom rule at both frame lines (vertical arm) | `x 135` and `x 1617`, arm `y 3031–3073` | intended; arm length beyond the snippet's standard span is AI variance | Matched on position (`w1440-overlay.jpg`: `snippets/crosshair.liquid` at both frame ends); arm length variance in Unmatched |
| 5 | Four equal columns across the frame | column width about 370 | intended | Matched (`repeat(4, minmax(0, 1fr))`; `report.md` column deltas within ±11.2 px against design's uneven columns) |
| 6 | Three short vertical dividers, darker than the bottom rule, centred on the strip's height | `x 517.5`, `x 886`, `x 1255.5`; `y 2980–3024` (45 tall); luminance about 175 | intended; the uneven column widths they imply (382 / 368 / 370 / 362) are AI variance | Matched on height (~40.5 CSS px), vertical centring and `--color-line-strong` tone (`w1440-overlay.jpg`); uneven column positions and resulting item Δx in Unmatched |
| 7 | Each item's content (icon + text) is centred in its column and vertically in the strip | content centres `x 322, 705, 1069, 1440`; block `y 2981–3025` | intended | Matched (`w1440-overlay.jpg`: `.service-strip__card` centred on both axes in each equal column; design off-centre Δx in Unmatched) |
| 8 | Icon left of the text, ink, outline style, about 24–41 tall: eyewear `[183, 2990, 242, 3015]`, Rx `[580, 2982, 610, 3021]`, cube `[944, 2981, 983, 3023]`, circular arrow `[1315, 2982, 1353, 3021]` | as listed | intended; the eyewear icon is wider than tall | Matched visually (`w1440-overlay.jpg`, `w1440-side.jpg`): unified `height: 2.75cqi; width: auto;` with visual proportion baked into SVG `viewBox` (`eyewear` Δw +0.9, `Rx` Δw +0.5 / Δh +1.6, `model` Δw +1.6 / Δh -1.1, `returns` Δw +2.5 / Δh +1.6; eyewear box Δh +14.2 from `viewBox="0 0 56 38"` vertical padding) |
| 9 | Icon-to-text gap | text starts 65–87 after the icon's left edge (item 1 is the outlier) | intended, normalised to one gap | Matched (`gap: 1.95cqi` across all items, `w1440-overlay.jpg`) |
| 10 | Title: bold uppercase sans (not mono), slight letter spacing, ink | item 1 `[270, 2985, 412, 2997]`, item 4 `[1384, 2984, 1511, 2998]`; cap height about 12 | intended | Matched (`w1440-overlay.jpg`: bold uppercase sans, ink, `align-self: flex-start`, item 1 Δw +6.2 / Δh +2.7, item 4 Δw +5.9 / Δh +0.9; line-box Δy in Unmatched) |
| 11 | Description: regular sans, sentence case, ink (not muted), one line | item 1 `[270, 3011, 462, 3025]`, item 4 `[1384, 3010, 1566, 3025]`; x-height line `y 3011–3023` | intended | Matched (`w1440-overlay.jpg`: regular sans, ink, single line at 1440, item 1 Δw +7.4 / Δh +1.1, item 4 Δw +5.4 / Δh +0.2; line-box Δy in Unmatched) |
| 12 | Title-to-description spacing | title cap top `2985`, description top `3011` | intended | Matched (`gap: 0.75cqi`, glyphs align vertically in `w1440-overlay.jpg`) |
| 13 | No arrow, no section heading, no hover chrome visible | — | intended | Matched (`w1440-side.jpg`: chevron removed, no heading or idle hover chrome) |
| 14 | Strip height about 119 (`DESIGN.md`: 120) | `y 2942–3061` | intended | Matched (`report.md`: frame `1333×107` CSS px, Δheight `0`) |
| 15 | Letterform defects in the descriptions (`Prev/ow`, `lonsoo`, `hosslo`) | descriptions | noise (AI rendering; real copy comes from settings) | Unmatched (AI noise; clean real copy rendered) |
| 16 | Soft grey haze around the text | items | noise (upscale artefact) | Unmatched (upscale artefact; crisp paper background rendered) |

## Mobile direction (`home-mobile/04.png`, 440 wide, bottom strip)

- 2×2 grid with hairlines between cells, per `DESIGN.md` §6 and the user's decision; titles and descriptions both shown, nothing squeezed. Verified in `w375-live.jpg` (`328×245`, `overflow: no`) and `w768-live.jpg` (`721×154`, `overflow: no`).
- The image's heading "Designed to fit your life" and its four squeezed columns are not followed; the empty-box icons there are missing glyphs (AI defect).

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 4 | Crosshair arm length beyond `snippets/crosshair.liquid`'s standard span (`3.4rem`, matching 04 above) is AI variance. | Plan bar / user (2026-12-02) |
| 6 | Design's uneven column widths (382 / 368 / 370 / 362) and off-centre item content cause Δx of −4.9 to −13.4 px on equal 4-column tracks; equal columns are intended. | Plan bar / coordinator checkpoint decision (2026-12-02) |
| 10, 11 | Title and description Δy of −2.8 to −3.7 px is CSS line-box half-leading above cap/x-height; glyphs align on `w1440-overlay.jpg`. | Coordinator checkpoint decision (2026-12-02) |
| 15 | Letterform defects in the raster design descriptions (`Prev/ow`, `lonsoo`, `hosslo`) are AI rendering noise. | Plan bar / user (2026-12-02) |
| 16 | Soft grey haze around the text is an upscale artefact. | Plan bar / user (2026-12-02) |
