# Detail inventory — FG1 Frame Geometry & Fit (`02 /`)

Design input: `docs/design/inputs/home-desktop.png` (1642×3832 canvas). Section frame on the canvas: `[135, 953, 1617, 1626]`, 1482 × 673. Compare width: 1440 CSS px. Scale = live frame width / 1482; at 1440 the Hero frame is 1333 CSS px, so about 0.90.

Mobile direction, not a pixel target: `docs/design/inputs/home-mobile/02.png`.

Positions are design pixels, measured by script on the canvas. Boxes are `[x0, y0, x1, y1]`.

Confirmed by the user on 2026-12-01, with D1–D5 accepted as proposed. Fidelity first; configuration details are refined after the user has used the section in the editor.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Section frame: shares the Hero's bottom rule as its top edge. Left and right frame lines continue from the Hero. | top `y 952–953`, bottom rule `y 1625–1626`, frame lines `x 135` and `x 1617` | intended | ✓ Matched (`w1440-overlay.jpg`: 1333×605 frame aligned flush to Hero bottom rule, continuous left/right borders) |
| 2 | Three rows: header `953–1077` (124), diagram `1077–1467` (390), fit bar `1467–1626` (159) | full-width hairlines at `y 1077` and `y 1467`, `x 120–1638` | intended | ✓ Matched (`w1440-overlay.jpg`: header 8.37cqi, diagram 26.32cqi, fit bar 10.73cqi hairlines register on design rules) |
| 3 | Crosshairs where each row rule meets the frame lines, overshooting outside the frame like the Hero's | `(135, 1077)`, `(1617, 1077)`, `(135, 1467)`, `(1617, 1467)`, `(135, 1626)`, `(1617, 1626)` | intended | ✓ Matched (`w1440-overlay.jpg`: all 6 edge crosshairs via `snippets/crosshair.liquid` register on rule intersections) |
| 4 | Midpoint crosshair on the diagram row's top rule, over the front/side split; short tick on the bottom rule | `(≈862, 1077)`; tick at `(≈862, 1467)`, to be measured exactly when the spec is written | intended | ✓ Matched (`w1440-overlay.jpg`: midpoint crosshair at 49.055% on top diagram rule and `sm` vertical tick on bottom rule) |
| 5 | Section number `02`: regular sans, small | `[140, 1025, 163, 1043]`, cap about 18 | intended | ✓ Matched (`w1440-overlay.jpg`: header top-left `02` registers on design) |
| 6 | Cobalt slash between number and title, slanted | `[177, 1027, 185, 1043]` | intended | ✓ Matched (`w1440-overlay.jpg`: cobalt `/` between `02` and title) |
| 7 | Title `FRAME GEOMETRY & FIT`: uppercase geometric sans, regular weight, wide tracking (not bold) | `[204, 1021, 621, 1043]`, cap 22 (font size about 30) | intended; see D1 | ✓ Matched (measured `title`: `Δx +0.9, Δy -0.1, Δw +0.1, Δh 0` px; H3 preset updated per D1) |
| 8 | Right note `PRECISION MEASUREMENTS FOR A TAILORED FIT.`: mono uppercase, right-aligned to the frame inset, baseline shared with the title | `[1149, 1026, 1589, 1038]`, cap 12 | intended | ✓ Matched (measured `note`: `Δx -0.6, Δy -0.2, Δw -0.5, Δh 0` px) |
| 9 | Front view image, contained, uncropped | `[178, 1169, 799, 1352]` | intended | ✓ Matched (`w1440-overlay.jpg`: front `.frame-geometry__media` box aligns with design crop) |
| 10 | Side view image, contained, uncropped | `[972, 1159, 1584, 1334]` | intended | ✓ Matched (`w1440-overlay.jpg`: side `.frame-geometry__media` box aligns with design crop) |
| 11 | Cobalt `FRAME WIDTH` dimension line with end caps, above the front view | `[173, 1117, 800, 1142]`; label `[384, 1103, 597, 1116]`, value bold | intended | ✓ Matched (measured `frame width line`: `Δx +0.9, Δy -0.3, Δw -0.9, Δh -0.1` px; measured `frame width label`: `Δx -0.2, Δw +1.3` px, height verified on `w1440-overlay.jpg`) |
| 12 | Cobalt `LENS HEIGHT` vertical dimension line with caps, right of the front view | `[820, 1167, 842, 1351]`; 3-line label `[853, 1228, 923, 1289]` | intended | ✓ Matched (`w1440-overlay.jpg`: vertical cobalt line + caps and 3-line `LENS / HEIGHT / 36.0 mm` label register on design) |
| 13 | Cobalt `LENS WIDTH` dimension line under the left lens | `[230, 1369, 437, 1393]`; 2-line label `[287, 1399, 391, 1432]` | intended | ✓ Matched (`w1440-overlay.jpg`: cobalt line + caps and 2-line `LENS WIDTH / 51.0 mm` label register on design) |
| 14 | Cobalt `BRIDGE WIDTH` dimension line under the bridge | `[488, 1369, 541, 1391]`; 2-line label `[470, 1399, 596, 1432]` | intended | ✓ Matched (`w1440-overlay.jpg`: cobalt line + caps and 2-line `BRIDGE WIDTH / 21.0 mm` label register on design) |
| 15 | Dashed cobalt vertical centerline through the bridge | `x ≈ 489`, `y ≈ 1125–1350` | intended | ✓ Matched (`w1440-overlay.jpg`: dashed cobalt centerline through bridge aligns with design) |
| 16 | Cobalt `TEMPLE LENGTH` dimension line under the side view | `[1032, 1355, 1586, 1380]`; label `[1205, 1387, 1440, 1400]` | intended | ✓ Matched (measured `temple length line`: `Δx -0.2, Δy -1.3, Δw -0.8, Δh -0.1` px; measured `temple length label`: `Δx -1.1, Δw +1.1` px, height verified on `w1440-overlay.jpg`) |
| 17 | Dimension labels: mono uppercase, label regular and value bold, ink colour | caps about 12–13 | intended | ✓ Matched (correction after Review 1: Roboto Mono 700 across dimension labels to match design stroke weight on `w1440-side.jpg` / `w1440-overlay.jpg`; `frame width label` `Δx -0.2, Δw +1.3` px, `temple length label` `Δx -1.1, Δw +1.1` px; lowercase `mm`, ink colour) |
| 18 | `SELECT FIT` label: sans uppercase, bold | `[151, 1528, 248, 1541]` | intended | ✓ Matched (`w1440-overlay.jpg`: bold uppercase sans `SELECT FIT` registers at left of fit bar) |
| 19 | Three fit buttons in one row, square, 1 px line border, label and code mono uppercase | Narrow `[285, 1506, 540, 1562]`, Standard `[552, 1505, 813, 1562]`, Wide `[826, 1506, 1076, 1562]`; each about 256 × 57, gap about 12 | intended | ✓ Matched (measured `narrow fit label`: `Δx +1.5, Δw +0.1` px; `narrow fit code` with spaced hyphens `48 - 20 - 140`: `Δx +1.4, Δw +0.1` px; cap line verified on `w1440-overlay.jpg`) |
| 20 | Selected fit: solid cobalt fill, paper text, no border change in size | Standard `[552, 1505, 813, 1562]` | intended | ✓ Matched (measured `selected fit`: `Δx +0.4, Δy -0.8, Δw -0.4, Δh -0.1` px; solid cobalt fill, paper text) |
| 21 | Vertical hairline between the fit buttons and the readout | `x 1132–1134`, `y 1492–1584` | intended | ✓ Matched (`w1440-overlay.jpg`: vertical divider hairline at 67.34% registers on design) |
| 22 | `FRAME SIZE (mm)` label: mono uppercase | `[1189, 1495, 1325, 1508]` | intended | ✓ Matched (`w1440-overlay.jpg`: `FRAME SIZE (mm)` mono label aligns above readout) |
| 23 | Readout: 4 columns `F L B T` over values `144.0 51.0 21.0 145.0`, mono, centred per column | `[1207, 1529, 1539, 1565]` | intended | ✓ Matched (correction after Review 1: measured `readout` `Δx -0.4, Δy -0.8, Δw -0.4, Δh -0.1` px; letters `1.2cqi` / values `1.14cqi` matching design ~12 / ~11 design px cap heights; `F L B T` column centres aligned to design `1231, 1326, 1419.5, 1515` on `w1440-overlay.jpg`) |
| 24 | Cobalt circled `(i)` icon at the right end of the readout | `[1588, 1527, 1612, 1551]` | intended; see D4 | ✓ Matched (`w1440-overlay.jpg`: cobalt circled `(i)` disclosure button registers at right of readout; hidden when `info_text` is empty per D4) |
| 25 | Faint glow or shading behind the frames and the panel | around the images | noise (AI rendering) | |
| 26 | Letterform defects in the fit labels (`NARROW`, `STANDARD`, `WIDE` glyphs malformed) | fit buttons | noise (AI rendering) | |

