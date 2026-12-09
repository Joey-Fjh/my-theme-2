# Detail inventory — SR1 Search page

Design input: `docs/design/inputs/search-desktop.png` (1440×2592 canvas). Compared frame: `#MainContent` from the header rule to the service strip's bottom rule, `[77, 86, 1433, 2243]`: hero frame lines at `x 92` and `x 1419`, plus the 16 px page margin (15.3 design px, as BL1). Compare width: 1440 CSS px. Mobile direction, not a pixel target: `docs/design/inputs/search-mobile/search-mobile.png`.

Positions are design pixels, measured by script (luminance below 120 for text, below 235–245 for the faint lines, cobalt where blue > 150 and red, green < 110; coordinator, 2026-12-08). Text boxes are ink boxes. Boxes are `[x0, y0, x1, y1]`.

Live capture: `/search?q=shirt&type=product` on the dev store. Its products are apparel demo data with no product type, so the results (images, titles, colours, prices, swatches) are store data, masked in the comparison, and the type tabs hide there (no product-type filter). The hero copy comes from section settings and `search`; the hero image is masked.

Scope (board topic "Search page", option A, user 2026-12-08): the filter button, the filter sidebar and the mobile "Filter & sort" drawer come with the collection batch. In SR1 the grid takes the full content width; the sidebar's items stay listed below as out of this batch.

