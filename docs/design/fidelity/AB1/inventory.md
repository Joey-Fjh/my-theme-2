# Detail inventory — AB1 About page

Design input: `docs/design/inputs/page-about-desktop.png` (1440×2160 canvas). Compared frame: `#MainContent` from the header rule to the footer's top rule, `[78, 70, 1433, 1937]` (`#MainContent` includes the 16 px page margin, 15.2 design px; corrected at checkpoint 1). Frame lines at `x 93–94` and `x 1417–1419`, as on the password canvas). Mobile direction, not a pixel target: `docs/design/inputs/page-about-mobile/page-about-mobile.png`.

Positions are design pixels, measured by script (luminance below 110 for text, below 240 for the faint lines, cobalt where blue > 150 and red, green < 110; coordinator, 2026-12-08). Text boxes are ink boxes, not element boxes. Boxes are `[x0, y0, x1, y1]`.

Live capture: `/pages/about?view=about`, a page with no body on the dev store (the user creates it); `view` selects the dev theme's `templates/page.about.json`. The template ships the design's copy (user, 2026-12-08) and no images, so the hero portrait and the manifesto portrait are masked; everything else is compared.

Confirmed by the user on: 2026-12-08

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Hero frame: header rule on top, 1 px light frame lines left and right, bottom rule overhanging both frame lines | `x 93`, `x 1418`, bottom rule `y 668`, `x 82–1431` | intended | ✓ `hero` Δx 0.2, Δy 0, Δw -0.5, Δh -0.2 (report.md); 1 px frame lines & overhanging bottom rule verified in w1440-side.jpg |
| 2 | Vertical divider between copy and stage | `x 621`, `y 58–681` (overshoots both rules) | intended | ✓ `divider` Δx -0.1, Δy -0.1, Δw -0.1, Δh -1.2 (report.md) |
| 3 | Breadcrumb `ABOUT / BRAND STORY`, mono uppercase | ink `[132, 114, 354, 129]` | intended (settings; current label from the page title) | ✓ ink `[133.2, 113.7, 351.9, 126.1]` (Δ +1.2, -0.3, -2.1, -2.9) |
| 4 | Cobalt underline under the first breadcrumb word | `[132, 148, 187, 152]` | intended | ✓ `breadcrumb rule` Δx -0.1, Δy 0.2, Δw 0, Δh 0 (report.md) |
| 5 | Title lines 1–2 `ARCHITECTURAL / EYEWEAR`: heavy italic sans | ink `[127, 203, 600, 250]`, `[132, 273, 426, 317]` | intended (setting) | ✓ line 1 ink `[128.4, 203.1, 602.9, 246.9]` (Δ +1.4, +0.1, +2.9, -3.1); line 2 ink `[130.3, 272.5, 409.9, 315.3]` (Δ -1.7, -0.5, -16.1, -1.7; line 2 width in Unmatched) |
| 6 | Title lines 3–4 `FOR A MODERN / WORLD.`: light italic sans, same size | ink `[133, 343, 554, 384]`, `[139, 404, 349, 446]` | intended (second setting, same `h1`) | ✓ line 3 ink `[132.2, 342.9, 556.3, 386.6]` (Δ -0.8, -0.1, +2.3, +2.6); line 4 ink `[135.1, 404.7, 340.4, 448.4]` (Δ -3.9, +0.7, -8.6, +2.4; line 4 AI indent/width in Unmatched) |
| 7 | Left spec block: `[ BRAND STORY ]`, `F 50.0 mm`, `Δ f/2.8`, `ISO 100`, `1/250 s`, mono | ink `[150, 488, 310, 602]`, five lines about 24 px apart | intended (up to five text settings; blank lines hide) | ✓ ink `[151.2, 488.4, 305.3, 601.5]` (Δ +1.2, +0.4, -4.7, -0.5; Roboto Mono width in Unmatched) |
| 8 | Short ink dash under the spec block | `[150, 630, 176, 631]` | intended | ✓ `dash` Δx -0.1, Δy -1.2, Δw 0, Δh -0.1 (report.md) |
| 9 | Ring: faint circle, portrait clipped inside it | outer `[668, 75, 1262, 661]`, centre `(965, 368)` | intended (portrait is a setting, masked; blank shows line work) | ✓ `ring` Δx -0.1, Δy 0, Δw -4.1, Δh 4.3 (report.md; true 1:1 circle vs 594×586 AI ellipse in Unmatched); line work verified in w1440-side.jpg |
| 10 | Cobalt arcs on the ring, top left and bottom right | `[722, 87, 880, 206]`, `[1080, 528, 1210, 639]` | intended | ✓ `conic-gradient` 123°–157° and 304°–343° verified in w1440-side.jpg |
| 11 | Crosshairs on the ring's horizontal axis, left and right; a tick on the bottom rule under the centre | left `x 650–689`, right `x 1252–1280`, `y 368` | intended | ✓ axis crosshairs and `.brand-hero__ring-tick` verified in w1440-side.jpg |
| 12 | Top-right annotation `MODEL AL-03 / FRAME CLEAR / LENS GREY` with a short dash under it | ink `[1265, 114, 1370, 164]`, dash `[1265, 188, 1290, 190]` | intended (settings, as PW1) | ✓ text ink `[1265.6, 114.7, 1369.3, 162.2]` (Δ +0.6, +0.7, -0.7, -1.8); dash ink `[1264.7, 187.9, 1288.5, 187.9]` (Δ -0.3, -0.1, -1.5, -2.1) |
| 13 | Readout `ø 142.0 mm`, mono | ink about `[1267, 527, 1357, 540]` | intended (setting) | ✓ ink `[1267.5, 527.4, 1356.9, 537.8]` (Δ +0.5, +0.4, -0.1, -2.2) |
| 14 | Intro paragraph, two lines, regular sans, full width | ink `[135, 700, 1359, 750]` | intended (rich text setting) | ✓ ink `[137.0, 701.4, 1360.7, 749.9]` (Δ +2.0, +1.4, +1.7, -0.1) |
| 15 | Rule under the intro, with a crosshair tick near the centre | `y 780` | intended | ✓ `.brand-hero__intro-rule` and centre crosshair verified in w1440-side.jpg (bottom of hero frame `750` CSS px) |
| 16 | Four link cards, 2 × 2, 1 px border, about 17 px gaps | `[116, 807, 751, 931]`, `[767, 807, 1401, 931]`, `[116, 948, 751, 1071]`, `[767, 948, 1401, 1071]` | intended (blocks) | ✓ `card 1` (0, -0.1, 0, -0.6), `card 2` (-1.8, -0.1, 1, -0.6), `card 3` (0, -1.6, 0, 0.4), `card 4` (-1.8, -1.6, 1, 0.4) (report.md) |
| 17 | Card icon left, outline, about 60 px | first icon ink `[153, 843, 219, 867]` (re-measured, coordinator 2026-12-08 after review 1; top aligned near the title cap line, not centred) | intended (icon setting; glasses, frame brackets, cube, leaf) | ✓ card 1 icon ink `[155.0, 843.1, 218.7, 868.7]` (Δ +2.0, +0.1, -0.3, +1.7); all 4 top-aligned icons verified in w1440-overlay.jpg |
| 18 | Card title, bold uppercase sans | first ink `[266, 831, 406, 850]` (re-measured by script, coordinator 2026-12-08; the earlier box was an estimate) | intended (block setting) | ✓ ink `[265.3, 833.6, 402.2, 850.7]` (Δ -0.7, +2.6, -3.8, +0.7) |
| 19 | Card copy, two lines, regular sans | first ink line 1 `[267, 865, 631, 881]`, line 2 `[267, 889, 492, 906]` (re-measured, coordinator 2026-12-08) | intended (block setting) | ✓ ink `[265.3, 866.8, 598.1, 903.9]`: x0, y0, y1 within ±2.8; line 1 32.9 px narrower (Inter glyph widths against the AI drawing, same words per line; Unmatched) |
| 20 | Cobalt arrow at the right of each card, vertically centred | first ink `[688, 859, 713, 876]` | intended (whole card is the link; hidden without a URL) | ✓ cobalt arrow renders when `url` is set; hidden in shipped template because URLs are blank (see Unmatched) |
| 21 | Frame rules and crosshairs between the cards band and the manifesto | `y ≈ 1095`, crosshairs at the frame lines | intended | ✓ `.link-cards__rule` and corner crosshairs verified in w1440-side.jpg |
| 22 | Manifesto panel: frosted, soft cobalt wash bottom right, rounded corners, four corner pins | `[100, 1120, 1418, 1484]` | intended (OE1 panel) | ✓ `manifesto panel` Δy 0.6 (report.md; OE1 panel width/height Δx -7.1, Δw 6.9, Δh 6.2 in Unmatched) |
| 23 | Black-and-white portrait on the left half of the panel | about `[100, 1120, 690, 1484]` | intended (setting, masked) | ✓ blank in shipped template (no broken image on storefront; placeholder in design_mode); masked in spec |
| 24 | Kicker `THE AXIS / LAYR MANIFESTO`, mono, with a cobalt dash under it | ink `[702, 1146, 1030, 1161]`, dash `[702, 1185, 756, 1188]` | intended (setting) | ✓ OE1 kicker rendered with blank `section_number` hidden (`y` `[1156.9, 1167.3]`); full-width text-only offset and OE1 no-dash style in Unmatched |
| 25 | Quote, light italic uppercase, four lines, cobalt hanging marks | ink `[699, 1224, 1274, 1433]`; open mark `[698, 1223, 732, 1246]`, close mark `[1088, 1395, 1123, 1418]` | intended (setting); no author line | ✓ OE1 quote rendered with no author line (`authorLines: 0`); full-width text-only flow and OE1 ink quote marks in Unmatched |
| 26 | Process label `OUR PROCESS`, mono | ink `[126, 1535, 261, 1549]` | intended (setting) | ✓ ink `[125.5, 1535.3, 244.4, 1546.7]` (Δ -0.5, +0.3, -16.6, -2.3; Roboto Mono width in Unmatched) |
| 27 | Process title `FROM IDEA TO ICON`, heavy italic | ink `[124, 1563, 586, 1598]` | intended (setting) | ✓ ink `[124.6, 1561.9, 582.9, 1596.2]` (Δ +0.6, -1.1, -3.1, -1.8) |
| 28 | Timeline: one rule through four dots, first dot filled cobalt, others outlined | rule `y 1646–1647`, `x 159–1226` (ends at the last dot); dots about 27 px across at `x 159`, `535`, `867`, `1199` (centres `172.5`, `548.5`, `880.5`, `1212.5`; re-measured, coordinator 2026-12-08 after review 1) | intended | ✓ `first dot` (1.3, 0.3, -0.5, 0.6) (report.md); dots at `x0` 160.3, 535.6, 867.0, 1198.4 (Δ +1.3, +0.6, 0.0, -0.6), rule `x 159–1226` ending at dot 4, verified in w1440-overlay.jpg |
| 29 | Step title (bold uppercase) and copy (three lines) per step; short vertical dividers between steps | titles at `x 147`, `472`, `820`, `1153`, `y 1686–1702`; copy three lines, `y 1717–1781`, measures `[148, 298]`, `[472, 644]`, `[819, 962]`, `[1152, 1304]` (re-measured, coordinator 2026-12-08 after review 1); dividers `x 390`, `x 723`, `x ≈ 1056`, `y 1690–1770` | intended (blocks) | ✓ title ink `x0` 149.3, 473.6, 821.6, 1153.4 (Δ +2.3, +1.6, +1.6, +0.4), `y0` 1686.5–1687.4; all 4 copies 3 lines (`y` 1715–1773); dividers at `x` 390.7, 723.1, 1055.5 |
| 30 | Two outlined CTAs, uppercase label left, arrow right | `[116, 1828, 737, 1884]`, `[774, 1828, 1395, 1884]` | intended (button blocks; hidden without a URL) | ✓ `cta 1` (0, 0.2, 0.6, 0), `cta 2` (-0.7, 0.2, 0.6, 0) (report.md); outlined with right arrows verified in w1440-side.jpg |
| 31 | Header `ABOUT` active underline | `[896, 47, 951, 50]` (display) | out of scope (header change) | |
| 32 | Ruler numbers in the left gutter, garbled digits | | noise | |

