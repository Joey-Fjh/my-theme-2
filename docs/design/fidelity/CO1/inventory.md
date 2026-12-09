# Detail inventory — CO1 Collection page

Design input: `docs/design/inputs/collection-desktop.png` (1440×2160 canvas). Compared frame: `#MainContent` from the header rule to the service strip's bottom rule, `[75, 66, 1435, 1863]`: hero frame lines at `x 90` and `x 1419`, plus the 16 px page margin (15.3 design px, as SR1). Compare width: 1440 CSS px. Mobile direction, not a pixel target: `docs/design/inputs/collection-mobile/collection-mobile.png`.

Positions are design pixels, measured by script (luminance below 120 for text, below 236–242 for the faint lines, cobalt where blue > 150 and red, green < 110; coordinator, 2026-12-09). Text boxes are ink boxes. Boxes are `[x0, y0, x1, y1]`.

Live capture: `/collections/all` on the dev store. Its products are apparel demo data, so the hero subtitle (collection description), count, images, titles, colours, prices and swatches are store data, masked in the comparison. The tab row needs a menu the merchant picks; without one it hides in the capture.

Scope (board topic "Collection page", option A, user 2026-12-09): the filter column, the `FILTER` heading, `APPLY FILTERS` and `CLEAR ALL`, and the mobile `FILTER` drawer come with CO2. In CO1 the grid takes the full content width, as SR1; the filter items stay listed below as out of this batch.

