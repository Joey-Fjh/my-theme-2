# Detail inventory — CT1 cart page

Design input: `docs/design/inputs/cart-desktop.png` (1440×2160 canvas). Compared frame: from the header rule to the bottom of the two panels, `[93, 82, 1426, 1124]`. Left edge is the frame line at `x 93`; the right edge is the summary panel's right line at `x 1426` (the design's margins are uneven: the ruler on the left is noise). Compare width: 1440 CSS px; the frame maps to the live page frame (scale about 1.045).

The service strip (`y 1153–1247`), "You may also like" (`y 1280–1836`, batch CT2) and the footer are outside the frame. Mobile direction, not a pixel target: `docs/design/inputs/cart-mobile/cart-mobile.png`.

Positions are design pixels, measured by script (luminance below 110 for text, below 235 for lines, cobalt where blue > 150 and red, green < 110). Boxes are `[x0, y0, x1, y1]`.

Live capture: `/cart/add?id[]=…&id[]=…&return_to=/cart` adds two dev-store variants, so the page renders two lines. Their images, titles, options and prices are store data and masked.

Confirmed by the user on: 2026-12-03.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Banner frame: 1 px light lines on the left and bottom, crosshairs at the four corners; top is the header rule | left `x 93`, bottom `y 449`, corners `(93, 82)`, `(1422, 82)`, `(93, 449)`, `(1422, 449)` | intended | Matched (`w1440-overlay.jpg`): `.cart-hero` `27.532cqi` tall with `1 px` top, left and bottom lines, four corner crosshairs, and `padding_top: 0` in `templates/cart.json` so the banner meets the header rule |
| 2 | Label `/ CART`: cobalt slash and cobalt uppercase sans | ink `[135, 138, 219, 162]` | intended (locale key) | Matched (`report.md`, `w1440-overlay.jpg`): Δx `1`, Δy `1`, Δw `−2.7`, Δh `−2.5`; cobalt `/` + `cart.title` uppercase |
| 3 | Title `YOUR CART`: very large italic sans, ink | ink `[151, 206, 613, 272]` (cap about 66) | intended (locale key) | Matched by ink (`w1440-overlay.jpg`, pixel scan): live `487×67` vs design `483×69`, ink Δx `0`, Δy `0`, Δw `+4 (+0.8%)`, Δh `−2 (−2.9%)` |
| 4 | Copy: regular sans, two lines | ink `[144, 316, 515, 365]` | intended (locale key) | Matched by ink (`w1440-overlay.jpg`, pixel scan): live `389×54` vs design `389×50`, ink Δx `+1`, Δy `0`, Δw `0 (0%)`, Δh `+4 (+8.0%)` |
| 5 | Short ink dash under the copy | `[143, 398, 179, 400]` | intended | Matched (`report.md`, `w1440-overlay.jpg`): Δx `0.9`, Δy `1.1`, Δw `0`, Δh `−0.1` |
| 6 | Image fitted to a large circle on the right: its left edge follows the arc (about `(694, 440)` up to `(990, 112)`), cut by the banner's top, right and bottom | image `[694, 84, 1423, 448]` | intended: the image is a section setting (masked); the method is the homepage Hero ring (image inside the ring with a gap) | Matched in structure (`w1440-side.jpg`, `.tmp-ct1-banner/after-portrait-1440.png`, `after-product-1440.png`): `.cart-hero__media` covers and centres on the visible banner region (`calc(100cqi - 40.66cqi - gap - 1px)` × `27.532cqi`, `sizes: '(min-width: 1440px) 806px, 58vw'`) inside `.cart-hero__media-clip` (`border-radius: 9999px; overflow: hidden;` inside `.cart-hero__ring`), keeping the merchant focal point, left-arc clip, gap and cobalt arc intact (ring/arc/outer ring `0.00 px` shift); masked; no image on storefront renders line work only, editor renders the clipped placeholder |
| 7 | Outer grey ring line continuing lower left of the image | from about `(500, 448)` to `(690, 350)` | intended (the Hero's outer ring) | Matched by pixel scan (`w1440-overlay.jpg`): `.cart-hero__outer-ring` `y` at `x 500`: `335.5` vs design `335.5` (`Δy 0.0 px`); at `x 550`: `308.5` vs `307.5` (`Δy +1.0 px`); at `x 590`: `289.0` vs `288.0` (`Δy +1.0 px`) |
| 8 | Cobalt arc on the upper left of the circle, in the gap outside the image | ink `[719, 158, 930, 441]` | intended (the Hero's arc in the gap) | Matched by pixel scan (`w1440-overlay.jpg`): `.cart-hero__arc` (`302°–319.5°`, `6.5 px` at 1440, ring at `40.66cqi`) live `x 668..772, y 80..201` (`105×122`) vs design scaled `x 668..773, y 80..203` (`106×124`): `Δx 0 px`, `Δy 0 px`, `Δw −1 px`, `Δh −2 px` |
| 9 | Faint square grid and two crosshairs behind the circle, left of the image | about `[620, 90, 760, 440]`; crosshairs about `(707, 203)`, `(489, 106)`, and one on the image `(1380, 373)` | intended as decoration, not tied to any setting (user, 2026-12-03); the soft light planes are noise | Matched (`w1440-overlay.jpg`): `.cart-hero__grid` radial-masked square grid and decorative crosshairs at `(29.7cqi, 1.8cqi)`, `(46.1cqi, 9.1cqi)`, and `(96.5cqi, 21.8cqi)` |
| 10 | Gap between banner and panels | `y 449–475` | intended | Matched (`w1440-overlay.jpg`): `.cart-layout` `margin-block-start: 1.95cqi` |
| 11 | Items panel: 1 px light border, crosshairs at the corners and at the middle of the top and bottom edges | `[93, 475, 919, 1124]`; mid ticks about `x 532` | intended; square corners | Matched (`report.md`, `w1440-overlay.jpg`): Δx `0`, Δy `0`, Δw `0`, Δh `0`; square corners, four corner crosshairs and top/bottom mid ticks at `53.15%` |
| 12 | Panel gap | `x 919–946` | intended | Matched (`report.md`, `w1440-overlay.jpg`): `.cart-layout` `gap: 2.026cqi` |
| 13 | Items heading: cobalt `//`, then `ITEMS (2)` uppercase with open tracking | slashes `[124, 501, 143, 520]`, text `[158, 501, 278, 523]` | intended; the count is live | Matched (`report.md`, `w1440-overlay.jpg`): Δx `1`, Δy `−1.1`, Δw `−1.7`, Δh `1`; live count via `cart.items_heading` |
| 14 | `CONTINUE SHOPPING →`: small uppercase, right aligned | `[693, 506, 888, 518]` | intended (locale key, links to collections or home) | Matched (`report.md`, `w1440-overlay.jpg`): box Δx `0.9`, Δw `−1.9` (box Δy `−6.4` / Δh `+11.5` from `24 px` WCAG 2.5.8 hit-area padding with matching negative margin; ink unchanged); links to `routes.all_products_collection_url` |
| 15 | Rule under the heading with `+` ticks at both ends, inset from the panel | `y 546`, about `x 115–900` | intended | Matched (`w1440-overlay.jpg`): `.cart-panel__rule` inset `1.65cqi` with end `+` ticks |
| 16 | Line image: light grey box, product centred | first `[117, 578, 388, 792]` (271 × 214), second `[123, 849, 389, 1065]` | intended (store image; masked) | Matched (`report.md`, `w1440-overlay.jpg`): `first line media` Δx `1`, Δy `2`, Δw `0`, Δh `0` (masked) |
| 17 | Line title: italic uppercase sans, open tracking | first `[417, 591, 594, 609]` | intended (store data; masked) | Matched in position and style (`report.md`, `w1440-overlay.jpg`): Δx `0.9`, Δy `0.1`, Δh `6.4` (`25.2 px` WCAG 2.5.8 hit-area box with `0.0 px` layout shift; Δw `+82.9` is store product title length; masked) |
| 18 | Variant colour, then `Frame Only`, small regular sans | `[417, 632, 526, 648]`, `[418, 674, 507, 690]` | intended as the line's option values as text (store data; masked) | Matched (`w1440-overlay.jpg`): `.cart-line__options` renders one option value per row (`1.35cqi` type, `1.35cqi` gap, pitch ≈ `42` design px; masked) |
| 19 | Colour swatches under the options | about `[417, 705, 540, 735]` | Unmatched by decision (user, 2026-12-03: the chosen colour as text only) | Unmatched by decision (user, 2026-12-03) |
| 20 | Price, right aligned, top of the line | first `[835, 586, 891, 607]` | intended (store data; masked) | Matched (`w1440-overlay.jpg`): `.cart-line__price` right-aligned at top of line (masked; compare-at price, unit price and line discounts preserved) |
| 21 | Quantity box: 1 px border, minus, value, plus | first `[684, 717, 830, 759]` (146 × 42) | intended; square corners (the design's rounding is noise) | Matched (`report.md`, `w1440-overlay.jpg`, pixel scan): box Δx `0.1`, Δy `2.3`, Δw `0`, Δh `0`; minus `x 648..661` vs `645..662` (center `Δx +1.0 px`), numeral `x 698..705` vs `696..701` (`Δx +2 px`, `7×17` vs `6×17` rendering Unmatched by decision), plus `x 741..756, y 679..694` vs `741..759, 679..695` (`Δx 0 px`, `Δy 0 px`); square corners |
| 22 | Remove: trash icon right of the quantity | first `[863, 726, 884, 750]` | intended | Matched (`report.md`, `w1440-overlay.jpg`): `first line remove icon` Δx `−0.9`, Δy `2.3`, Δw `0`, Δh `0`; outline `assets/icon-trash.svg` built via `npm.cmd run build:svg` |
| 23 | Divider between lines with `+` ticks at both ends | `y 821` | intended | Matched (`w1440-overlay.jpg`): `.cart-line__divider` with end `+` ticks |
| 24 | Space below the last line to the panel bottom | `y 1065–1124` | intended | Matched (`report.md`, `w1440-overlay.jpg`): `.cart-items` height matches `[475..1124]` (`Δh 0`) |
| 25 | Summary panel: 1 px light border, corner crosshairs | `[946, 475, 1427, 1124]` | intended; square corners | Matched (`report.md`, `w1440-overlay.jpg`): Δx `0`, Δy `0`, Δw `−1.1`, Δh `0`; square corners and four corner crosshairs |
| 26 | Summary heading: cobalt `//`, `ORDER SUMMARY` uppercase, open tracking | `[975, 501, 1237, 520]` | intended (locale key) | Matched (`report.md`, `w1440-overlay.jpg`): Δx `1`, Δy `−1.1`, Δw `−2.5`, Δh `4.1` |
| 27 | Rules: under the heading `y 546`, then between rows `y 621`, `677`, `742` | `x 975–1397` | intended | Matched (`w1440-overlay.jpg`): row heights `5.326cqi` / `5.626cqi` / `4.201cqi` / `4.876cqi` align rules at `y 546 / 621 / 677 / 742` |
| 28 | Subtotal row: `Subtotal (2 items)` left, value right | label `[976, 582, 1147, 600]`, value `[1342, 580, 1396, 600]` | intended (value masked) | Matched by ink (`w1440-overlay.jpg`, pixel scan): label live `177×20` vs design `179×20` (`Δx +1`, `Δy 0`, `Δw −2`, `Δh 0`); pluralized `cart.subtotal_items`, value masked |
| 29 | Shipping and Tax rows: label left, `Calculated at checkout` right in grey | shipping `[976, 640, 1085, 661]`, value `[1208, 643, 1397, 656]`, tax `[976, 696, 1046, 716]` | intended; the `?` icons are Unmatched by decision (user, 2026-12-03: dropped) | Matched by ink (`w1440-overlay.jpg`, pixel scan): shipping value live `197×14` vs design `199×15` (`Δx 0`, `Δy 0`, `Δw −2`, `Δh −1`); Tax reads `Included` (`cart.tax_included`) when `cart.taxes_included`, `Calculated at checkout` otherwise; `?` icons Unmatched by decision |
| 30 | Total row: `Total` large, currency code small grey, value large bold | `[976, 774, 1042, 795]`, `USD [1264, 777, 1299, 792]`, value `[1327, 768, 1397, 798]` | intended (value masked) | Matched by ink (`report.md`, `w1440-overlay.jpg`, pixel scan): `total label` live `63×21` vs design `70×22` (`Δx +1`, `Δy +1`, `Δw −7`, `Δh −1`), `cart.currency.iso_code` + masked total |
| 31 | Checkout button: solid cobalt, white uppercase label and arrow | `[975, 845, 1398, 907]` (423 × 62) | intended; square corners | Matched (`report.md`, `w1440-overlay.jpg`, pixel scan): box Δx `1`, Δy `0.6`, Δw `−3`, Δh `0`; white label ink `305×15` vs design `281×15` (`Δy −1`, `Δh 0`, `Δw +8.5%`); square corners |
| 32 | Shop Pay button | `[974, 919, 1398, 980]` | Shopify output (`content_for_additional_checkout_buttons`, shown when the store enables it); masked | Unmatched (platform; `additional_checkout_buttons` is `false` on this dev store) |
| 33 | `— OR EXPRESS CHECKOUT —` divider, small mono uppercase | `[1058, 1005, 1313, 1016]` | intended, shown only when Shopify renders additional buttons | Implemented inside `{% if additional_checkout_buttons %}` (`cart.express_checkout_divider`); not rendered on this dev store because `additional_checkout_buttons` is `false` |
| 34 | Express buttons (Apple Pay, Google Pay, PayPal) | `[979, 1039, 1398, 1094]` | Shopify output; masked | Unmatched (platform; `additional_checkout_buttons` is `false` on this dev store) |

## Not in the design (from the split)

- Empty cart: the banner stays; one framed panel in place of the items panel with the empty message and the 404's two square CTAs (home and collections); no summary (user, 2026-12-03).
- Kept from today's cart: line and cart discounts, unit price, the tax note, quantity rules and errors, the `$store.cart` loading state.

## Mobile direction (`cart-mobile/cart-mobile.png`)

- Follow: stacked banner text with the cobalt underline and no image; each line as a framed card with the image left and details right; the summary as plain rows, then `TOTAL`, a full-width checkout button and the Shopify buttons below; the service strip below.
- Fixes: square corners; no rating or swatches on lines (demo data and decision); `×` remove may replace the trash icon on mobile; the `03 / CART` number and the `FREE` / `$0` values are demo data; the label stays `/ CART`.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 19 | Colour swatches on cart lines are not built; the chosen colour shows as text | user, 2026-12-03 |
| 29 | The `?` help icons are dropped | user, 2026-12-03 |
| 32, 34 | Payment buttons are Shopify output and depend on store settings | platform |
| Mobile (375) | 375 layout grows ≈10 px from the 44 px title targets (mobile is direction) | user, 2026-12-03 |
| 21 | Quantity numeral `7×17` vs `6×17` (`1 px`, font rendering) | user, 2026-12-03 |
| 31 | Checkout label group starts ≈14 px left because the label is 8.5% wider, centred within 2 px | user, 2026-12-03 |
