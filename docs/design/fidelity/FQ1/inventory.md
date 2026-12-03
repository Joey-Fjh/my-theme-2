# Detail inventory — FQ1 FAQ page

Design input: `docs/design/inputs/faq-desktop.png` (1440×2592 canvas). Compared frame: `main` from the header rule to the footer's top rule, `[108, 79, 1434, 2219]` (the canvas has a ruler column at `x 0–123`; the content frame is `x 123–1419`): banner, questions, service strip and the help panel. Mobile direction, not a pixel target: `docs/design/inputs/faq-mobile/faq-mobile.png`.

Positions are design pixels, measured by script (luminance below 110 for text, below 236–244 for the faint lines, cobalt where blue > 150 and red, green < 110). Boxes are `[x0, y0, x1, y1]`.

Live capture: `/pages/faq?view=faq`, a page with no body (created by the user on the dev store, 2026-12-04); `view` selects the dev theme's `templates/page.faq.json`, which the admin cannot assign until this theme is published. The banner image and the help panel image are settings and masked. The template ships six common store questions as editable starting content, not the design's brand copy (user, 2026-12-04), so question, answer and link text are masked; row frames, rules, icons and positions are compared.

Confirmed by the user on: 2026-12-04.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Banner frame: 1 px light lines left and right, bottom rule; top is the header rule; crosshairs at the corners and on the top and bottom rules | `x 123`, `x 1419`, `y 79–611` | intended | ✓ `banner` Δ `-0.1, 0, +0.2, +0.1`; 1 px side/bottom rules and corner/rule crosshairs verified on `w1440-overlay.jpg` |
| 2 | Breadcrumb `SUPPORT / FAQ`: mono uppercase, cobalt slash | `[155, 139, 347, 161]` | intended (settings, default from locale and the page title) | ✓ Ink scan per word (`w1440-live.jpg` vs `w1440-design.jpg`, lum < 110, capture px; size `1.83cqi`, tracking `0.04em`, gap `1.35cqi`, coordinator 2026-12-04): `SUPPORT` `[51, 65, 157, 83]` vs `[50, 66, 156, 84]`, slash `[181, 65, 189, 84]` vs `[179, 64, 189, 84]`, `FAQ` `[214, 65, 257, 85]` vs `[214, 66, 257, 88]`; capitals `18` vs `18`; the Q tail `3` px shorter (Unmatched) |
| 3 | Cobalt underline under the breadcrumb | `[155, 179, 224, 182]` | intended | ✓ `.listing-hero__breadcrumb-rule` at `2.469cqi, 7.716cqi`, `5.324cqi × 3px`, aligned on `w1440-overlay.jpg` |
| 4 | Title `FAQ`: very large heavy italic sans | ink `[153, 242, 348, 327]` | intended (setting; the template sets `FAQ`) | ✓ Ink scan: design `[48, 175, 257, 265]` vs live `[48, 176, 255, 266]`, Δ `[0.0, +0.9, -1.9, +0.9]` design px |
| 5 | Subtitle: light italic uppercase, three lines | `[151, 361, 648, 393]`, `[154, 406, 583, 438]`, `[153, 450, 324, 479]` | intended (setting) | ✓ Wraps identically on 3 lines; ink scan: line 1 Δ `[0.0, +0.9, +1.9, +3.7]` (comma descender in Unmatched), line 2 Δ `[0.0, +0.9, -1.9, +2.8]`, line 3 Δ `[0.0, 0.0, +2.8, 0.0]` design px |
| 6 | Short ink dash at the bottom of the copy column | `[155, 533, 190, 534]` | intended | ✓ `.listing-hero--breadcrumb .listing-hero__dash` at `2.469cqi, 35.031cqi`, aligned on `w1440-overlay.jpg` |
| 7 | Banner image fills the right of the frame, cobalt arcs and a faint circle drawn over it, two `+` crosshairs | image about `[600, 80, 1418, 610]` | intended: image is a setting (masked); arcs and crosshairs are the CL1 banner's | ✓ Cobalt-ink scan on unmasked `w1440-live.jpg` (design px): UL `[675.6, 105.1, 863.6, 269.8]` vs `[673, 103, 863, 271]` (Δ `[+2.6, +2.1, +0.6, -1.2]`), LR `[1061.8, 399.1, 1218.1, 580.6]` vs `[1062, 401, 1216, 580]` (Δ `[-0.2, -1.9, +2.1, +0.6]`); ring & arcs clear of lower-left annotation at `375` (`62.8px`), `440` (`122.5px`), and `768` (`40.8px`), verified on `w375-live.jpg` and `w768-live.jpg` |
| 8 | Annotation top right: `MODEL / FRAME / LENS` with values | `[1248, 115, 1386, 169]` | intended (settings, as CL1) | ✓ 2-column grid top-right annotation verified on `w1440-overlay.jpg`; hidden on mobile (`w375-live.jpg`) |
| 9 | Annotation lower left of the image: `[ AL-01 ]`, `CRYSTAL CLEAR`, `52 □ 20 – 145`, mono | `[628, 466, 762, 531]` | intended (new optional setting lines) | ✓ Ink scan: design `[559, 416, 702, 484]` vs live `[559, 416, 699, 482]`, Δ `[0.0, 0.0, -2.8, -1.9]` design px |
| 10 | Gap between banner and questions | `y 611–656` | intended | ✓ `padding-block-start: 3.472cqi`; `first question row` Δy `+1.7` design px |
| 11 | Question rows: full-width boxes with a 1 px border, 14 px apart | `x 128–1404`; rows `656–903`, `916–988`, `1001–1166`, `1180–1416`, `1428–1498`, `1510–1580` | intended (the inset against the banner frame, 5 px left and 15 px right, is AI noise; rows follow the container) | ✓ `first question row` Δ `-0.1, +1.7, +0.2, -67.6`; `second` Δ `-0.1, -64.9, +0.2, -0.2`; `last` Δ `-0.1, -60.1, +0.2, +2` (report of 2026-12-04, diff `0.0667`; y and height follow the template's shorter answers without links) |
| 12 | Question: bold uppercase sans | first `[167, 680, 821, 702]` | intended (block setting; text masked) | ✓ Ink scan (`w1440-live.jpg` vs `w1440-design.jpg`, lum < 110, first row, capture px): question cap height `24` (`650..673`) vs design `24` (`646..669`), open tracking (`+0.04em`); `48px` min trigger height and no overflow at `375` |
| 13 | Toggle icon right: `−` open, `+` closed | first `−` `[1337, 692, 1366, 695]` | intended | ✓ Ink scan (`w1440-live.jpg`, lum < 110, design px): first `−` `[1336.3, 691.3, 1364.2, 694.1]` (`27.9×2.8` design px = `30.0×3.0` capture px, right edge Δ `-1.8` px), row 2 `+` `27.9×27.9` design px (`30×30` capture px); `48px` min trigger height at `375` |
| 14 | Open row: a rule under the question, inset from the box | first `y 725`, about `x 140–1392` | intended | ✓ `.faq__rule` inset `0.93cqi`, verified on open rows 1, 3, 4 on `w1440-overlay.jpg` |
| 15 | Answer: regular sans, up to three lines | first `[167, 749, 1188, 834]` | intended (block setting; text masked) | ✓ Ink scan (first row, capture px): answer glyph height `24–25` (`736..760` = 25, `770..793` = 24) vs design `24–25` (`721..744`, `753..777`, `787..811`), line pitch `34` vs design `32–34`, open tracking (`+0.015em`); blank-answer blocks skipped |
| 16 | Optional link: cobalt mono uppercase with an arrow | first `[167, 861, 423, 877]` | intended (block settings, hidden without a url; text masked, position compared) | ✓ Shipped template clears row 1 & 3 links (F2 decision: `0` `.faq__link` on default template); Task E injected `VIEW SIZE GUIDE` in row 1 measured `254.1` total width vs `256` (`-1.9` design px), text ink height `16.7` vs `16` (`+0.7` design px), arrow ink `26 × 9` vs `27 × 16` capture px (Verifier correction review): the theme's one arrow icon is `28 × 12` and is not stretched (Unmatched); hidden without URL |
| 17 | Several rows open at once; rows 1, 3 and 4 open in the design | | intended (open by default per block; the template opens rows 1, 3 and 4; no shipped row carries a link, F2 decision) | ✓ Verified in browser: initial states `["true","false","true","true","false","false"]`; keyboard `Enter`/`Space` on closed rows 2, 5, 6 opens them (`aria-expanded="true"`, `is-collapsed` & `inert` removed, `aria-hidden="false"`, `height: 121px`) and closing reverses all states (`height: 0`) |
| 18 | Service strip: top and bottom rules, four items with the icon above a two-line title, centred, short dividers | rules `y 1616`, `1813`; dividers `x 426`, `751`, `1082`; titles `y 1720–1779` | intended (compact layout without a lead label); titles in sans where CL1's compact strip uses mono | ✓ Compact layout without lead label (`min-height: 15.2cqi`), 4 centred columns with dividers; SS1 unchanged (`0.0604`, `0.0 px` drift); mono vs. sans titles in Unmatched |
| 19 | Help panel: frosted light panel, a cobalt corner bracket top left and bottom right, `+` crosshairs | about `[125, 1845, 1404, 2183]` | intended (new section) | ✓ `help panel` Δ `-0.1, -59.7, +0.2, +0.1` (y follows the shorter FAQ rows above); frosted wash, cobalt TL/BR brackets, and 2 crosshairs on `w1440-overlay.jpg`; zero crosshair overlap on heading, copy, or CTA at `375`, `440`, and `768` (`w375-live.jpg` + DevTools text-range check) |
| 20 | Help heading `STILL NEED HELP?`: heavy italic sans | `[183, 1895, 713, 1939]` | intended (setting) | ✓ Ink scan (`w1440-live.jpg`, lum < 110, design px): `[185.2, 1835.8, 693.3, 1879.6]` in panel starting at `y 1785.3` → `rel_y 50.5` vs design `50` (`+0.5` px), `h 43.8` vs design `43–44` (`±0.2` px); width matched by tracking (`+0.018em` offset, coordinator 2026-12-04): capture ink `[83, 1888, 652, 1936]` vs design `[81, 1952, 650, 1999]`, width `569` vs `569`, height `48` vs `47` capture px; one line at `375` and `768` |
| 21 | Help copy, two lines | `[184, 1972, 584, 2029]` | intended (setting) | ✓ Verified on `w1440-side.jpg`; spans panel in text-only mode when image is blank (`helpTextOnly: true, helpMedia: false`) |
| 22 | Help CTA: outlined square button, uppercase label, arrow | `[183, 2065, 539, 2128]` | intended (settings; hidden without a link) | ✓ `help cta` Δ `+0.9, -90.2, 0, 0` (exact `width`/`height` `0, 0`; y follows shorter no-link FAQ rows + single-line text-only copy); `href="/pages/contact"`; hidden without URL |
| 23 | Portrait on the right of the panel, fading into it | about `[820, 1845, 1180, 2183]` | intended: image setting (masked) | ✓ Image setting masked; hidden on storefront when blank (`helpMedia: false`), placeholder rendered in `request.design_mode` |

## Not in the design (from the split)

- No questions: the section renders nothing on the storefront; the editor shows a placeholder line.
- A question without an answer is skipped.
- No banner image: frame, arcs and crosshairs over an empty panel (CL1 behaviour).
- No help image: the panel keeps its copy and CTA full width.

## Mobile direction (`faq-mobile/faq-mobile.png`)

- Follow: breadcrumb, title and subtitle stacked above the image with its arcs and lower-left annotation; question rows full width; the strip in one row of four; the help panel with the portrait at the right.
- Fixes: 44 px toggle targets; the top-right annotation hides as on CL1.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 2 | Breadcrumb: capitals, word widths and positions match within 2 capture px; Roboto Mono's Q tail ends `3` capture px higher than the AI raster's (glyph shape) | user, 2026-12-04 (browser pass) |
| 5 | Subtitle line 1 bottom ink (`+3.7` design px): Inter Light Italic comma descender extends slightly below the AI raster baseline (lines 1–3 top/left/right and lines 2–3 height all within `2.8` design px) | user, 2026-12-04 (accepted) |
| 16 | Optional link arrow `26 × 9` vs `27 × 16` capture px: the design draws a taller-headed arrow; the theme has one arrow icon (`28 × 12`, shared with the CL1 card link, the help CTA and pagination), kept at matched width rather than stretched; a second arrow icon would need its own decision | user, 2026-12-04 (browser pass) |
| 18 | Compact service strip titles use Roboto Mono uppercase (shared CL1 compact strip) where the FAQ design shows title-case sans | user, 2026-12-04 (kept consistent with the CL1 compact strip) |