Confirmed by the user on: 2026-12-09 (after review 1)

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Hero frame: frame lines overshooting the header rule, bottom rule | `x 90`, `x 1419` (`y 55–556`); bottom rule `y 543–544` | intended (shared CL1 `listing-hero`) | Matched (`w1440-overlay.jpg`; `hero` Δx 0.3, Δy 0, Δw 0.5, Δh 0.5 px; shared CL1 `listing-hero`) |
| 2 | Divider between copy and image, overshooting the header rule, with a crosshair | `x 655`, `y 56–338` | intended (shared) | Matched (`w1440-overlay.jpg`; shared CL1 `listing-hero` divider and crosshair) |
| 3 | Two-line uppercase mono label `EXPERIMENTAL EYEWEAR / ARCHITECTURAL ACETATE` | ink `[131, 108, 369, 149]` | intended (settings) | Matched (`w1440-overlay.jpg`; `hero label` Δx 0.9, Δy 0, Δw 3.4, Δh 1 px) |
| 4 | Short dash under the label | `[131, 179, 160, 181]` | intended | Matched (`w1440-overlay.jpg`; `hero dash` Δx 0.9, Δy 0, Δw 0, Δh -0.6 px) |
| 5 | Title `/ ALL EYEWEAR`, heavy italic, cobalt slash | ink `[128, 233, 619, 285]`; slash `[128, 232, 164, 285]` | intended (collection title, upper case by the type) | Matched in position and height (`w1440-overlay.jpg`; `hero title` Δx 1, Δy 0, Δh -0.1 px); Δw -161.1 px from store collection title `PRODUCTS` (see Unmatched) |
| 6 | Subtitle, light italic, three lines | ink `[131, 315, 609, 411]` | intended (collection description as plain text, or a setting) | Unmatched in capture — `/collections/all` has no description and override is blank; styled when set |
| 7 | Outlined CTA `EXPLORE THE COLLECTION` with arrow | box `[132, 446, 512, 496]` | intended (setting; hides when unset) | Unmatched in capture — blank CTA by authorized template defaults; renders when set |
| 8 | Image panel with two cobalt arcs and crosshairs | cobalt ink `[679, 84, 1244, 528]` | intended (collection image or a setting; masked) | Unmatched in capture — no image by authorized template defaults; shared CL1 arc and crosshair positions (see Unmatched) |
| 9 | Top-right annotation: three label/value rows and a dash, mono | ink `[1252, 102, 1386, 180]` | intended (settings; a row with no value hides) | Matched in position and width (`w1440-overlay.jpg`; `hero annotation` Δx 0, Δy 0.1, Δw -0.2 px); Δh -22.2 px because spec measures `<dl>` without the sibling dash, which aligns visually in overlay (see Unmatched) |
| 10 | Lower-left media annotation `[ FOCUS ]` and three lines, mono | ink about `[644, 397, 725, 471]` | intended (settings) | Matched (`w1440-overlay.jpg`; all 4 lines `[ FOCUS ]`, `f 50.0 mm`, `Δ f/2.8`, `ISO 100` in lower-left media panel; clears cobalt arc in `w375-live.jpg`) |
| 11 | Tab row: four outlined boxes, the current one filled cobalt, mono uppercase | row `[92, 577, 1420, 627]`; dividers `x 407`, `747`, `1072`; `ALL` fill `[92, 579, 407, 627]`; text ink e.g. `[523, 595, 637, 609]` | intended (a menu setting; current by URL; the row hides without a menu). Unequal widths are noise: equal columns | Unmatched in capture — no menu selected on default template (row absent from DOM by decision); equal-width desktop boxes, URL-matched `aria-current="page"`, and mobile `blog-tabs` scroll verified in code |
| 12 | Full-width rule under the tab row | `y 657`, `x 92–1419` | intended | Matched in width and height (`w1440-overlay.jpg`; `bar rule` Δx -1.8, Δw 2.6, Δh 0 px); Δy -86.4 px from absent tab row (see Unmatched) |
| 13 | Count `24 PRODUCTS`, mono uppercase | ink `[374, 683, 489, 696]` | intended (`collection.products_count`) | Matched in style and placement (`w1440-overlay.jpg`; live store data `27 PRODUCTS`, masked; shifted up with absent tab row) |
| 14 | Sort control: outlined box, `SORT: FEATURED` and a chevron, mono uppercase | box `[1208, 671, 1408, 710]`; text `[1223, 684, 1391, 696]` | intended (`collection.sort_options`, as SR1) | Matched in height and minimum width (`w1440-overlay.jpg`; `sort` Δh 0.1 px; with `sort_by=manual` `SORT: FEATURED` width is 209.6 px, Δw 0 px); default alphabetical sort grows to fit without truncation (Δw +115.3, Δx -114.6, Δy -85.4 px; see Unmatched) |
| 15 | Framed grid, three columns, crosshairs at the corners, rules overshooting | columns `x 712`, `1067`, `1421`; rows `y 723`, `1041`, `1356`, `1664`; rules `x 358–1430` | intended (full width in CO1, see scope) | Matched in 3-col framed grid, corner crosshairs and overshooting rules (`w1440-overlay.jpg`; 2-col in `w768-live.jpg`, 1-col rows in `w375-live.jpg`); full-width without CO2 filter column (Δx -280.5, Δw +279.2 px), absent tab row (Δy -85.3 px), and shared SR1 `40.128cqi` row height (Δh +691.9 px) (see Unmatched) |
| 16 | Card: `01 / FRAME` eyebrow, mono | ink `[387, 743, 474, 756]` | intended (index and a label; SR1 shows the product name) | Matched in format and placement (`w1440-overlay.jpg`); shows product name (`01 / NAME`) per plan rather than static `FRAME` (see Unmatched) |
| 17 | Card: heart at the top right | ink `[664, 743, 685, 762]` | not in scope (favourites not approved, D5) | Unmatched — not in scope (favourites not approved, D5) |
| 18 | Card: image, title, colour subtitle, rating, price, swatches, `VIEW DETAILS` | image `[398, 801, 681, 877]`; title `[397, 901, 531, 915]`; subtitle `[397, 923, 496, 935]`; rating `[398, 955, 556, 969]`; price `[640, 954, 684, 970]`; swatches `[397, 993, 506, 1015]`; link `[581, 1001, 690, 1010]` | intended (FF1 card; store data masked) | Matched via shared FF1 `product-card` in `listing-grid` (`w1440-overlay.jpg`; store data masked; 1-col row cards in `w375-live.jpg`) |
| 19 | Pagination, the current page a cobalt square | row `[730, 1691, 1015, 1732]`; current `[789, 1691, 840, 1732]` | intended (shared CL1 `pagination`) | Matched via shared CL1 `pagination` (`w1440-overlay.jpg`; 44×44+ target; Δx -168.1, Δy +609.8 from full-width/taller grid; Δw +7.6, Δh +8 px shared CL1 pagination square — see Unmatched) |
| 20 | Service strip between rules: icon, title, second line, short dividers | rules `y 1757`, `y 1863`; ink `[137, 1789, 1383, 1829]` | intended (`service-strip` `inline` with descriptions, as SR1) | Matched via inline `service-strip` (`w1440-overlay.jpg`; Δh +4.2 px; Δy +627.2 px from taller grid; Δx -17.8, Δw +34.6 px full-bleed strip wrapper) |
| 21 | Filter column: `FILTER` heading with icon, divider `x 336` from `y 648`, groups with checkboxes, counts, chevrons and swatches, `APPLY FILTERS` and `CLEAR ALL` | heading `[96, 681, 193, 699]`; column ink `[93, 750, 326, 1688]`; apply `[93, 1613, 326, 1650]`; clear `[100, 1650, 326, 1688]` | CO2 (filters) | Unmatched — CO2 (option A) |
| 22 | Header active state (`COLLECTIONS` underline) and the left-gutter ruler | | out of scope / noise | Unmatched — out of scope / noise |