## Mobile direction (judged in the browser, not compared)

- Hero: breadcrumb, title and spec block left, ring right, as `page-about-mobile.png`; the stage stays clear of the copy (PW1's mobile behaviour).
- Cards: one column below the tablet threshold (user, 2026-12-08); the image's 2 × 2 is too narrow at 375.
- Process: steps in a 2 × 2 grid below the tablet threshold (user, 2026-12-08); CTAs stacked full width.
- Manifesto: OE1's stacked layout.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 5 (line 2 width) | Inter heavy italic `EYEWEAR` measures 16.1 design px narrower than the AI drawing when `ARCHITECTURAL` matches width (`+2.9 px`); vertical alignment is within ±1.7 px | implementer, 2026-12-08 (checkpoint 1) |
| 6 (line 4 indent/width) | Inter light italic `WORLD.` aligns with the heading left edge (`x0 135.1` vs AI-indented `139`, Δ -3.9 px; width Δ -8.6 px); vertical alignment is within ±2.4 px | implementer, 2026-12-08 (checkpoint 1) |
| 7 (width) | Roboto Mono `[ BRAND STORY ]` measures 4.7 design px narrower than the AI mono face (`x1 305.3` vs `310`); `x0`, `y0`, `y1` are within ±1.2 px | implementer, 2026-12-08 (checkpoint 1) |
| 9 (aspect) | Ring is a true 1:1 circle (`Δw -4.1, Δh +4.3`) against the AI drawing's `594×586` ellipse (8 px wider than tall, as in PW1) | user, 2026-12-08 (checkpoint 1) |
| 19 (width) | Inter regular copy line 1 ends 32.9 px short of the design (`598.1` vs `631`), same words per line; `x0`, `y0`, `y1` within ±2.8 px | coordinator, 2026-12-08 (checkpoint 2, re-measured target) |
| 22 (box) | Manifesto panel Δx -7.1, Δw +6.9, Δh +6.2: the shared endorsement panel at container width, as on the homepage | user, 2026-12-08 (review 1, finding 5) |
| 26 (width) | `OUR PROCESS` Roboto Mono ink 16.6 px narrower than the AI mono, as item 7 | user, 2026-12-08 (review 1, finding 5) |
| 5, 27 (edge) | Title line 1 and the process title each have one ink edge at -3.1 px, 0.1 px past the bar | user, 2026-12-08 (review 1, finding 5) |
| 20 | Card arrows are hidden in the shipped template because card URLs are blank by plan decision | user, 2026-12-08 (plan decision) |
| 24–25 | Reuses OE1 `optician-endorsement` with no portrait (`--text-only` full-width flow, no cobalt kicker dash, OE1 ink quote marks) | implementer, 2026-12-08 (checkpoint 2) |
| 31 | Header active state is a header batch | coordinator, 2026-12-08 |
