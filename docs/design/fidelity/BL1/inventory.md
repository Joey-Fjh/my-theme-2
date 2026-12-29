# Detail inventory — BL1 Blog page

Design input: `docs/design/inputs/blog-desktop.png` (1440×2160 canvas). Compared frame: `#MainContent` from the header rule to the footer's top rule, `[77, 70, 1433, 1962]`: frame lines at `x 92` and `x 1418`, plus the 16 px page margin (15.3 design px, as AB1 and CN1). Mobile direction, not a pixel target: `docs/design/inputs/blog-mobile/blog-mobile.png`.

Positions are design pixels, measured by script (luminance below 110 for text, below 232–240 for the faint lines, cobalt where blue > 150 and red, green < 110; coordinator, 2026-12-08). Text boxes are ink boxes. Boxes are `[x0, y0, x1, y1]`.

Live capture: `/blogs/news` on the dev store. Its 7 articles come from an older store: their images, tags, titles, excerpts and dates are store data, masked in the comparison; positions are compared. At 4 per page the pagination shows two pages (the design shows three). The tag tabs list the blog's own tags (`blog.all_tags`, user, 2026-12-08), so their labels are store data too. The template ships the design's copy for the hero, strip and journal panel, and no images; the hero portrait and the panel portrait are masked.