## Mobile direction (`home-mobile/02.png`, 851 wide)

- Header stacked: `02 / FRAME GEOMETRY & FIT` on one line, a rule with end crosshairs, then the note on its own line.
- One framed panel holds both views stacked: the front view with all front callouts, then the side view with `TEMPLE LENGTH`. Callouts stay legible.
- `SELECT FIT`, then the three fit buttons in **one row**, each with the name over the code on two lines; Standard is selected in cobalt.
- A second framed panel: `FRAME SIZE (mm)`, `F L B T` over values, `(i)` top right.
- The frame lines and crosshairs follow the same line system as desktop.

## Decisions for the user

- **D1 — Section title style.** The design draws the title in regular weight with wide tracking. The H3 preset default (TY1) is bold with -2 tracking. Proposal: change the H3 default to regular weight and wide tracking (about +8), so every `0N /` section title matches the design. H3's only consumer today is this role.
- **D2 — Mobile fit buttons.** `DESIGN.md` text says a 3-row stack at 375; the mobile image shows one row of three two-line buttons. Proposal: follow the image, keeping each button at least 48 px tall, and stack only below the width where a label would overflow.
- **D3 — Lens height value.** Desktop shows `36.0 mm`, mobile `38.0 mm`. These are fit data in block settings, not design. Proposal: defaults follow desktop (`36.0`).
- **D4 — `(i)` icon.** `DESIGN.md` marks it optional. Proposal: an accessible disclosure that shows a short merchant-set explanation; hidden when that text is empty.
- **D5 — Callout geometry.** Proposal: the dimension lines and labels are a section-owned overlay positioned against the image boxes. Their values come from the selected fit, and merchants do not move them. This keeps the drawing exact without per-merchant layout settings.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| | | |
