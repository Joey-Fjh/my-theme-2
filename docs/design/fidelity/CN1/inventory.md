# Detail inventory — CN1 Contact page

Design input: `docs/design/inputs/page-contact-desktop.png` (1440×2160 canvas). Compared frame: `#MainContent` from the header rule to the footer's top rule, `[75, 74, 1434, 1931]`: frame lines at `x 90` and `x 1419`, plus the 16 px page margin (15.3 design px at this canvas's scale, as AB1). Mobile direction, not a pixel target: `docs/design/inputs/page-contact-mobile/page-contact-mobile.png`.

Positions are design pixels, measured by script (luminance below 110 for text, below 225–240 for the faint lines, cobalt where blue > 150 and red, green < 110; coordinator, 2026-12-08). Text boxes are ink boxes. Boxes are `[x0, y0, x1, y1]`.

Live capture: `/pages/contact?view=contact` on a dev-store page with handle `contact` (the user creates it if it does not exist). The template ships the design's copy except the store's contact details (user, 2026-12-08), and no images. The hero portrait, the support card images and the endorsement portrait are masked. The phone and email are store data: the hero spec lines for them are blank in the template, and the email and phone channels show the store's own `shop.email` and `shop.phone`. The hours line ships as design copy. Their text is masked in the comparison; positions are compared.