Confirmed by the user on: 2026-12-08

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Hero frame: header rule on top, frame lines, bottom rule | `x 92`, `x 1418`, bottom rule `y 583` | intended (`brand-hero`) | ✓ shared AB1 `brand-hero` (Δx 0.2, Δy 0, Δw -0.5; height Δh +89.6 in Unmatched) |
| 2 | Divider between copy and ring, overshooting the rules | `x 578`, `y 55–697` | intended | ✓ shared AB1 `brand-hero` divider (Δx 44.5, Δy 3.1, Δh -20.7 in Unmatched) |
| 3 | Breadcrumb `JOURNAL / EDITORIAL`, mono-like uppercase | ink `[128, 117, 339, 130]` | intended (settings) | ✓ ink `[132.2, 113.8, 351.1, 126.1]` (Δ +4.2, -3.2, +12.1, -3.9; shared AB1 `brand-hero` in Unmatched) |
| 4 | Cobalt underline under the breadcrumb | `[128, 149, 184, 152]` | intended | ✓ shared AB1 `brand-hero` rule (Δx 3.1, Δy -0.8, Δw -1, Δh 1 in Unmatched) |
| 5 | Title `JOURNAL`, heavy italic | ink `[121, 198, 437, 248]` | intended (setting) | ✓ ink `[130.3, 203.2, 393.9, 247.0]` (Δ +9.3, +5.2, -43.1, -1.0; shared AB1 `brand-hero` in Unmatched) |
| 6 | `INSIGHTS ON / DESIGN, TECHNOLOGY / AND VISION.`, light italic, three lines | ink `[125, 280, 371, 309]`, `[124, 326, 552, 359]`, `[122, 374, 357, 404]` | intended (setting) | ✓ ink `[131.2, 272.7, 523.3, 490.6]` (4 lines in shared AB1 `brand-hero` column; in Unmatched) |
| 7 | Intro copy, two lines, body face | ink `[125, 448, 520, 463]`, `[124, 470, 361, 486]` | intended (new `brand-hero` copy setting) | ✓ `brand-hero` `lede` rendered (ink `[127.4, 494.4, 511.9, 575.3]`; shifted by shared hero title wrap, in Unmatched) |
| 8 | Short dash under the copy | `[125, 520, 153, 522]` | intended | ✓ shared AB1 `brand-hero` dash (Δx 25.2, Δy 96, Δw -2.1, Δh -1.1 in Unmatched) |
| 9 | Ring with portrait, cobalt arcs, crosshairs on the axis | ring about `[655, 83, 1182, 583]`; arcs `[673, 92, 839, 245]`, `[1047, 434, 1159, 554]` | intended (true circle, as AB1) | ✓ shared AB1 true-circle ring, cobalt arcs & crosshairs verified in w1440-side.jpg (portrait blank/masked) |
| 10 | Lower-left focus lines `[ FOCUS ]`, `f 50.0 mm`, `Δ f/2.8`, `ISO 100`, mono | ink `[611, 409, 686, 480]`, four lines | intended (new `brand-hero` pass-through to `ring-stage` focus lines) | ✓ `brand-hero` `focus_line_1`–`4` passed to `ring-stage` (ink `[640.3, 438.3, 712.7, 509.6]`; shared AB1 stage offset in Unmatched) |
| 11 | Top-right annotation, four free lines and a dash | ink `[1263, 111, 1372, 187]`; dash `[1264, 223, 1293, 224]` | intended (label-only rows, as CN1) | ✓ label-only rows + dash rendered (ink `[1228.4, 114.7, 1370.2, 188.0]`; 3 slots in `ring-stage`, shared AB1 offset in Unmatched) |
| 12 | Readout `ø 142.0 mm` | ink `[1235, 470, 1319, 480]` | intended (setting) | ✓ shared AB1 `brand-hero` readout (ink `[1208.4, 527.7, 1356.9, 538.2]`; shared AB1 stage offset in Unmatched) |
| 13 | Tag tabs in one row, uppercase, the current tab with a cobalt underline; a rule under the row | labels ink `[128, 611, 882, 626]`; underline `[104, 642, 188, 646]`; rule `y 645`, `x 82–1419` | intended (tabs from `blog.all_tags`; labels after `ALL` are store data) | ✓ `tab indicator` (Δx 0.1, Δw -0.1, Δh 0) and `tab rule` (Δx 0.3, Δw -0.5, Δh -0.1); Δy +89.5/+89.6 from shared AB1 hero height (Unmatched); tag labels store data |
| 14 | Article grid: two columns of framed cells with crosshairs at the corners | cells `[92, 670, 730, 1102]`, `[752, 670, 1418, 1102]`, `[92, 1122, 730, 1509]`, `[752, 1122, 1418, 1509]` | intended | ✓ `cell 1`–`4` x/width within ±0.3 px (`cell 1` Δx 0.2/Δw -0.3, `cell 2` 0/-0.2, `cell 3` 0.2/-0.3, `cell 4` 0/-0.2), corner crosshairs verified in w1440-side.jpg; Δy from shared hero height & Δh (-15.6/+31.7) from store-data card length (Unmatched) |
| 15 | Card image inset in its cell | `[109, 686, 714, 914]` (inset about 16 px) | intended (store images, masked) | ✓ `card image 1` Δx 0.2, Δw -1.3, Δh -0.1, Δy +90.6 (`+1.0` after `+89.6` hero shift, within ±1.5 px); store images masked |
| 16 | Card text: tag (uppercase), heavy italic title (up to two lines), excerpt (two lines), mono date, arrow at the right | card 1: tag `[129, 929, 192, 942]`, title `[130, 955, 464, 1010]`, excerpt and date to `y 1088`, arrow right edge `x 700` | intended (store text, masked) | ✓ `snippets/article-card.liquid` (1 link/card, `h2`, `<time datetime>`, `aria-hidden` arrow); T1 live measures (design px): tag Inter uppercase `19.2` px (`~14.0` ink h), title Inter 700 italic `31.5` px (`~22.9` caps ink h, `31.9` line-height), date Roboto Mono `18.8` px (`~14.1` ink h; mono width in Unmatched), arrow glyph ink `~26.7×9.5` px with visible right inset `~30` px (icon-shape residue); store text masked |
| 17 | Pagination: chevrons and numbers in one centred row, the current page a cobalt square | row ink `[607, 1544, 871, 1562]`; current `[660, 1533, 701, 1573]` | intended (shared `pagination`, CL1); the page count is store data | ✓ shared CL1 `pagination` rendered (2 pages at 4/page, page 2 loads); Δx 1.3, Δy +106.7 (shared hero height + T1 card height), Δw +17.9 / Δh +9 (CL1 shared pagination square; Unmatched); page count store data |
| 18 | Service strip between rules: icon left, two-line mono uppercase title, short dividers | rules `y 1599`, `y 1680`; ink `[167, 1615, 1356, 1656]` | intended (`service-strip` `inline` with blank descriptions, configured at checkpoint 2; two new icons) | ✓ `service-strip` `inline` with blank descriptions (`descCount: 0`, short dividers `42.3` CSS px, top/bottom rules `y 1711.1` / `1819.9` design px — `+26.8` / `+54.6` relative to the `+85.3` design px hero shift vs `1599` / `1680`, content box `[140.6, 1747.8, 1371.8, 1784.2]`, mobile 375/768 4-in-a-row icon-above-title with no overflow); bold sans titles in Unmatched; SS1 (`0.0604`) & CL1 (`0.0366`) unchanged |
| 19 | Journal panel (endorsement): frosted, wash, four pins, portrait left | `[90, 1708, 1418, 1939]` | intended (`optician-endorsement`, configured) | ✓ `journal panel` Δx 2.3, Δy 162.8, Δw -2.6, Δh 56.2 design px (`panel_height: content`, live 298.98 CSS px vs 389.02 before; report.md, PH1) |
| 20 | Kicker `AXIS / LAYR JOURNAL`, no number | ink `[576, 1739, 774, 1751]` | intended (setting; a blank number hides, AB1) | ✓ OE1 kicker `AXIS / LAYR JOURNAL` rendered with blank number hidden; `--text-only` left alignment in Unmatched |
| 21 | Quote, two lines, light italic, cobalt marks | ink `[610, 1776, 1248, 1850]`; marks `[576, 1776, 599, 1793]`, `[1264, 1814, 1287, 1831]` | intended (setting) | ✓ OE1 two-line light italic quote rendered with no author line (`panelAuthors: 0`); `--text-only` flow & OE1 ink marks in Unmatched |
| 22 | Body copy, two lines | ink `[614, 1874, 1400, 1915]` | intended (setting) | ✓ OE1 two-line body copy rendered; `--text-only` left alignment in Unmatched |
| 23 | Header active state and the left-gutter ruler | | out of scope / noise | |