Confirmed by the user on: 2026-12-08

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Hero frame: header rule on top, frame lines, bottom rule | `x 92`, `x 1419`; rules `y 86`, `y 597` | intended (shared CL1 `listing-hero`) | 1440 overlay; `hero` Δx `0.2`, Δy `0`, Δw `-1.5`, Δh `0.4` |
| 2 | Divider between copy and image, overshooting both rules down to the search field | `x 686`, `y 75–640` | intended (shared) | 1440 overlay; divider aligns at `44.763cqi` and overshoots to search field |
| 3 | Two-line uppercase mono label `EXPERIMENTAL EYEWEAR / ARCHITECTURAL ACETATE` | ink `[134, 139, 362, 152]`, `[133, 165, 371, 178]` | intended (settings) | 1440 overlay; `hero label` Δx `1.2`, Δy `-0.1`, Δw `-2`, Δh `0.5` |
| 4 | Short dash under the label | `[133, 209, 165, 210]` | intended | 1440 overlay; `hero dash` Δx `1.2`, Δy `-0.2`, Δw `0`, Δh `0.4` |
| 5 | Title `/ SEARCH RESULTS`, heavy italic, cobalt slash | ink `[129, 265, 673, 319]`; slash `[129, 265, 167, 319]` | intended (locale default, overridable) | 1440 overlay; `hero title` Δx `1.2`, Δy `-0.2`, Δw `1.3`, Δh `-0.8` |
| 6 | Subtitle `RESULTS FOR "VECTOR"`, light italic with the terms in heavy italic | ink `[131, 347, 664, 385]` | intended (terms from `search.terms`) | 1440 overlay; renders `RESULTS FOR "SHIRT"` with heavy italic terms (store data, masked) |
| 7 | Count line `12 products found for "vector".`, body face | ink `[134, 430, 450, 450]` | intended (`search.results_count`, pluralized locale) | 1440 overlay; renders `18 products found for "shirt".` on baseline (store data, masked) |
| 8 | Outlined CTA `EXPLORE VECTOR SERIES` with arrow | box `[135, 493, 504, 544]`; text `[167, 511, 406, 524]` | intended (setting; hides when unset) | Hidden on default template (CTA settings blank per authorized template default) |
| 9 | Image panel with cobalt arc and two crosshairs | panel `x 687–1419`, `y 87–597`; arc `[714, 115, 1000, 400]`; crosshairs `[719, 190, 746, 220]`, `[1329, 436, 1361, 468]` | intended (image a setting, masked) | 1440 overlay; panel aligns and image is blank/masked; arc ends and both media crosshairs sit at shared CL1 `listing-hero` positions (Unmatched per Bar) |
| 10 | Top-right annotation: three label/value rows and a dash, mono | ink `[1266, 124, 1381, 180]`; dash `[1266, 205, 1292, 206]` | intended (settings; a row with no value hides) | 1440 overlay; `hero annotation` Δx `0.7`, Δy `0`, Δw `0`, Δh `0.7` |
| 11 | Search field: full-width outlined box, search icon, the terms, a clear button | box `[100, 639, 1403, 697]`; icon `[126, 655, 151, 680]`; text `[181, 659, 256, 675]`; clear `[1359, 659, 1376, 676]` | intended (clear shows only with terms) | 1440 overlay; `search field` Δx `0.2`, Δy `0.4`, Δw `-1.5`, Δh `-0.1`; search icon ink `26.3×26.2` px at `x 51.6`, clear ink `17.8×17.8` px at `x 1347.2` |
| 12 | Type tabs with counts: the current tab filled cobalt, the others outlined, mono uppercase | `ALL` `[343, 740, 543, 790]`; `[564, 740, 824, 789]`; `[840, 740, 1134, 789]` | intended (store's product-type filter; the row hides without it) | Unmatched (dev store has no `filter.p.product_type`; row absent from DOM; markup verified against `search.filters`) |
| 13 | Sort control: outlined box, `SORT: FEATURED` and a chevron, mono uppercase | box `[1173, 741, 1405, 789]`; text `[1191, 758, 1389, 771]` | intended (`search.sort_options`) | 1440 overlay; `sort` Δx `-1`, Δy `0.2`, Δw `-0.3`, Δh `0`; `16.5` px mono + chevron aligned |
| 14 | Full-width rule under the tab bar | `y 829–830`, `x 92–1419` | intended | 1440 overlay; `bar rule` Δx `0.2`, Δy `0.1`, Δw `-1.5`, Δh `-0.1` with right crosshair |
| 15 | Results label `12 PRODUCTS FOR "VECTOR"`, mono uppercase | ink `[370, 875, 665, 892]` | intended | 1440 overlay; `18 PRODUCTS FOR "SHIRT"` on baseline, left-aligned with full-width grid (store data, masked) |
| 16 | Framed grid, three columns, crosshairs at the corners, rules overshooting the frame | columns `x 359`, `714`, `1069`, `1422`; rows `y 918`, `1455`, `1983`; row rules `x 352–1430` | intended (full width in SR1, see scope) | 1440 overlay (`grid` Δy `2.8`; Δx `-280.3`, Δw `275.9`, Δh `1117.7` Unmatched: full width + 4 rows for 12/page); 3 cols at 1024/1440, 2 at 768, 1 row-card col at 375 |
| 17 | Card: `01 / VECTOR` eyebrow, mono | ink `[385, 956, 486, 968]` | intended (index and product name) | 1440 side-by-side (`15` px mono `01 / NAME`; store text Unmatched) |
| 18 | Card: heart at the top right | ink `[657, 951, 684, 975]` | not in scope (favourites not approved, D5) | Unmatched (D5) |
| 19 | Card: product image, contained, centred | ink `[384, 1039, 690, 1127]` | intended (store image, masked) | 1440 side-by-side (contained image; store media Unmatched) |
| 20 | Card: title, colour subtitle, rating, price, swatches, `VIEW DETAILS` cobalt link with arrow | title `[389, 1191, 563, 1210]`; subtitle `[390, 1225, 505, 1243]`; rating `[393, 1261, 600, 1279]`; price `[393, 1299, 454, 1324]`; swatches `[393, 1343, 510, 1371]`; link `[397, 1408, 564, 1421]` | intended (FF1 card; store text masked) | 1440 side-by-side; `VIEW DETAILS →` `16.5` px (`168.7` px wide); store text/data Unmatched |
| 21 | Pagination: chevrons and numbers, the current page a cobalt square | row `[677, 2023, 1001, 2068]`; current `[741, 2023, 797, 2069]` | intended (shared CL1 `pagination`) | 1440/1024/768/375 captures; shared CL1 pagination square (`Δw 2.2`, `Δh 2.7`; Δx/Δy shifted by full-width grid + 4 rows) |
| 22 | Service strip between rules: icon, two-line title with a second line, short dividers | rules `y 2113`, `y 2242`; ink `[131, 2150, 1385, 2193]` | intended (`service-strip` `inline` with descriptions, configured) | 1440/1024/768/375 captures; shared `service-strip` `inline` with 4 items and descriptions (Δy shifted by 4 rows) |
| 23 | Filter button `FILTER` with icon and a divider | ink `[109, 755, 224, 775]`; divider `x 289–290` | collection batch (filters) | Unmatched (collection batch) |
| 24 | Filter sidebar: groups (frame type, material, colour swatches, lens type, fit) with checkboxes, counts and chevrons; hairlines between groups; `APPLY FILTERS` and `CLEAR ALL`; divider at `x 325` | ink `[100, 904, 316, 1965]`; hairlines `y 883`, `1125`, `1330`, `1486`, `1688`; apply `[99, 1883, 316, 1932]`; clear `[123, 1954, 203, 1965]` | collection batch (filters) | Unmatched (collection batch) |
| 25 | Header active state and the left-gutter ruler | | out of scope / noise | Unmatched (noise) |

## Mobile direction (judged in the browser, not compared)

- Hero as CL1 mobile: label, title and subtitle stacked, the count line and dash, the image below (the mobile image crops it beside the title; read as AI drift, as CN1).
- Search field full width under the hero.
- Tabs in one row; when they do not fit, the row scrolls sideways (as BL1). The `FILTER & SORT` button comes with the filters; until then sort sits in the row or under it, never clipped.
- Cards: one column, row layout (image left, details right) in framed rows with crosshairs, as the image; the card keeps its details link in place of `ADD TO CART` (not approved).
- Pagination: as CL1 mobile.
- Strip: the image's "Designed to fit your life" lead cell is AI drift; the strip shows icon above title, four in a row, as the compact strip on mobile.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 9 | Cobalt arc ends and both media crosshair positions come from shared CL1 `listing-hero` geometry (CL1 0 px drift wins per Bar) | coordinator, 2026-12-09 |
| 16, 21, 22 | Grid height (`Δh +1117.7`) and downstream pagination/strip `y` shift come from the dev store returning 18 results for `shirt` at the default 12 per page (4 rows vs 2 rows in the design); shared CL1 `pagination` square (`Δw 2.2`, `Δh 2.7`) and `service-strip` `inline` box | coordinator, 2026-12-08 |
| 18 | Favourites are not approved (D5) | user, 2026-12-08 |
| 23, 24 | Filters come with the collection batch (option A); the grid takes the full width meanwhile, so cell x and widths differ from the design (`grid` Δx `-280.3`, Δw `275.9`) | user, 2026-12-08 |
| 12 | The dev store has no product types, so the tabs hide in the capture | coordinator, 2026-12-08 |
| 6, 7, 15, 17, 19, 20 | Dev store data: query terms, result counts, product images, names, colours, ratings, prices and swatches | coordinator, 2026-12-08 |
| 25 | Header active state; ruler digits are noise | coordinator, 2026-12-08 |