Confirmed by the user on: 2026-12-08

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Hero frame as AB1: header rule on top, frame lines, bottom rule overhanging the frame lines | `x 90`, `x 1419`, bottom rule `y 663` | intended (`brand-hero`) | ✓ `hero` Δx 0.3, Δy 0, Δw -0.5 (report.md; shared AB1 `brand-hero` height Δh +11.1 in Unmatched) |
| 2 | Divider overshooting both rules | `x 596`, `y 54–685` | intended | ✓ shared AB1 `brand-hero` divider (Δx 24.7, Δy 8.3, Δh -7.6 vs CN1 AI drawing; see Unmatched) |
| 3 | Breadcrumb `SUPPORT / CONTACT`, mono-like uppercase | ink `[119, 126, 301, 139]` | intended (settings) | ✓ ink `[130.3, 117.9, 326.8, 130.3]` (shared AB1 `brand-hero` placement; see Unmatched) |
| 4 | Cobalt underline, with a short light extension to its right | cobalt `[118, 163, 175, 165]`; light part to about `x 193` | intended (the extension is noise unless the user wants it) | ✓ shared AB1 `brand-hero` rule (Δx 11.6, Δy -11.1, Δw -2, Δh 2.1; light extension omitted as noise; see Unmatched) |
| 5 | Title `CONTACT US`, heavy italic | ink `[119, 217, 517, 265]` | intended (setting) | ✓ ink `[129.4, 207.5, 491.8, 251.4]` (shared AB1 `brand-hero` placement; see Unmatched) |
| 6 | `WE'RE HERE / TO HELP.`, light italic | ink `[122, 292, 440, 333]`, `[121, 352, 345, 394]` | intended (setting) | ✓ ink `[132.2, 277.1, 466.0, 345.8]`, `[133.2, 339.1, 365.9, 383.0]` (shared AB1 `brand-hero` placement; see Unmatched) |
| 7 | Short dash under the title | `[119, 439, 147, 440]` | intended | ✓ shared AB1 `brand-hero` places dash below spec block (Δx 29.5, Δy 51.9; see Unmatched) |
| 8 | Spec lines `[ CONTACT ]`, `T / …`, `E / …`, `H / …`, mono | ink `[127, 493, 493, 597]`, four lines about 29 px apart | intended; phone and email lines blank in the template (store data), so only lines 1 and 4 render | ✓ lines 1 and 4 render (`[ CONTACT ]`, `H / MON – FRI, 9:00 – 18:00 (EST)`); phone & email blank by decision (Unmatched) |
| 9 | Ring with portrait, AI ellipse | about `[600, 95, 1190, 649]`; crosshairs on the axis `y 358` | intended (true circle, as AB1) | ✓ shared AB1 true-circle ring & crosshairs verified in w1440-side.jpg (portrait blank/masked) |
| 10 | Cobalt arcs | `[631, 99, 765, 229]`, `[999, 543, 1118, 632]` | intended | ✓ shared AB1 cobalt arcs verified in w1440-side.jpg |
| 11 | Top-right annotation: two free lines `OPTICAL SUPPORT` / `FOR A BETTER FIT.`, then a dash | ink `[1198, 113, 1372, 151]`, dash `[1197, 187, 1224, 189]` | intended: a row renders when its label or its value is set | ✓ two solo label rows + dash render in `ring-stage` (`ink [1229.0, 118.8, 1371.1, 172.2]`, `x1 -0.9`; shared AB1 right-aligned placement in Unmatched) |
| 12 | Readout `ø 142.0 mm` | ink `[1198, 511, 1282, 521]` | intended (setting) | ✓ shared AB1 `brand-hero` readout rendered (`w1440-side.jpg`; shared AB1 offset in Unmatched) |
| 13 | Contact heading `SEND US / A MESSAGE`, heavy italic, with a cobalt corner bracket top right | heading ink `[109, 737, 357, 819]` (two lines; corrected 2026-12-08 by coordinator scan, the earlier `y 706` was the bracket top); bracket `[360, 706, 412, 765]` | intended | ✓ `contact bracket` (0.2, -0.5, 0, -0.1) (report.md); heading ink `[109.3, 737.8, 358.2, 818.8]` (Δ +0.3, +0.8, +1.2, -0.2), two lines verified in w1440-overlay.jpg |
| 14 | Contact copy, four lines, and a dash | ink `[111, 857, 367, 953]`; dash `[111, 991, 136, 993]` | intended (settings) | ✓ copy ink `[111.2, 857.9, 364.0, 953.3]` (Δ 0.0, +0.9, -2.8, +1.0 vs `[111.2, 857.0, 366.8, 952.3]`), four lines + dash verified in w1440-overlay.jpg |
| 15 | Form fields, 1 px light border, full column width | name `[442, 728, 945, 780]`, email `[442, ≈795, 945, 846]`, inquiry `[442, 861, 945, 913]`, message `[442, 928, 945, ≈1080]` | intended | ✓ `first field` (0.2, -0.6, -0.1, 0.8), `message field` (0.2, -1, -0.1, -0.1) (report.md) |
| 16 | Placeholders and the select chevron | first placeholder ink `[457, 747, 539, 761]`; chevron at the select's right | intended (locale keys) | ✓ all 4 locale placeholders + `icon-chevron-down` + `sr-only` labels verified in w1440-side.jpg and Playwright |
| 17 | Submit: full-width cobalt button, white mono-like uppercase label, arrow right | `[442, 1096, 945, 1147]` | intended | ✓ `submit` (0.2, 0.1, -0.1, 0) (report.md); cobalt fill, white uppercase label & arrow verified in w1440-side.jpg |
| 18 | Vertical divider between the form and the other channels | `x 988`, `y ≈ 730–1145` | intended | ✓ `contact divider` (0, -0.6, 0, -0.2) (report.md) |
| 19 | `OTHER WAYS / TO REACH US`, heavy italic | ink `[1033, 729, 1225, 786]` | intended (setting) | ✓ ink `[1034.4, 730.1, 1223.2, 785.4]` (Δ +1.9, +1.9, -1.9, -1.0 vs `[1032.5, 728.2, 1225.1, 786.4]`) |
| 20 | Three channel rows (email, phone, live chat): outline icon, bold title, mono value, arrow right, hairline under each | row inks `[1033, 828, 1405, 877]`, `[1034, 919, 1406, 967]`, `[1033, 1013, 1405, 1063]` | intended (blocks; email and phone values from the store; a row without a value or link hides) | ✓ Email row renders `shop.email` with `mailto:`, `icon-mail` & arrow; phone (`shop.phone` blank) and live chat (link blank) hide cleanly (Unmatched store data) |
| 21 | Frequent support heading, two lines heavy italic, a cobalt bracket, a dash | ink `[106, 1218, 358, 1290]`; bracket `[320, 1218, 359, 1258]`; dash `[106, 1330, 133, 1331]` | intended (new section) | ✓ `support bracket` (0.2, -0.1, -0.1, 0) (report.md); heading ink `[107.4, 1224.1, 290.5, 1291.9]` (Δ +0.9, +1.9, -1.0, +2.0 vs `[106.5, 1222.2, 291.5, 1289.9]`); dash verified in w1440-overlay.jpg |
| 22 | Three image cards with a 1 px border: image on top, bold uppercase title and arrow below | `[383, 1218, 715, 1426]`, `[728, 1218, 1060, 1426]`, `[1072, 1218, 1405, 1426]`; image band to about `y 1375` | intended (blocks; images are settings, masked) | ✓ `support card 1` (0.2, -0.1, 0.2, -0.1), `support card 2` (-0.1, -0.1, 0.2, -0.1), `support card 3` (0.6, -0.1, -0.9, -0.1) (report.md); arrows hidden when links blank (Unmatched) |
| 23 | Rules above and below the service strip | about `y 1458`, `y 1568` | intended | ✓ top and bottom rules verified in w1440-overlay.jpg |
| 24 | Service strip, inline: icon left, bold uppercase title, italic second line, short dividers | ink `[127, 1491, 1376, 1534]` | intended (new inline layout of `service-strip`) | ✓ inline layout (icon left, bold uppercase title, italic description, short dividers) verified in w1440-overlay.jpg; SS1 (`0.0604`) and CL1 (`0.0366`) unchanged |
| 25 | Support philosophy panel (endorsement): frosted, wash, four pins, portrait left | `[90, 1598, 1418, 1902]` | intended (`optician-endorsement`, configured) | ✓ `philosophy panel` Δx 0.3, Δy 1.3, Δw 0.5, Δh -19.8 design px (`panel_height: content`, live 298.98 CSS px vs 389.02 before; report.md, PH1) |
| 26 | Kicker `05 / OUR SUPPORT PHILOSOPHY` with a dash after it | ink `[576, 1625, 854, 1637]` | intended (settings) | ✓ OE1 kicker `05 / OUR SUPPORT PHILOSOPHY` rendered; `--text-only` left alignment & OE1 no-dash style in Unmatched (AB1 precedent) |
| 27 | Quote, two lines, light italic, cobalt marks | ink `[575, 1675, 1329, 1762]` | intended (setting) | ✓ OE1 two-line light italic quote rendered with no author line (`philosophyAuthors: 0`); `--text-only` flow & OE1 ink marks in Unmatched (AB1 precedent) |
| 28 | Body copy, two lines | ink `[614, 1797, 1206, 1845]` | intended (setting) | ✓ OE1 two-line body copy rendered (`y0 +1.3`); `--text-only` left alignment in Unmatched (AB1 precedent) |
| 29 | Header active state and the left-gutter ruler | | out of scope / noise | |

