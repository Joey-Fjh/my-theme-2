# Detail inventory — MD1 Material & Detail (`03 /`)

Design input: `docs/design/inputs/home-desktop.png` (1642×3832 canvas). Section frame on the canvas: `[135, 1626, 1617, 2342]`, 1482 × 716. Compare width: 1440 CSS px (scale about 0.90).

Mobile direction, not a pixel target: `docs/design/inputs/home-mobile/03.png`.

Positions are design pixels, measured by script on the canvas. Boxes are `[x0, y0, x1, y1]`.

Confirmed by the user on 2026-12-01, with D1–D7 accepted as proposed. D7: the side frame lines continue through 03, so item 3 is built as continuous lines and judged against the page frame, not the image. D6 amended on 2026-12-01 (user): a section cannot read theme-block settings through `section.blocks`, so each item stays a section-defined `material_item` block and its tile markup lives in `snippets/material-tile.liquid`.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Top edge is FG1's bottom rule; bottom rule full width | top `y 1626` (shared), bottom `y 2341–2342`, `x 111–1638` | intended | Matched (`w1440-overlay.jpg`: top shared with FG1, bottom 1 px rule flush at frame bottom) |
| 2 | Crosshairs at the bottom corners, overshooting the frame | `(135, 2342)`, `(1617, 2342)` | intended | Matched (`w1440-overlay.jpg`: both bottom corner crosshairs via `snippets/crosshair.liquid` aligned with half-pixel offsets) |
| 3 | Side frame lines: absent between the corners (only short stubs near the crosshairs), unlike FG1's continuous lines | `x 135` and `x 1617`, `y 1626–2342` | see D7 | Matched per D7 (`w1440-overlay.jpg`: continuous 1 px `border-inline` side frame lines continuing FG1's frame) |
| 4 | Two columns: left text column and right photo mosaic, about 26% / 74% of the frame | left `x 135–439`, mosaic `x 439–1613` | intended | Matched (`w1440-overlay.jpg`: 20.51% / 79.22% frame grid; tiles 1–4 within ±0.9 px) |
| 5 | Section number `03`, regular sans | `[136, 1696, 163, 1713]` | intended | Matched (`report.md`: Δx `1`, Δy `-0.1`, Δw `2`; height aligned on `w1440-overlay.jpg`) |
| 6 | Cobalt slash | `[177, 1698, 185, 1713]` | intended | Matched (`w1440-overlay.jpg`: accent `/` between `03` and `MATERIAL`) |
| 7 | Title `MATERIAL & DETAIL` on two lines (`MATERIAL` / `& DETAIL`), uppercase, regular weight, wide tracking, the H3 preset from FG1 | `[202, 1691, 370, 1746]`; lines `1691–1713`, `1724–1746` | intended | Matched (`report.md`: Δx `0.9`, Δy `-0.1`, Δw `0.6`; 2 lines `MATERIAL` / `& DETAIL` on `w1440-overlay.jpg`) |
| 8 | Lede, 4 lines, mono uppercase regular, wide tracking: the H4 preset default | `[140, 1797, 390, 1897]`; line pitch about 29 | intended | Matched (`report.md`: Δx `1`, Δy `-0.2`, Δw `-0.4`; 4 lines aligned on `w1440-overlay.jpg`, minor monospace wrap variance) |
| 9 | Short ink dash under the lede | `[141, 1943, 174, 1944]` | intended | Matched (`w1440-overlay.jpg`: 1 px strong ink dash under lede) |
| 10 | Index list, four rows: numeral `01`–`04` and label, mono uppercase regular | `[140, 2030, 381, 2252]`; rows at `2030`, `2097`, `2165`, `2235` (pitch about 68); numerals `x 140–157`, labels `x 204–381` | intended | Matched (`report.md`: Δx `1`, Δy `-0.6`, Δw `-0.4`; labels at `13.71 CSS px`, Range end x `361.5 / 351.7 / 381.1 / 351.7` design px vs `358 / 353 / 382 / 356`) |
| 11 | Short underline under each index numeral | under each numeral | see D2 | Matched per D2 (`w1440-overlay.jpg`: 1 px ink underline under `01`–`04`) |
| 12 | Vertical hairline segments right of the index rows, one per row with gaps | `x ≈ 385`, segments `2007–2064`, `2076–2133`, about `2145–2234`, `2238–2274` | intended | Matched (`w1440-overlay.jpg`: segmented 1 px vertical hairlines right of each row) |
| 13 | Mosaic: 2 × 2 photos, paper gutters (horizontal about 6, vertical about 6) | `[439, 1645, 1613, 2318]` | intended | Matched (`w1440-overlay.jpg`: 2×2 grid with paper gutters) |
| 14 | Top row split asymmetric: 58.6% / 41.4% | tile 1 `[439, 1645, 1123, 1992]`, tile 2 `[1131, 1645, 1613, 1992]` | intended | Matched (`report.md`: tile 1 Δx `0.6`, Δy `0`, Δw `-0.9`, Δh `-0.5`; tile 2 Δx `-0.4`, Δy `0`, Δw `-0.6`, Δh `-0.5`) |
| 15 | Bottom row split asymmetric: 54.5% / 45.5%, with a thin divider line in the gutter | tile 3 `[439, 1998, 1076, 2318]`, tile 4 `[1082, 1998, 1613, 2318]`, divider `x ≈ 1079` | intended | Matched (`report.md`: tile 3 Δx `0.6`, Δy `-0.5`, Δw `-0.9`, Δh `-0.4`; tile 4 Δx `-0.3`, Δy `-0.5`, Δw `-0.7`, Δh `-0.4`; divider visible in gutter on `w1440-overlay.jpg`) |
| 16 | Photos cover their tiles (cropped to fill) | tiles 1–4 | intended | Matched (`snippets/material-tile.liquid` uses `mode: 'frame', fit: 'cover'`; fills verified on `w1440-side.jpg`) |
| 17 | Captions: 2 lines, mono uppercase, ink on the photo: `0N / TITLE` over `(SUBTITLE)` | tile 1 top-left `[471, 1672, 649, 1706]`; tile 2 top-left `[1164, 1673, 1327, 1706]`; tile 3 bottom-left `[482, 2260, 693, 2292]`; tile 4 bottom-right `[1390, 2260, 1580, 2292]` | intended | Matched for caption 1 (`report.md`: Δx `0.6`, Δy `-0.1`, Δw `1.7`); captions 2–4 share the same 2-line mono format and shared size (see Unmatched for AI size/inset variance on captions 2, 3 and 4) |
| 18 | Caption inset from the tile corner about 30 × 27 | each caption | intended | Matched for captions 1, 2 and 4 (`w1440-overlay.jpg`: top inset `1.82cqi × 2.16cqi`, bottom inset `1.45cqi × 2.16–2.23cqi`, horizontal 28.7–29.6 CSS px, about 32–33 design px at scale 0.89946, against the design's about 30; vertical about 21–27 design px); caption 3 keeps the shared inset (see Unmatched) |
| 19 | Soft vignette and glow on the photos | photos | noise (AI rendering) | |
| 20 | Letterform defects in the captions and index (`LAVERED`, `PROCSSION`, `LAVERING`) | captions, index | noise (AI rendering; real copy comes from the blocks) | |

## Mobile direction (`home-mobile/03.png`, 851 wide)

- The header on one line: `03 / MATERIAL & DETAIL`, then a rule with end crosshairs.
- One framed panel holds the lede, the dash and the index list. The list's vertical hairline sits on the **left** of the rows on mobile, and the numerals keep their underline.
- The mosaic is 2 × 2 with equal columns. Captions 01 and 02 sit top-left, and 03 and 04 bottom-left (04 moves from bottom-right).
- The next section's header follows after a rule. That belongs to section 04, not this batch.

## Decisions for the user

- **D1 — Header.** As the backlog records, the FG1 header row is extracted into a shared snippet in this batch. Here the header is stacked in the narrow left column: the title wraps to two lines, and the lede sits below it instead of a right-hand note. Proposal: the snippet renders the number, the cobalt slash and the title, plus an optional note, with a layout parameter (`row` for 02, `stack` for 03). The 03 lede stays a section setting rendered under it. FG1 switches to the snippet with no visual change.
- **D2 — Numeral underlines.** `DESIGN.md` lists "tiny numeral underlines" as part of the index. Proposal: keep them as a short 1 px ink underline under each numeral (intended, not AI noise).
- **D3 — Item count.** The design shows exactly four items with asymmetric splits. Proposal: at most four `_material-item` blocks. With four, use the design's splits. With one to three, use a plain equal-width two-column grid. The section is hidden when empty, and design mode shows the editor placeholder.
- **D4 — Caption corner.** Proposal: keep the existing per-item `caption_position` setting (top start, bottom start, bottom end). On mobile every caption keeps its top or bottom row but aligns to start, per `03.png`.
- **D5 — Interaction.** The design shows no hover or link behaviour between the index rows and the tiles. Proposal: the index is static text, with no JS. An optional link per item can come later.
- **D6 — Blocks.** Each item is one private `_material-item` block (index numeral, index label, caption title, caption subtitle, image, caption position), per `DESIGN.md` Q1–Q5. It replaces the section-defined `material_item` type; the four existing items migrate with their IDs and copy in `templates/index.json`.
- **D7 — Side frame lines.** The design draws the left and right frame lines continuously through Hero and 02 but not through 03, which has only corner crosshairs. Proposal: continue the frame lines through 03 for one consistent page frame, and treat their absence as an AI omission. The alternative is to follow the image exactly. Your call.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 7 | The title is about 5 CSS px narrower than the design because it keeps the H3 preset shared with 02 (which matches the design exactly), while the AI drew 03's title about 4% larger. | user, 2026-12-01 |
| 17 (caption 2) | Caption 2 ends 13.8 CSS px right of the design because the design draws it with smaller letters than captions 1, 3 and 4; all four keep one shared caption size and inset. | user, 2026-12-01 |
| 17, 18 (caption 3) | Caption 3 starts 9.4 CSS px left of the design because the design insets it about 43 design px against about 30 for the others; all four keep one shared caption size and inset. | user, 2026-12-01 |
| 17 (caption 4) | The design draws caption 4 at 9.45 design px per character against 9.0 for captions 1–3, so it stays on the shared caption size (`caption 1` Δw within ±2 px; `caption 4` Δy within ±2 px). | user, 2026-12-01 |
