# Detail inventory — NF1 404 page

Design input: `docs/design/inputs/404-desktop.png` (2048×3072 canvas). Compared frame: the main content between the header rule and the footer rule, `[91, 154, 1957, 2477]`, from the left frame line to its mirror on the right (the design draws no right line; the photo covers it). Compare width: 1440 CSS px (scale about 0.70).

Mobile direction, not a pixel target: `docs/design/inputs/404-mobile/404-mobile.png`, with the fixes listed under Mobile direction.

Positions are design pixels, measured by script on the canvas (luminance scan; text ink below 110, lines below 200–235, cobalt where blue > 150 and red, green < 110). Boxes are `[x0, y0, x1, y1]`.

Confirmed by the user on: 2026-12-02 (scope B and the three defaults on the board topic "404 page rebuild scope").

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Header and footer differ from the homepage (mixed-case nav, bold italic wordmark, LinkedIn, badge `2`) | above `y 154`, below `y 2477` | noise: header and footer stay as HD1 and FT1 built them (user, 2026-12-02) | Unmatched by user decision (HD1 header and FT1 footer kept) |
| 2 | Left frame line, a segment between two crosshairs, not full height | `x 91–92`, `y ≈ 261–1262` | intended | Matched (`w1440-overlay.jpg`): `.not-found__rail` `1 px` line from `5.73cqi` to `59.37cqi` along frame left |
| 3 | Crosshairs on the frame line at both ends of the segment | top `[56, 260, 122, 332]`, bottom `[56, 1192, 127, 1262]` | intended | Matched (`w1440-overlay.jpg`): top and bottom `crosshair` marks centred on `.not-found__rail` (`5.2rem` span) |
| 4 | Horizontal hairline from the bottom crosshair to the right, fading out | `y 1225–1226`, `x ≈ 91–800` | intended | Matched (`w1440-overlay.jpg`): `.not-found__hairline` `1 px` gradient from `var(--color-line)` to `transparent` (`38cqi` wide) |
| 5 | Crosshair floating above the copy column, left of the ring | `[1110, 317, 1204, 412]` | intended | Matched (`w1440-overlay.jpg`): floating `crosshair` at `57.13cqi, 11.28cqi` (`6.8rem` span) |
| 6 | Numeral `404`: very large, light italic sans, ink | `[150, 446, 660, 670]` (cap about 224) | intended | Matched (`report.md`, `w1440-overlay.jpg`; coordinator ink scan, pad `[21, 0]` captures (2026-12-03), lum `< 110` / cobalt `B > 150, R < 110, G < 110`): box Δx `0`, Δy `0`, Δw `−2.1`, Δh `−2.9`; ink `351×166` vs design `355×167`, clear gaps between digits at 1440 and 375. Heavier stroke (dark pixels `14688` vs `9923`) Unmatched |
| 7 | Cobalt `/` after the numeral, baseline-aligned with it | `[670, 547, 737, 658]` | intended | Matched (`w1440-overlay.jpg`, `measure-nf1-ink.mjs`): box Δx `−0.5`, Δy `−3.1`, Δw `0`, Δh `0`; ink `46×83, y0 290` vs design `46×83, y0 293` (`dw 0, dh 0, dy −3`) |
| 8 | Caption `PAGE / NOT FOUND`: italic uppercase sans, two lines, ink, bottom-aligned with the slash | `[767, 569, 1002, 646]` | intended | Matched (`w1440-overlay.jpg`, `measure-nf1-ink.mjs`): box Δx `+0.1` (box Δy `−5.9` / Δh `+13.9` from CSS line-box); ink `173×57, y0 310, y1 366` vs design `163×57, y0 310, y1 366` (`dy 0, dh 0`) |
| 9 | Copy: regular sans, ink, two lines, pitch about 55 | `[151, 785, 829, 870]` | intended (wording from locale keys) | Matched by ink (coordinator ink scan, pad `[21, 0]` captures (2026-12-03), lum `< 110` / cobalt `B > 150, R < 110, G < 110`): `506×66` vs design `506×64`, top `472` vs `471`, line breaks as the design (`doesn’t / exist`). Box Δw `+30.2` / Δh `+21.3` are line-box and measure width, not glyphs |
| 10 | Primary CTA `Back to Home →`: solid cobalt, white label and arrow, square | `[150, 967, 490, 1050]` (340 × 83) | intended; the design's slight corner rounding is noise (square rule) | Matched (`report.md`, `w1440-overlay.jpg`): Δx `0`, Δy `0.9`, Δw `0`, Δh `0`; square corners, `icon-arrow-right`, links to `routes.root_url`; label bold (the design's medium weight is not loaded) |
| 11 | Secondary CTA `Browse Collections`: 1 px cobalt outline, cobalt label, square, gap about 40 | `[530, 967, 886, 1050]` (356 × 83) | intended; corner rounding is noise | Matched (`report.md`, `w1440-overlay.jpg`; coordinator ink scan, pad `[21, 0]` captures (2026-12-03), lum `< 110` / cobalt `B > 150, R < 110, G < 110`): Δx `−0.1`, Δy `0.9`, Δw `0`, Δh `0`; label ink `194×16` vs design `194×17`, dark `1024` vs `865`; square corners, links to `routes.collections_url` |
| 12 | Photo panel: product on a plinth, from `x 1006` to the canvas right edge | `[1006, 154, 2048, 1428]` | intended (the image is store content; masked) | Unmatched in shape by user decision (2026-12-03, NF2): the design draws a rectangular panel, whereas the live image sits inside `.not-found__ring` clipped to a circle inset by `1.90%` of the ring diameter (`785.14 px` inside `818.23 px` at 1440; `228.91 px` inside `240 px` at 375), `object-fit: cover` on the focal point, masked. With no image the storefront shows ring and arc line work only; the editor shows a circular placeholder |
| 13 | Ring: thin light outline circle over the photo, diameter about 1096, centre about `(1597, 809)`, cut by the panel edges | left edge `x 1049`, top `y 259` | intended | Matched (`w1440-overlay.jpg`): `.not-found__ring` unchanged from NF1 — measured at 1440: `left 715.16 px (51.34cqi)`, `top 78.42 px (5.63cqi)`, `width 818.23 px (58.74cqi)`, clipped by `.not-found__stage` |
| 14 | Cobalt arc on the ring's upper right | `[1636, 259, 1913, 398]` | intended | Drawn inside the ring's gap as on the homepage Hero (user, 2026-12-03, NF2), sweep `4°–36°` from the top unchanged (`6.5 px` wide at `8.05 px` inset at 1440; `3 px` wide at `0.56 px` inset at 375). The `arc` measure was removed from `spec.json` by the coordinator. Unmatched in path as in NF1: the design draws the arc on a smaller circle that leaves the ring |
| 15 | Diagonal light planes and soft gradient behind the band | whole band | noise (AI rendering); the band stays on the scheme background | Unmatched: the band stays on the section colour scheme background (user, 2026-12-03: the colour comes from the scheme setting, not from the design image); the design tint and diagonal planes are not built |
| 16 | Hero band bottom (photo bottom) | `y 1428` | intended | Matched (`w1440-overlay.jpg`): `.not-found__hero` `min-height: 68.27cqi` |
| 17 | Explore heading: cobalt `/`, then `EXPLORE INSTEAD` uppercase, open tracking | slash `[88, 1541, 131, 1600]`, text `[163, 1549, 614, 1583]` | intended; the slash and title follow the homepage section-header pattern without a number | Matched (`report.md`, `w1440-overlay.jpg`): Δx `2.2`, Δy `0`, Δw `−2.3`, Δh `0`; `h2` with cobalt slash + `type-preset-h3` heading |
| 18 | Four link cards in one row, gap about 8, 1 px light border, image area inset at the top, label and arrow below | card 1 `[47, 1646, 533, 2173]`, card 2 from `x 541`, card 4 to `x ≈ 2007` | intended; corner rounding is noise (square, user 2026-12-02); the row's overhang past the frame line (`x 47` vs `91`) is noise, so cards align to the frame column | Matched (`report.md`, `w1440-overlay.jpg`): `first card` Δx `0`, Δy `0`, Δw `−0.3`, Δh `0`; 4 square cards in 1 row at 1440 and 1024 aligned to frame column |
| 19 | Card label: regular sans, ink; arrow right of the label after a short gap | card 1 label `[111, 2098, 352, 2129]`, arrow `[320, 2102, 352, 2121]` | intended (labels from block settings or collection titles) | Matched (coordinator ink scan, pad `[21, 0]` captures (2026-12-03), lum `< 110` / cobalt `B > 150, R < 110, G < 110`): card 1 label and arrow ink `176×24` vs design `179×23`, single line at 1440 and 1024 |
| 20 | Card images | inside each card, `y ≈ 1660–2054` | intended (store content; masked) | Matched (`w1440-overlay.jpg`): lazy-loaded fixed-ratio `.not-found__card-media` (`21.11cqi` tall) with collection image fallback and neutral placeholder when empty (masked) |
| 21 | Space below the cards to the footer rule | `y 2173–2477` | intended | Matched (`report.md`): `.not-found__frame` total height `1734 px` matches scaled design `1734 px` |