## Mobile direction (judged in the browser, not compared)

- Hero as the CL1 listing hero on mobile: label, dash, title and subtitle stacked, the image beside or below as the shared hero does.
- Tabs in four boxes in one row; when they do not fit, the row scrolls sideways (as BL1 and SR1).
- Count left, sort right; the `FILTER` button comes with CO2.
- Cards: two columns of row cards in the image read as AI drift at 375; use SR1's mobile card (one column of row cards) so search and collection match.
- Pagination as CL1, strip as SR1's inline strip on mobile.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 5, 6, 7 | Store data (`PRODUCTS` title, blank collection description) and authorized template defaults (blank CTA) | user, 2026-12-09 |
| 8 | Authorized template defaults have no hero image; shared CL1 `listing-hero` arc and crosshair positions (as SR1) | user, 2026-12-09 |
| 9 | Shared `listing-hero` markup keeps the dash as a sibling of `<dl>`, so `hero annotation` measures `-22.2 px` shorter than the design box including the dash (`Δx 0`, `Δy 0.1`, `Δw -0.2 px`) | implementer, 2026-12-09 (pending review) |
| 11, 12 | No menu selected on default `templates/collection.json`, so the tab row hides (accepted residue) and shifts `bar rule`, `sort` and `grid` up by ~85 px | user, 2026-12-09 |
| 14 | Default `/collections/all` sort is `Alphabetically, A-Z`, so the sort box grows (`Δw +115.3 px`) to avoid truncation; with `Featured` it holds the design width (`209.6 px`, `Δw 0 px`) | user / coordinator, 2026-12-09 |
| 15, 20 | Full-width 3-column grid without CO2 filter column (`Δx -280.5`, `Δw +279.2 px`) and shared SR1 `40.128cqi` card row height (`Δh +691.9 px`), shifting pagination and service strip down ~610–627 px | user, 2026-12-09 |
| 16 | Eyebrow uses product name (`0N / NAME`) rather than static `FRAME` (not store data) | plan, 2026-12-09 |
| 17 | Favourites are not approved (D5) | user, 2026-12-08 |
| 19 | Shared CL1 pagination square (`Δw +7.6`, `Δh +8 px`, as BL1/SR1) | user, 2026-12-08 |
| 21 | Filters come with CO2 (option A); the grid takes the full width meanwhile | user, 2026-12-09 |
| 22 | Header active state; ruler digits are noise | coordinator, 2026-12-09 |