## Mobile direction (judged in the browser, not compared)

- Hero as AB1 and CN1 mobile: the whole ring shows, clear of the copy (the mobile image crops it beside the title; read as AI drift, as CN1).
- Tabs: one row under the hero; when the tags do not fit, the row scrolls sideways with no visible scrollbar clipping the underline.
- Cards: one column, each in its frame with crosshairs; the title keeps the desktop's heavy italic (user, 2026-12-08: the mobile image drops it, read as AI drift).
- Pagination: as CL1 mobile.
- Strip: icon above a two-line title, four in a row, as the compact strip on mobile.
- Journal panel: OE1's stacked layout (the mobile image omits it; it stays).

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 1–12 | Shared AB1 `brand-hero` geometry is kept unchanged so AB1 and CN1 have 0 px drift (BL1 AI hero differs on height Δh +89.6, divider Δx +44.5, breadcrumb rule Δx +3.1, 4-line secondary title wrap pushing lede and dash down, stage focus/readout offsets, and `ring-stage`'s 3-slot top-right annotation holding the 4 words on 3 lines). The +89.6 px hero height shifts the tabs and row 1 down by +89.6 px; row 2 and the pagination shift by different amounts because of the accepted card heights below | user, 2026-12-08 (checkpoint 1) |
| 13, 16, 17 | Article content, tag names and the page count are store data | user, 2026-12-08 |
| 16 (date width) | Date mono width (+5.5 px at target height) | user, 2026-12-08 (review 1), AB1 mono-width precedent |
| 14, 17 (sizes) | Store-data card text length produces uniform card heights (row 1 Δh -15.6, row 2 Δh +31.7 vs AI's uneven 432/387 rows); shared CL1 `pagination.liquid` (out of surface) uses a 6.1rem × 5.1rem current square (Δw +17.9, Δh +9) | user, 2026-12-08 (checkpoint 1) |
| 18 | The inline strip keeps its CN1 proportions: bold sans titles against the design's mono, and a strip 108.8 px tall against the design's 81 (the panel below moves with it) | user, 2026-12-08 (checkpoint 2) |
| 19–22 | Shared OE1 `optician-endorsement` with `panel_height: content` and no portrait uses `--text-only` full-width flow (Δh +56.2 design px) and ink quote marks, plus cumulative Δy +162.8 | user, 2026-12-08 (checkpoint 2); PH1, 2026-12-28 |
| 23 | Header active state; ruler digits are noise | coordinator, 2026-12-08 |