## Mobile direction (`404-mobile/404-mobile.png`)

- Follow: a mono `ERROR 404` eyebrow with a crosshair and a short dash above the numeral (mobile only; user, 2026-12-02); numeral, slash and caption on one line; copy; the two CTAs stacked at a shared width; the photo with the ring and arc below the CTAs, overlapping their right side; `EXPLORE INSTEAD` with mono type; cards as full-width rows with the label left, the image fading in on the right and the arrow at the end (`w375-live.jpg`, 4 rows `328×74 px`, `0` overflow).
- Fixes: cards stay square (user, 2026-12-02); the header and footer stay as built.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 1 | The design's header and footer are not targets. | User (2026-12-02) |
| 6 | Inter 300 italic is the lightest loaded face; its stroke is heavier than the design (dark pixels `14688` vs `9923`). Ink size matches (`351×166` vs `355×167`); the earlier `+22 px` width came from a squashed design capture (pad `[91, 0]`), fixed 2026-12-03. | User (2026-12-02, 2026-12-03) |
| 10, 11, 18 | Corner rounding is AI noise against the square rule. | User (2026-12-02) |
| 12, 20 | Hero image is clipped to a circle inside the ring instead of the design's rectangular panel (NF2), and both hero and card images are store content and masked. | User (2026-12-03), Plan bar |
| 15 | The design tint and diagonal planes are not built; the background follows the section colour scheme. | User (2026-12-03) |
| 18 | The card row is aligned to the frame column instead of overhanging it. | Plan bar |
| 14 | The arc runs inside the ring's gap (as on the homepage Hero) instead of the design's own smaller circle; the `arc` measure was removed from `spec.json` by the coordinator. | User (2026-12-03) |
