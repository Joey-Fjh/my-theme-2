# Detail inventory — CO2b Collection and search filters

Design inputs: `docs/design/inputs/collection-desktop.png` (1440×2160, the compared design) and `docs/design/inputs/search-desktop.png` (1440×2592, judged through the SR1 spec's own run). Compared frame: `#MainContent`, `[75, 66, 1435, 1863]` as CO1. Compare width: 1440 CSS px. Mobile direction, not a pixel target: `collection-mobile/collection-mobile.png` (a `FILTER` button beside the sort) and `search-mobile/`; the drawer the button opens has no design input and takes the column's look.

Positions are design pixels, measured by script (luminance below 120 for text, 150–243 for the faint rules; coordinator, 2026-12-09). Text boxes are ink boxes. Boxes are `[x0, y0, x1, y1]`.

Live capture: `/collections/all` on the dev store. Its filters come from Search & Discovery (Colour, Size, Brand, Category, Price; user, 2026-12-09), not the design's Frame type, Frame material, Frame color, Lens type and Fit: group names, values, counts, swatch colours and so the group heights are store data, masked in the comparison. Everything CO1 accepted stays as CO1's inventory records it; this list covers what CO2b adds and the grid it moves.

Scope (board topic "Collection filters (CO2b)", user 2026-12-09): filters apply on `APPLY FILTERS`; the column at desktop, the `FILTER` button and a left drawer (the CO2a shell) on mobile; collection and search.

Confirmed by the user on: 2026-12-09

## Desktop, collection (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | `FILTER` heading with a sliders icon, mono uppercase, at the top of the column | ink `[96, 681, 192, 698]` | intended | Matched at 1440 (`w1440-overlay.jpg`, `filter heading`: Δx -1.8, Δw 0.2, Δh 3.2; Δy -87.5 from hidden tabs row). |
| 2 | Column divider from the toolbar rule down the grid's height | `x 336`, from `y 648` | intended | Matched at 1440 (`w1440-overlay.jpg`, `filter column`: Δx -1.8, Δw 0.5; full-height right border from bar rule). |
| 3 | Full-width rule under the heading, and a rule between groups, column width | `y 723`; groups `y 943`, `1132`, `1262`, `1436`; `x 92–337` | intended (rule count follows the store's groups) | Heading rule aligns with grid top at 1440 (`w1440-side.jpg`); group rule count/positions follow store filters (Unmatched). |
| 4 | Group header: uppercase mono label, chevron at the right; the group collapses | e.g. `[95, 750, 315, 761]` (chevron right edge `x 315`) | intended (store group names) | Rendered as `<details open>` + `<summary>` with uppercase mono label and chevron (`w1440-side.jpg`); store group names masked (Unmatched). |
| 5 | Option row: square checkbox, label, count in parentheses | checkbox `x 97`; e.g. `[97, 782, 228, 799]`; row pitch about 31 px | intended (store values and counts) | Square checkboxes with label and `(count)` rendered (`w1440-side.jpg`), disabled when count 0 and not active; store values masked (Unmatched). |
| 6 | Colour group: round swatches in rows of four, the selected one ringed, a `+` after the last visible | rows `[99, 1185, 244, 1206]`, `[100, 1219, 239, 1239]` | intended (store swatches; `+` shows the rest) | Matched structure at 1440 (`w1440-side.jpg`): 7 round swatches + `+` toggle in 8th slot (`aria-expanded`, `44 × 44` at 375), ringed when selected; store swatches masked (Unmatched). |
| 7 | `APPLY FILTERS`: outlined button with an arrow, column width | box `[93, 1614, 325, 1659]` | intended | Matched geometry at 1440 (`w1440-side.jpg`, `apply`: Δx -0.9, Δw -1.9, Δh -2.2; Δy -291.8 from store having 4 groups instead of 5 + hidden tabs). |
| 8 | `CLEAR ALL`: mono uppercase link under the button | ink `[128, 1678, 205, 1687]` | intended | Matched alignment at 1440 (`w1440-side.jpg`, `clear all`: Δx -0.5; Δy -299.8 from store group height + hidden tabs). |
| 9 | Grid beside the column (CO1 had it full width) | `[358, 723, 1421, 1664]` | intended | Matched at 1440 (`w1440-overlay.jpg`, `grid`: Δx -1.2, Δw -0.1, Δh 0.6; Δy -85.3 from hidden tabs row). |

## Search (judged on the SR1 spec's run and in the browser)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 10 | `FILTER` label with the icon in the toolbar row, left of the tabs (not at the top of the column) | ink `[109, 755, 224, 775]` | intended | Matched at 1440 (`.tmp-fidelity-regression/SR1/w1440-overlay.jpg`: `FILTER` + icon sits in `.search-page__controls` left of tabs; SR1 `sort` and `bar rule` keep 0 px drift). |
| 11 | Column under the toolbar rule, its right rule, groups as items 4–6 | rule `x 324–325`; first group `[100, 904, 302, 917]`; group rules `y 1125`, `1330`, `1486`, `1688` | intended (store data) | Matched at 1440 (`.tmp-fidelity-regression/SR1/w1440-overlay.jpg`, SR1 frame scale 1.0509 mapped to design px by script): right divider at x 324.7 (target 324–325); store groups/rules masked (Unmatched). |
| 12 | `APPLY FILTERS` and `CLEAR ALL` | button `[100, 1883, 316, 1932]`; link `[123, 1954, 203, 1965]` | intended | Matched at 1440 by the same mapping: Apply x 100, width 216, Clear all ink x 122.9 (targets 100, 216, 123); vertical offset follows store's 4 groups. |
| 13 | Grid beside the column | SR1 spec `grid` `[359, 918, 1422, 1983]` | intended | Matched at 1440 (`.tmp-fidelity-regression/SR1/report.md`: `grid` Δx 0.1, Δy 2.8, Δw 0.1; Δh 675 from 12 live products = 4 rows vs design's 6 products = 2 rows). |

## Mobile direction (judged in the browser, not compared)

- Collection and search: a `FILTER` button with the icon beside the sort, outlined like it (`collection-mobile.png`: sort `SORT: FEATURED` then `FILTER`).
- The button opens a left drawer (CO2a) holding the same groups, `APPLY FILTERS` and `CLEAR ALL`, with a heading and the close button; Apply closes it and refreshes the results.
- No active-filter tags: neither design shows them; checked boxes show the state.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 3, 4, 5, 6, 11 | Store groups, values, counts and swatches differ from the design's (masked) | user, 2026-12-09 (store filters) |
