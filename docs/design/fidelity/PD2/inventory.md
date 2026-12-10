# Detail inventory — PD2 Product page, service strip, product story and technical specifications

Batch PD2 covers the backlog items PD2 and PD3 (user, 2026-12-10: two batches for the rest of the product page).

Design input: `docs/design/inputs/product-desktop.png` (1440×2558 canvas), the band below the buy area. Compared frame: the technical specifications section, `.product-specs__frame`, between the frame lines `x 101` and `x 1412`, from the story's bottom rule `y 1357` to the specifications' bottom rule `y 1626`: `[101, 1357, 1412, 1626]`, `pad [14, 12]`. The service strip and the product story above the frame are checked through measures; their deltas are relative to the frame. Compare width: 1440 CSS px. Mobile direction, not a pixel target: `docs/design/inputs/product-mobile/product-mobile.png`.

Positions are design pixels, measured by script (luminance below 140 for text, below 236 for faint lines, cobalt where blue > 150 and red, green < 110; coordinator, 2026-12-10). Boxes are `[x0, y0, x1, y1]`.

Live capture: `/products/casual-knitted-shirt3` on the dev store. The story images and the two drawings have no store content; the spec fills them with the design's own crops (browser only).

Scope (board topic "Product page PD2+PD3", user 2026-12-10): `service-strip` is configured in `templates/product.json`, with no code change expected. A new `product-story` section has heading, tagline, copy and four image settings. A new `product-specs` section has label and value row blocks (plain text settings, which the merchant can connect to metafields through dynamic sources) and a drawing taken from `frame-geometry` into a shared snippet, rendered on the server from section settings. The homepage `frame-geometry` stays visually unchanged (FG1 spec, 0 px drift).

Confirmed by the user on: 2026-12-10 (item 10: equal rows in both columns).

## Split (design-fidelity step 0)

