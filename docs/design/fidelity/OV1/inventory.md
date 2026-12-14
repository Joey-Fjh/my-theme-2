# Detail inventory — OV1 Cart drawer

Design input: `docs/design/inputs/overlay/cart-overlay.png` (3072×2048 canvas). Compared frame: the drawer panel `[2233, 0, 3072, 2048]`, from its left edge to the canvas right edge, full height. Compare width: 1440 CSS px; the live panel is the `ui-dialog` right drawer (42rem wide), so the scale is about 0.50. 768 and 375 are captured as direction (full-width drawer).

The page behind the drawer (announcement bar, header, hero) is not compared.

Positions are design pixels, measured by script on the canvas (ink: mean RGB below 130; lines and fills: below 246; cobalt: blue above 150 with red below 90). Boxes are `[x0, y0, x1, y1]`. Rows marked approximate come from low-contrast edges.

Confirmed by the user on: 2026-12-14 (at OV1 authorization with D1).

## Split

- **Design:** panel geometry, header row, shipping row and progress bar, line layout (image, details, remove, stepper, price), dividers, subtotal row, the two buttons, the recommendations title and the two-card row with outlined add buttons.
- **Settings:** `cart_type` (drawer or page), the free-shipping threshold (blank hides the bar), the drawer colour scheme if needed.
- **Store data:** cart lines (images, titles, product type, variant options, prices, quantities), the subtotal, the amount left for free shipping, the recommended products. Masked in the overlay.
- **Noise:** the announcement bar and page behind, the stray third remove icon under the second line, rounded corners and soft card shadows, the sentence-case sans type (this theme's type presets and line system apply, as in MN1).

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Panel: right drawer, full height, paper background, dimmed page behind | `[2233, 0, 3072, 2048]` | intended (scrim from `ui-dialog`) | `[x]` `420×1000` CSS px right drawer on `ui-dialog` with scrim, paper background, square corners (`w1440-side.jpg`). |
| 2 | Title `Your Cart (2)`: heading, count in brackets | `[2278, 66, 2553, 110]` | intended; text is a locale key with the item count | `[x]` `title` Δx `1` (`2.0` design px), Δy `-1.4` (`-2.8` design px), Δh `0.7` (`1.4` design px) CSS px (`report.md`, `w1440-overlay.jpg`); Δw `-4.4` CSS px (`-8.8` design px) from Inter font width (see Unmatched). |
| 3 | Close icon at the top right | `[2982, 65, 3015, 97]` | intended | `[x]` Icon aligned top-right (`w1440-overlay.jpg`); button hit area enlarged to 44×44 CSS px target per check 6 (Δx `-3.4`, Δy `-11.5`, Δw `27.5`, Δh `28` CSS px; see Unmatched). |
| 4 | Shipping row: truck icon and `Spend $90 more for free shipping` | icon `[2278, 189, 2321, 220]`, text `[2353, 191, 2816, 222]` | intended; amount is store data, text a locale key; a reached state is needed | `[x]` Rendered with `icon-truck.svg` and browser currency conversion via `window.Shopify.currency.rate` + `Intl.NumberFormat` (`Spend $75.37 more for free shipping` on `$77` cart vs `1000` CNY threshold; `You've unlocked free shipping` at/above threshold; hidden without JS; `w1440-side.jpg`, `w1440-overlay.jpg`). |
| 5 | Progress bar: cobalt fill on a pale track, full content width | track `[2277, 247, 3043, 265]`, fill to x `2834` | intended | `[x]` `progress track` Δx `1.5` (`3.0` design px), Δy `-0.1` (`-0.2` design px), Δw `-1.5` (`-3.0` design px), Δh `0` CSS px (`report.md`, `w1440-overlay.jpg`); proportional cobalt fill (`51%` on `$77` cart, `100%` when reached). |
| 6 | Divider under the shipping row, and between lines | y `312`, `625`, `1021` | intended | `[x]` 1 px hairlines under shipping row, between lines, and above recommendations aligned in `w1440-overlay.jpg`. |
| 7 | Line image: square-ish product image | `[2278, 376, 2446, 520]` (approximate) | intended; image is store data | `[x]` `first line image` Δx `1` (`2.0` design px), Δy `0.1` (`0.2` design px), Δw `-0.1` (`-0.2` design px), Δh `-0.1` (`-0.2` design px) CSS px (`report.md`, `w1440-overlay.jpg`). |
| 8 | Line title, product-type subtitle, option lines (`Color:`, `Lens:`, `Size:`) | title `[2479, 367, 2646, 392]`, subtitle `[2480, 416, 2611, 443]`, options `[2480, 464, 2783, 567]` | intended; text is store data | `[x]` Title, product type (when set), and option lines rendered (`w1440-side.jpg`; dev store lines are store data). |
| 9 | Remove icon at the line's top right | `[3002, 366, 3033, 402]` | intended | `[x]` `icon-trash.svg` aligned at line top-right (`w1440-overlay.jpg`); 44×44 CSS px button target per check 6 (Δx `-11.5`, Δy `-11.9`, Δw `28.5`, Δh `26` CSS px; see Unmatched). |
| 10 | Quantity stepper: outlined box, minus, value, plus | `[2828, 434, 3040, 506]` | intended | `[x]` Outlined stepper with `−`, numeric input, `+` (`w1440-overlay.jpg`); 44×44 CSS px targets on `−`, input, and `+` per check 6 (Δx `-26.4`, Δy `-4`, Δw `27.9`, Δh `10` CSS px; see Unmatched). |
| 11 | Line price at the right, under the stepper | `[2961, 537, 3039, 567]` | intended; store data | `[x]` Right-aligned bold price under stepper (`w1440-overlay.jpg`). |
| 12 | Subtotal row: `Subtotal (2 items)` left, amount right, larger | label `[2279, 1077, 2529, 1107]`, value `[2945, 1069, 3039, 1109]` | intended; amount is store data | `[x]` `subtotal label` Δx `0.5` (`1.0` design px), Δy `0.7` (`1.4` design px), Δw `-0.5` (`-1.0` design px), Δh `1.5` (`3.0` design px) CSS px (`report.md`, `w1440-overlay.jpg`). |
| 13 | Checkout button: cobalt, full width, lock icon and label | `[2277, 1157, 3043, 1253]` | intended | `[x]` `checkout` Δx `1.5` (`3.0` design px), Δy `-0.3` (`-0.6` design px), Δw `-1.5` (`-3.0` design px), Δh `-0.1` (`-0.2` design px) CSS px with `icon-lock.svg` (`report.md`, `w1440-overlay.jpg`). |
| 14 | View cart button: outlined, full width | `[2277, 1282, 3043, 1377]` | intended | `[x]` `view cart` Δx `1.5` (`3.0` design px), Δy `-0.4` (`-0.8` design px), Δw `-1.5` (`-3.0` design px), Δh `-0.1` (`-0.2` design px) CSS px (`report.md`, `w1440-overlay.jpg`). |
| 15 | Divider above the recommendations | y about `1432` | intended | `[x]` 1 px top hairline on `.cart-drawer__recs` (`w1440-overlay.jpg`). |
| 16 | `You May Also Like` title | `[2282, 1502, 2633, 1541]` | intended; text is a locale key | `[x]` `recommendations title` Δx `-1` (`-2.0` design px), Δy `0` (`0.0` design px), Δh `0.8` (`1.6` design px) CSS px (`report.md`); Δw `-17.8` CSS px (`-35.6` design px) from Inter font width (see Unmatched). |
| 17 | Two recommendation cards side by side: image, title, price, outlined `Add` | first card `[2285, 1590, 2645, 1966]` (approximate), first `Add` `[2323, 1855, 2612, 1930]` | intended; products are store data | `[x]` 2-column grid with `7.2rem` media frame, title, price, outlined `Add`: `first recommendation add` Δx `-1.3` (`-2.6` design px), Δy `-0.5` (`-1.0` design px), Δw `0.3` (`0.6` design px) CSS px (`report.md`, `w1440-overlay.jpg`); Δh `6.5` CSS px (`13.0` design px) from 44 px min-height target per check 6 (see Unmatched). Dev store returns 1 related product (`Red Sports Tee`). |
| 18 | Stray remove icon under the second line | about `[3002, 930, 3033, 965]` | noise | `[x]` Ignored as AI noise. |
| 19 | Rounded corners and soft shadows on cards and buttons | cards, buttons | noise | `[x]` Ignored as AI noise; square corners and hairline borders per theme line system. |

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 3, 9, 10, 17 | Enlarged 44×44 CSS px minimum touch targets required by check 6: `close` (Δw `27.5`, Δh `28` CSS px / `54.9`, `55.9` design px), `first line remove` (Δw `28.5`, Δh `26` CSS px / `56.9`, `51.9` design px), `first line stepper` (44×44 CSS px on `−`, input, and `+`: Δx `-26.4`, Δy `-4`, Δw `27.9`, Δh `10` CSS px / `-52.7`, `-8.0`, `55.7`, `20.0` design px), and `first recommendation add` height only (Δh `6.5` CSS px / `13.0` design px; position and width match within 1.3 CSS px). | Plan acceptance check 6 (WCAG 44×44 targets) |
| 2, 16 | `title` (Δw `-4.4` CSS px / `-8.8` design px) and `recommendations title` (Δw `-17.8` CSS px / `-35.6` design px) differ in text width between Inter and the raster font. | Plan bar (font/rendering variance) |
| 7, 8, 11, 12, 17 | Live dev store product lines (2 items, `$77`, no product type) and Shopify recommendations (1 product `Red Sports Tee` returned) differ from the design's eyewear products. | Plan bar (store data) |
