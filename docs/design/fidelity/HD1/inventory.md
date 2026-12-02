# Detail inventory — HD1 Header

Design input: `docs/design/inputs/home-desktop.png` (1642×3832 canvas). Compared frame: the header frame `[134, 0, 1618, 93]`, from the canvas top to the bottom rule, between the frame lines. Compare width: 1440 CSS px (scale about 0.88).

Mobile direction, not a pixel target: the top of `docs/design/inputs/home-mobile/01.png`, with the fixes listed under Mobile direction.

Positions are design pixels, measured by script on the canvas (luminance scan; ink below 120, lines below 240). Boxes are `[x0, y0, x1, y1]`.

Confirmed by the user on: 2026-12-02 (scope B and the four defaults on the board topic "Header rebuild scope").

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Bottom rule, overhanging both frame lines | `y 91–92`, `x 110–1638` | intended | Matched (`w1440-overlay.jpg`): `1 px` overhanging rule via `.header__frame::after` at frame bottom (`84 px`) |
| 2 | Left frame line through the header band | `x 134–136`, `y 0–92` | intended | Matched (`w1440-overlay.jpg`): `.header__frame` left `1 px` border aligns with Hero rail |
| 3 | Right frame line absent above the rule; only a short overhang below `y ≈ 70` | `x 1617` | noise: both frame lines are kept, as in the sections below (user, 2026-12-02) | Unmatched by user decision (both frame lines kept) |
| 4 | Crosshairs at the rule at the Hero split (`x 684`) and the ring top (`x 1108`) | as listed | owned by the Hero (AL-H1); the header must not hide them (transparent band) | Matched (`w1440-live.jpg`, AL-H1 regression): header band stays `transparent`; Hero diff `0.0818` vs `0.0802`, `outer ring` and `cta` `0.0 px` drift |
| 5 | Wordmark `AXIS / LAYR`: regular upright sans, open tracking, ink | `[163, 30, 364, 52]` (cap about 22) | intended (the text is the shop name or logo, store content) | Matched in position & cap ink (`w1440-overlay.jpg`): box Δx `0` (Δy `−11.4` / Δh `+24.2` from `44 px` touch-target `min-height`; Δw `+107.7` store name `JOEY-NEW-STORE`); ink `x0 52, y0 27, h 20` vs design `x0 51, y0 27, h 21` (Inter 400 regular, uppercased fallback) |
| 6 | Nav: uppercase sans, regular-to-medium weight, open tracking, ink; caps on one line | caps `y 34–45` (about 11) | intended | Matched (`w1440-overlay.jpg`): Inter 700 (`--font-heading-weight`), cap ink h `10` vs `11 px`, density `3.80` vs `2.97` dark/px (closer than Inter 400's `1.4–2.0`) |
| 7 | Nav column: the first item starts at `x 505`, the same column as footer `SHOP`; even gaps of about 57 | `SHOP` `[505, 34, 547, 45]` | intended (the labels come from the main menu) | Matched in x & spacing (`w1440-overlay.jpg`): box Δx `+0.2` (Δy `−15` / Δh `+34.1` from `44 px` touch-target `min-height`; Δw `+10.7` store menu label `HOME`), even `5.1rem` gaps |
| 8 | Search icon: outline magnifier, ink | `[1405, 27, 1431, 54]` (27 × 28) | intended | Matched (`w1440-overlay.jpg`): wrapper box Δx `0`, Δy `0.7`, Δw `0.6`, Δh `0.7`; ink `1159, 24, 25×25` vs design `1159, 24, 24×25` (`Δx 0, Δy 0, Δw +1, Δh 0`), dark `146` vs `95` |
| 9 | Account icon: outline person, ink | `[1479, 26, 1505, 55]` (27 × 30) | intended | Matched (`w1440-overlay.jpg`): wrapper box Δx `−0.4`, Δy `1.6`, Δw `0.6`, Δh `−1`; ink `1225, 25, 25×25` vs design `1225, 24, 24×26` (`Δx 0, Δy +1, Δw +1, Δh −1`), dark `126` vs `120`; shadow `<button part="signed-out-avatar">` `44×44 px` |
| 10 | Cart icon: outline bag, ink; its right edge about 39 inside the frame line | glyph `[1552, 26, 1578, 54]` | intended | Matched (`w1440-overlay.jpg`): restaged `assets/icon-cart.svg` (shopping bag with arched handle); wrapper box Δx `0`, Δy `1.6`, Δw `0.6`, Δh `−0.2`; ink `1289, 24, 24×27` vs design bag `1290, 24, 24×26` (`Δx −1, Δy 0, Δw 0, Δh +1`) |
| 11 | Cart badge: filled cobalt circle with a white count, overlapping the top right of the bag | `[1569, 19, 1589, 40]` (21 × 22) | intended from 1 item; hidden at 0 (the design shows `0`; user, 2026-12-02) | Hidden at 0 (Unmatched in empty-cart fidelity); measured separately with 1 item (`measure-hd1-ink.mjs`): text `"1"`, Δx `−0.3`, Δy `+1.4`, Δw `+1.0`, Δh `+0.1` (all within ±2 px) |
| 12 | Icon gaps: search → account about 48, account → cart about 47 | as listed | intended | Matched (`w1440-overlay.jpg`, `report.md`): wrapper boxes Δx `0 / −0.4 / 0`; ink `x0` `1159 / 1225 / 1289` vs design `1159 / 1225 / 1290` (all within `±1 px`), with `44×44 px` targets |
| 13 | No dropdown chevrons on top-level nav items | nav | intended for items without children; items with submenus keep a chevron (store content) | Matched (`w1440-live.jpg`): `HOME` has no chevron; submenu items (`ALL CATEGORY`, `SHOP`) keep chevrons (Unmatched store content) |

## Mobile direction (`home-mobile/01.png`, top)

- Follow: menu button left `[24, 27, 45, 41]`; wordmark in the middle; icons right; one bottom rule.
- Fixes (user, 2026-12-02): the right icons are search and cart (the image shows search and account and drops the cart), with account kept in the drawer; the wordmark is truly centred between the menu button and the icons (`w375-live.jpg`, `centerDeltaPx: 0.0`, no overflow).

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 3 | The design's missing right frame line is treated as AI noise; both lines are kept. | User (2026-12-02) |
| 5 | Store shop name (`JOEY-NEW-STORE`) differs in width (`Δw +107.7`) and is uppercased by CSS fallback to match the design's uppercase wordmark; `44 px` touch-target `min-height` causes box `Δy −11.4 / Δh +24.2` while ink `x0/y0/h` match (`52/27/20` vs `51/27/21`). | Plan bar / Checkpoint 2 |
| 6, 7, 13 | Nav labels (`HOME`, `ALL CATEGORY`, `SHOP`) and submenu chevrons come from the store's `main-menu`; `44 px` touch-target `min-height` causes `<li>` box `Δy −15 / Δh +34.1` while cap ink (`10` vs `11 px`) and `Δx +0.2` match. | Plan bar |
| 11 | The badge is hidden at 0 items, so the empty-cart fidelity run cannot compare it; measured separately with 1 item in the cart (`Δx −0.3, Δy +1.4, Δw +1.0, Δh +0.1`). | User (2026-12-02) |
| 5 (mobile) | At 375 and 768 the wordmark ink sits 1 px higher than before the correction (the 44 px hit area); there is no mobile pixel target. | User (2026-12-02) |
