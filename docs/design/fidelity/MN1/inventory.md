# Detail inventory — MN1 Desktop mega menu

Design input: `docs/design/inputs/menu-desktop.png` (1774×887 canvas). Compared frame: the open mega panel `[0, 108, 1744, 789]`, from just under the header rule to the panel's bottom edge, canvas left edge to the panel's right edge. Compare width: 1440 CSS px. The live panel spans the header frame between the frame lines (1333 CSS px at 1440), so the scale is about 0.764.

The header bar above the panel is HD1's and is not compared: the menu image draws the header at a different scale (wordmark x 67, no frame lines), which is AI variance against `home-desktop.png`.

Positions are design pixels, measured by script on the canvas (ink: mean RGB below 150; lines and washes: below 246). Boxes are `[x0, y0, x1, y1]`.

Confirmed by the user on: 2026-12-14 (at MN1 authorization with D1).

## Split

- **Design:** panel geometry, the three columns, the list rhythm, the active row wash, the divider, the rules, the slashes, type roles, the card grid and ratio, the promo layout.
- **Settings:** the menu (header `menu`, existing), the promo image, heading, copy, button label and link (new header settings).
- **Store data:** the menu's link titles and URLs, card images (the linked collection's or product's image), card subtitles (the linked resource's description). Masked in the overlay.
- **Noise:** rounded panel corners, the soft drop shadow, the blurred page under the panel, the promo's 17 px gap above the panel bottom.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Active top-level item: label in cobalt, chevron flipped up, a cobalt underline about 3 px under it | label `[414, 41, 476, 58]`, chevron `[493, 45, 510, 54]`, underline `[412, 81, 513, 84]` | intended (state only; the nav geometry stays HD1's) | `[x]` Verified live at 1440: cobalt label, chevron rotated 180° (`matrix(-1, 0, 0, -1, 0, 0)`), 3 px cobalt underline; HD1 closed-header regression 0.0 px drift (`diff 0.0282`). |
| 2 | Panel: full width under the header rule, paper background, square corners, one hairline at its bottom | `[0, 108, 1744, 789]` | intended; rounded corners and shadow are noise | `[x]` Spans 1333 CSS px between frame lines directly under header rule, paper background, square corners, bottom hairline (`w1440-side.jpg`). Panel height +298.8 design px from 2nd card row (see Unmatched). |
| 3 | Left column, `SHOP BY` style label: small mono-like uppercase, open tracking | `[71, 163, 153, 176]` | intended; the text is a locale key (default `Shop by`) | `[x]` `label` Δx 0.9, Δy 0, Δw -3.1, Δh 1.6 design px (`report.md`, `w1440-overlay.jpg`). |
| 4 | Second-level list: sans, regular, sentence case, chevron `>` at the right; row pitch about 65 | first row text `[69, 235, 205, 258]`, rows centred at y 245 / 312 / 377 / 442 / 507, chevrons x `344–352` | intended (titles are store data) | `[x]` Row pitch 4.97 rem (~65 design px), right chevron aligned (`w1440-overlay.jpg`); 3 uppercase store items vs 5 design items (see Unmatched). |
| 5 | Active row: pale cobalt wash `rgb(238, 241, 254)`, full column width from the panel's left padding to the divider | `[33, 212, 386, 277]` | intended | `[x]` `active row` Δx 1, Δy 0.5, Δw -0.6, Δh 0 design px (`report.md`, `w1440-overlay.jpg`). |
| 6 | Column divider: vertical hairline | `x 386`, `y 133–771` | intended | `[x]` `list column` Δx 1, Δy 0, Δw -0.4 design px (`report.md`, `w1440-overlay.jpg`); Δh +298.8 from 2nd card row (see Unmatched). |
| 7 | Left rule under the list | `[68, 584, 352, 586]` | intended | `[x]` Hairline sits at design y 584 across left column (`w1440-overlay.jpg`). |
| 8 | `/ VIEW ALL PRODUCTS →`: cobalt slash, mono-like uppercase, open tracking, arrow | slash `[68, 656, 80, 675]`, label `[101, 659, 310, 673]`, arrow `[333, 660, 353, 674]` | intended; links to the top-level link's URL, text is a locale key | `[x]` `view all` Δx 1, Δy 0.6, Δw -0.6, Δh -1.5 design px (`report.md`, `w1440-overlay.jpg`). |
| 9 | Middle heading `/ SUNGLASSES`: cobalt slash, uppercase, open tracking | slash `[427, 162, 440, 182]`, title `[460, 162, 639, 181]` | intended (title is the active second-level link's title) | `[x]` `heading` Δx 0.4, Δy 0, Δh 3.7 design px (`report.md`, `w1440-overlay.jpg`); heading Y identical across all 3 categories at 1440 (`124.8` px), 1280 (`140.2` px) and 1024 (`124.8` px); Δw +57.8 from store title `POPULAR MODELS` (see Unmatched). |
| 10 | `EXPLORE ALL →` at the right of the middle column, on the heading's line | label `[1072, 167, 1196, 180]`, arrow `[1224, 168, 1258, 181]` | intended; links to the active second-level link | `[x]` `explore all` Δx -0.4, Δy -0.3, Δw -0.1, Δh 1.3 design px (`report.md`, `w1440-overlay.jpg`). |
| 11 | Three image cards in one row, equal width, about 3:4, square corners | images `[423, 232, 687, 583]`, `[712, 232, 974, 583]`, `[1000, 232, 1264, 583]` (263 × 351, gap 25) | intended; images are store data | `[x]` `first card image` Δx 0.5, Δy 0, Δw -0.6, Δh -0.1 design px (`report.md`, `w1440-overlay.jpg`); first card image Y identical across all 3 categories at 1440 (`178.3` px), 1280 (`193.7` px) and 1024 (`178.3` px); 4th store product wraps to row 2 per default c. |
| 12 | Card title: sans, medium, about 22 cap; subtitle: one line, smaller, open tracking | title `[429, 606, 528, 628]`, subtitle `[429, 650, 633, 665]` | intended; text is store data | `[x]` Sans title and body-sans (`Inter, sans-serif`) 1-line ellipsis subtitle with open tracking (`0.04em`) aligned on `w1440-side.jpg` and `w1440-overlay.jpg`; store product titles and descriptions differ from design. |
| 13 | Promo panel: image full bleed, flush with the panel's top and right edge | `[1299, 108, 1744, 772]` (445 wide) | intended; the 17 px gap above the panel bottom is noise (the promo runs to the bottom) | `[x]` `promo` Δx -0.6, Δy 0, Δw -0.4 design px (`report.md`, `w1440-overlay.jpg`); Δh +298.8 from 2nd card row, and accent wash shown with no image per D1 (see Unmatched). |
| 14 | Promo heading: cobalt slash, heavy italic uppercase | slash `[1369, 544, 1387, 568]`, heading `[1401, 543, 1692, 568]` | intended; text is a setting | `[x]` `promo heading` Δx -1.1, Δy 0, Δw 1.1, Δh 2.2 design px (`report.md`, `w1440-overlay.jpg`). |
| 15 | Promo copy: two lines, small uppercase, open tracking | `[1369, 597, 1691, 635]` | intended; text is a setting | `[x]` Two-line uppercase mono copy aligned under heading (`w1440-overlay.jpg`). |
| 16 | Promo button: outlined, square, uppercase label and arrow | `[1368, 670, 1632, 720]` | intended; label and link are settings | `[x]` `promo button` Δx -0.3, Δy 2.8, Δw 0.2, Δh 0 design px (`report.md`, `w1440-overlay.jpg`). |
| 17 | Promo cobalt wash rising from the bottom right | lower right of #13 | noise (part of the AI image); the promo shows the merchant image as is | `[x]` Ignored as noise per split. |
| 18 | Blurred page under the panel | below y 789 | noise; no scrim or blur | `[x]` Ignored as noise per default f. |

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 2, 6, 11, 13 | Panel height (`list column` and `promo` Δh +298.8 design px): dev store's `POPULAR MODELS` has 4 products, wrapping into a second row per default c (design shows 3 cards / 1 row). | Plan default c & bar (store data) |
| 4, 9, 11, 12 | Menu item labels (`POPULAR MODELS`, `POPULAR COLORS` — 3 uppercase items vs 5 sentence-case design items; `heading` Δw +57.8 design px), card product photos, titles and descriptions are live dev store data. | Plan bar (store data) |
| 13 | Promo image is unset under D1, so the promo renders on the pale cobalt accent wash per default d rather than the design's acetate hinge photograph. | User decision D1 & default d |