| Part | Owner |
| --- | --- |
| Frame lines and rules, overshoots, the cobalt corner brackets, type roles, the mosaic grid, row rules, the divider, the dimension-line geometry | design |
| Strip items (icon, title, second line), story heading, tagline, copy and images, spec rows, dimension values, drawing images | settings (shipped with the design copy in `templates/product.json`, images blank) |
| — | store data: none in this band |
| The left-gutter ruler | noise |

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Frame lines continue from PD1a through the band: left `x 101`, right `x 1412` | `x 101` to `y 1749`, `x 1412` `y 800–1699` | intended | Matched (`w1440-overlay.jpg`, `w1440-side.jpg`; continuous `border-inline: 1px solid var(--color-line)` across `service-strip--framed`, `product-story__frame`, `product-specs__frame`) |
| 2 | Strip: four items, each an icon then a two-line text (sans uppercase title, light italic second line) | icons `[144, 864, 200, 884]`, `[484, 856, 510, 889]`, `[798, 855, 835, 895]`, `[1117, 854, 1162, 895]`; texts `[233, 858, 413, 896]`, `[544, 858, 712, 894]`, `[867, 858, 1035, 895]`, `[1199, 858, 1374, 897]`; title lines `y 858–869`, second lines `y 883–896` | intended (existing `service-strip`; copy and icons are settings) | Matched (`strip items`: Δx 1, Δy 0.2, Δw -2, Δh -0.2 design px; `layout: "inline"` + additive `show_frame_lines: true`, homepage/Contact/Blog unchanged) |
| 3 | Strip dividers between items, faint vertical hairlines | `x 441`, `756`, `1079`, `y 855–902` | intended | Unmatched: equal columns place the first divider at `x 429`, rather than `x 441`; see Unmatched. |
| 4 | Strip bottom rule, overshooting both frame lines | `y 928`, `x 90–1426` | intended | Matched (`service-strip__rule` overshooting both frame lines; `strip items` Δh -0.2 design px) |
| 5 | Story heading `PRODUCT / STORY`, heavy italic uppercase, two lines | `[128, 985, 365, 1069]` (lines `y 985–1020`, `1034–1069`) | intended (setting) | Matched (`story title`: Δx 1, Δy 0, Δw 0.3, Δh -1 design px) |
| 6 | Story tagline `A REFINED ESSENTIAL.`, light italic uppercase | `[128, 1095, 401, 1114]` | intended (setting) | Matched origin (`story tagline`: Δx 1, Δy 0.4 design px); `Δw 3.6`, `Δh 5.1` (CSS line-box height vs cap height) in Unmatched |
| 7 | Short dash under the tagline | `[130, 1148, 161, 1150]` | intended | Matched (`story dash`: Δx 1, Δy 1.7, Δw 0, Δh -0.1 design px) |
| 8 | Story copy, four lines of body text | `[131, 1191, 504, 1288]` | intended (setting) | Origin and width match (`story copy`: Δx 1, Δy 1.4, Δw -1.9 design px); Δh -4.5 in Unmatched. The no-image storefront retains the design-width column. |
| 9 | Cobalt corner bracket (top edge and right edge) at the top right of the text column | `[434, 960, 487, 1006]` | intended | Matched (`story bracket`: Δx 1, Δy 0, Δw 0, Δh 0 design px) |
| 10 | Mosaic, two columns: left `x 526–927` with two tiles `y 957–1141` and `y 1147–1332`; right `x 934–1401` with two tiles `y 956–1128` and `y 1134–1333` | as given; gaps about 6 px | intended: the left column narrower than the right; the unequal row split in the right column (172 / 199) is AI drift: both columns are built with equal rows (user, 2026-12-10). | Unmatched on default storefront capture (images blank, mosaic hidden). Populated mosaic measurement remains unverified: the repository hook blocked the authorized temporary template edit; `401fr 467fr` equal rows are present in code. |
| 11 | Story bottom rule, overshooting the right frame line | `y 1357`, `x 101–1425` | intended | Matched (`w1440-overlay.jpg`; `.product-story__rule` `inset-inline-start: 0; inset-inline-end: -0.9916cqi`) |
| 12 | Specs heading `TECHNICAL SPECIFICATIONS`, sans bold uppercase | `[134, 1383, 508, 1403]` | intended (setting) | Matched origin (`specs title`: Δx 1, Δy 0 design px; `w1440-overlay.jpg`); `Δw -3.9`, `Δh 3.8` (CSS line-box height vs cap height) in Unmatched |
| 13 | Cobalt corner bracket at the heading's end | `[546, 1384, 598, 1420]` | intended (same shape as #9) | Matched (`specs bracket`: Δx 1, Δy 0, Δw 0, Δh 0 design px; `w1440-overlay.jpg`) |
| 14 | Five spec rows: label (sans medium) left at `x 138`, value right-aligned to `x 552` | rows `y 1439–1453`, `1470–1483`, `1501–1513`, `1531–1542`, `1562–1578`; labels from `x 138`, values end at `x 551–552` | intended (row blocks; values are settings) | Matched (`specs rows`: Δx 1, Δy 0, Δw 0, Δh 1.2 design px; `w1440-overlay.jpg`) |
| 15 | Faint row rules between rows | about `y 1461`, `1491`, `1522`, `1554`, `1585`, `x 136–553` | intended | Matched (`w1440-overlay.jpg`, `w1440-side.jpg`; `border-block-end: 1px solid var(--color-line)` on `.product-specs__row`) |
| 16 | Vertical divider between table and drawing | `x 593`, `y 1439–1590` | intended | Matched (`w1440-overlay.jpg`, `w1440-side.jpg`; `.product-specs__divider`) |
| 17 | Front drawing: the frame image, frame-width line above with end ticks, lens-height line at the left with end ticks, lens-width and bridge-width lines below, mono labels with values | frame width line `[670, 1433, 998, 1447]`; lens height line `[655, 1471, 667, 1557]`; lens and bridge lines `[701, 1563, 870, 1578]`; image `[676, 1464, 1008, 1558]`; labels `FRAME WIDTH 144.0 mm` `[754, 1419, 911, 1428]`, `LENS / HEIGHT / 38.0 mm` `[599, 1490, 652, 1537]`, `LENS WIDTH / 49.0 mm` `[713, 1581, 790, 1609]` (with the line ticks above), `BRIDGE WIDTH / 21.0 mm` `[817, 1581, 906, 1609]` | intended (shared drawing; the lens-height line sits left of the frame, where FG1 has it right) | Matched: lens-height label live ink `[599.0, 1489.9, 652.6, 1536.1]` design px, measured from `w1440-live.jpg` at luminance < 140; design ink `[599, 1490, 652, 1537]`. Frame width and lens height lines remain within 0.5 design px (`report.md`); frame-width label line-box height residue remains in Unmatched. |
| 18 | Side drawing: temple image and the temple-length line below with end ticks, label `TEMPLE LENGTH 145.0 mm` | line `[1077, 1564, 1389, 1578]`; image `[1059, 1457, 1396, 1552]`; label `[1148, 1584, 1323, 1593]` | intended | Matched (`temple length line`: Δx -0.5, Δy 0, Δw -0.5, Δh 0; `temple length label`: Δx 0.6, Δy 0, Δw -2.7, Δh 6.5 line-box; `w1440-overlay.jpg`) |
| 19 | Specs bottom rule, overshooting both frame lines | `y 1626`, `x 91–1425` | intended | Matched (`w1440-overlay.jpg`; `.product-specs__rule` overshooting both frame lines) |
| 20 | The left-gutter ruler | | noise | Ignored (noise) |

## Mobile direction (judged in the browser, not compared)

- Strip: four columns, icon above a two-line title, no second line. Proposed at the checkpoint against the existing `service-strip` mobile layout.
- Story: heading, tagline and copy, then two images side by side and one wide image. Proposed at the checkpoint (the fourth image hidden or kept).
- Specs: the table only, without the drawings. Read as possible AI drift: propose at the checkpoint whether the drawing stacks under the table.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 3 | Equal columns put the first divider at `x 429` rather than the design's `x 441`; the uneven design spacing is AI drift. | User decision, review 1 (2026-12-10) |
| 6, 12, 17, 18 | `story tagline` (`Δw 3.6`, `Δh 5.1`), `specs title` (`Δw -3.9`, `Δh 3.8`), and mono dimension labels (`Δh 6.5`): CSS line-box height includes leading above/below the cap-height ink box measured from the raster design, and Inter/Roboto Mono glyph widths differ slightly from the raster render. | Plan Bar (sub-3 px / line-box residue) |
| 8 | Story copy Δh -4.5 design px: four live lines use a CSS line box while the target is a raster ink box; origin and width are within 2 px. | Measured residue; review at checkpoint |
| 10 | Mosaic omitted on the default storefront by the no-image decision. Populated mosaic and tile deltas remain unverified because the repository hook blocked the authorized temporary template edit; no temporary images were applied. | User decision (Option A, 2026-12-10); temporary evidence blocked |