## Mobile direction (judged in the browser, not compared)

- Hero as AB1 mobile: the whole ring shows, clear of the copy.
- Contact: heading, copy, form, then the other channels stacked; the bracket and divider drop.
- Frequent support: rows of title and arrow without images (the mobile image); the leaning is to keep the images hidden below the tablet threshold.
- Service strip: icon above a centred title, no second line (as the homepage strip on mobile).
- Support philosophy: OE1's stacked layout (the mobile image omits it; it stays).

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 1–7, 9–12 | Shared AB1 `brand-hero` geometry is kept unchanged so AB1 has 0 px drift (CN1 AI hero differs on height Δh +11.1, divider Δx +24.7, breadcrumb rule Δx +11.6 / Δy -11.1, dash below specs instead of above, and stage annotation/readout offsets) | user, 2026-12-08 (checkpoint 1) |
| 8, 20 | Phone and email are store data, not design copy (the hours line is design copy and renders) | user, 2026-12-08 |
| 22 (arrows) | Support card arrows are hidden in the shipped template because card links are blank by plan decision | user, 2026-12-08 (plan decision) |
| 25–28 | Reuses OE1 `optician-endorsement` with `panel_height: content` and no portrait (`--text-only` full-width flow, Δh -19.8 design px, no kicker dash, OE1 ink quote marks; AB1 precedent) | user, 2026-12-08 (checkpoint 2); PH1, 2026-12-28 |
| 29 | Header active state; ruler digits are noise | coordinator, 2026-12-08 |
