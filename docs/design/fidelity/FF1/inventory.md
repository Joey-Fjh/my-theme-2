# Detail inventory — FF1 Featured product cards (`04 /`)

Design input: `docs/design/inputs/home-desktop.png` (1642×3832 canvas). Section frame on the canvas: `[135, 2342, 1617, 2941]`, 1482 × 599. Compare width: 1440 CSS px (scale about 0.90).

Mobile direction, not a pixel target: `docs/design/inputs/home-mobile/04.png` (top half; the service strip below the cards is a separate section and batch).

Positions are design pixels, measured by script on the canvas. Boxes are `[x0, y0, x1, y1]`. The card element boxes are measured on card 1; cards 2 and 3 repeat them at their own offsets.

Block model decided by the user on 2026-12-01 (board topic "04 product card block model", option B): there is one static private `_product-card` block, rendered once per product with `closest.product`. Its settings show or hide the card parts, and its markup lives in `snippets/product-card.liquid`. Products come from the existing `product_list` setting (limit 3).

Confirmed by the user on 2026-12-02, with D2–D10 accepted as proposed ("可以").

The dev store has no eyewear products, and the section has no products selected. So desktop fidelity is judged on the preview cards (D3), with the design crops injected into the empty images.


**Changed by the user on 2026-12-30 (PC1):** product cards look the same on every page, so this section no longer follows its own drawing for the image area. The image is 4:3 on plain paper instead of about 2.5:1, nothing covers it, and the three cards are equally wide. The line above the image holds the badge or `01 / FRAME` and the quick view icon, where the design draws the badge and the heart. Text and image share one inset. At 1440 the cards are 118.6 design px taller, and title, swatches and link sit 117 to 120 design px lower; the diff ratio is 0.1821 (0.0499 before). That report is the new baseline. The evidence of items 8, 9, 11, 12, 16 and 17 below dates from before this change.
## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Frame: top edge is MD1's bottom rule; side lines continue; bottom edge is the card row's bottom rule, shared with the service strip below | top `y 2342`, bottom `y 2941` (`x 129–1628`), sides `x 135`, `x 1617` | intended | Matched (`w1440-overlay.jpg`: shared top rule with MD1, continuous 1 px side lines, full-width bottom rule at `539px` frame height) |
| 2 | Header row with a full-width bottom rule and crosshairs where it meets the frame lines | header `2342–2472`; rule `y 2472`, `x 121–1629` | intended | Matched (`w1440-overlay.jpg`: `8.7719cqi` header bar, 1 px bottom rule, end crosshairs via `snippets/crosshair.liquid`) |
| 3 | Section number `04`, regular sans | `[136, 2410, 165, 2428]` | intended | Matched (`report.md`: Δx `1`, Δy `-0.1`, Δw `0.7`; Range `[137.1, 2406.6, 166.9, 2434.3]`; line-box height Δh `4.4` judged on `w1440-overlay.jpg` where `04` glyph height matches the design, per user decision 2026-12-02) |
| 4 | Cobalt slash | `[178, 2411, 189, 2428]` | intended | Matched (`w1440-overlay.jpg`: cobalt accent `/` between `04` and `VIRTUAL TRY-ON READY`) |
| 5 | Title `VIRTUAL TRY-ON READY`: H3 preset, one line, as in 02 | `[205, 2405, 636, 2428]` | intended; see D2 | Matched (`report.md`: Δx `0.9`, Δy `-0.1`, Δw `0.5`, Δh `-0.5`; Range `[206.0, 2397.1, 637.6, 2434.9]`) |
| 6 | Right-hand icon: cobalt face-scan glyph in a bracket frame | `[1308, 2395, 1354, 2444]` | intended; see D2 | Matched (`w1440-overlay.jpg`: new original `assets/icon-face-scan.svg` rendered via `section-header`) |
| 7 | Right-hand note in two lines, mono uppercase: `TRY ON VIRTUALLY` / `SEE THE FIT IN REAL TIME.` | `[1382, 2405, 1590, 2437]`; lines `2405–2417`, `2425–2437` | intended; see D2 | Matched (`report.md`: Δx `-0.1`, Δy `-0.1`, Δw `-0.8`, Δh `-0.3`; two-line note in `section-header`) |
| 8 | Three cards in one row, each with a 1 px line border, gutters about 11 | card 1 `[138, 2472, 628, 2941]`, card 2 `[639, 2472, 1124, 2941]`, card 3 `[1135, 2472, 1618, 2941]` | intended | Matched (`report.md`: card 1 Δx `1`, Δw `-0.9`; card 2 Δx `0`, Δw `-0.9`; card 3 Δx `-1`, Δw `-0.9`; all Δy `-0.1`, Δh `-0.6`) |
| 9 | Badge, top left: cobalt cube icon + `VIRTUAL TRY-ON`, mono uppercase cobalt | `[173, 2500, 346, 2520]` | intended; see D4 | Matched (`report.md`: Δx `1`, Δy `-0.2`, Δw `-0.6`, Δh `0`; badge box `[174.2, 2499.8, 346.4, 2519.7]`, cube icon `20.0 × 20.0` design px via `icon-3d-model.svg`) |
| 10 | Heart icon, top right | `[571, 2502, 596, 2525]` | see D5 | Unmatched per D5 (no built-in Shopify wishlist; dead heart button omitted) |
| 11 | Product image, contained, centred, on paper | `[176, 2587, 594, 2708]` | intended | Matched (`w1440-overlay.jpg`: `mode: 'frame', fit: 'contain', loading: 'lazy'` via `snippets/image.liquid`) |
| 12 | Card title `AL-01 VECTOR`: bold uppercase sans | `[172, 2747, 334, 2765]` | intended | Matched (`report.md` after PC1: Δx `1.4`, Δy `-2.5`, Δw `62` preview copy, Δh `5.8` due to PC1 task 5a raising `line-height` from `0.935` to `1.1` = `22px` so two-line titles do not touch; glyphs remain aligned on `w1440-overlay.jpg`) |
| 13 | Subtitle `Crystal Clear`: regular sans, sentence case, muted | `[171, 2779, 279, 2795]` | intended; see D8 | Matched (`w1440-overlay.jpg`: sentence-case muted subtitle directly under title) |
| 14 | Rating: five filled stars + `4.8 (126)` | row `y 2824–2840`, from `x 173` | see D6 | Matched (`w1440-overlay.jpg`: five `assets/icon-star.svg` stars `x 175.1–264.6`, `y 2823.3–2838.8`, rating text Range `[282.1, 2821.7, 358.8, 2839.5]` vs `282` design px, with sr-only accessible text) |
| 15 | Price `$420`: bold sans, right-aligned on the rating row | `[542, 2822, 598, 2842]` | intended | Matched on preview (`w1440-overlay.jpg`); live product price format uses Shopify `money` per D10 (see Unmatched) |
| 16 | Colour swatches: four circles, the selected one ringed | `[170, 2878, 322, 2912]` | see D7 | Matched (`report.md` after PC2: diff `0.1821` unchanged vs PC1 baseline; example cards keep static dots; real product cards render interactive swatch links ≥ 24×24 px + `+N` link) |
| 17 | `VIEW DETAILS →`: cobalt mono uppercase link, right-aligned on the swatch row | `[458, 2890, 598, 2903]` | intended | Matched (`report.md` after PC1: Δx `-1.5`, Δy `-1`, Δw `0.6`, Δh `-0.2`; flex footer + `icon-arrow-right.svg`) |
| 18 | Card inner inset about 34 left and right | from card edges | intended | Matched (`w1440-overlay.jpg` after PC1: `var(--spacing-step-xl)` start / `calc(var(--spacing-step-xl) * 0.9)` end inner card insets in `snippets/product-card.liquid`) |
| 19 | Soft shadows and glow under the frames | images | noise (AI rendering) | |
| 20 | Letterform defects (`Cobalt Translucent`, `VIEW DETAILS` glyphs) | cards | noise (AI rendering; real copy comes from products and settings) | |

## Mobile direction (`home-mobile/04.png`, 440 wide)

- The header on one line `04 / VIRTUAL TRY-ON READY`, a rule, then the note `PREVIEW THE FIT. EXPLORE THE FRAMES.` with a short cobalt underline.
- Cards stack, one per row and horizontal: the image on the left and the details on the right (title, subtitle, rating, price, swatches, `VIEW DETAILS`), with a `01 / FRAME` label top left. Badge and heart are absent.
- The frame lines and crosshairs follow the line system around each card.
- The rating stars render as empty boxes (missing glyphs: AI defect).

## Decisions for the user

- **D1 — Block model.** Decided: option B (see above).
- **D2 — Header copy and icon.** The design reads `VIRTUAL TRY-ON READY`, with a face-scan icon and a two-line note. The template today reads `FEATURED FRAMES` / `SCULPTURAL ACETATE. ARCHITECTURAL FIT.`. Proposal:
  - follow the design;
  - the shared header snippet gains an optional icon and an optional second note line, and 02 and 03 stay unchanged;
  - the icon is a new original SVG added through `npm.cmd run build:svg`;
  - the `featured_frames` copy in `templates/index.json` changes under its own authorization (`Merchant-Change:`).
  - Mobile shows one note under the header (the design's mobile line differs from the desktop note; one setting serves both).
- **D3 — State with no products selected.** Today the section shows three preview cards live, with locale copy. Proposal:
  - keep that, consistent with 02 and 03, which show placeholders live;
  - make the preview cards show the full design (badge, sample rating, swatches, price) from locale preview keys, so the design is judged on them;
  - real product cards show each part only when the product has the data (D4, D6, D7).
  - The alternative is to hide the section live when no products are selected; desktop fidelity could then not be measured on the storefront.
- **D4 — Try-on badge.** Shopify has no virtual try-on feature, so the badge is a claim about each product. Proposal: the card shows the badge only when the product carries a tag named in a card setting (default `virtual-try-on`), with the badge label as a card setting. Products without the tag show no badge.
- **D5 — Heart.** Shopify has no built-in wishlist, and a heart button that does nothing is an accessibility defect. Proposal: leave it out and move it to Unmatched. A wishlist app can add its own control later.
- **D6 — Rating.** Proposal: read Shopify's standard `reviews.rating` and `reviews.rating_count` metafields, which review apps write. Show nothing when they are absent; no invented ratings. The stars are SVG with an accessible text such as "4.8 out of 5, 126 reviews". A card setting can hide the rating.
- **D7 — Swatches.** Proposal:
  - show the colour option's values with Shopify's swatch colour or image, at most four, with the selected variant's colour ringed;
  - in this batch they are display only, not clickable; clickable swatches that switch the image need JS and are their own later batch;
  - with no colour option, show nothing.
- **D8 — Subtitle.** The design shows the colour name. Proposal: the selected variant's colour value, falling back to the product type, then nothing.
- **D9 — Mobile layout.** Proposal: follow the mobile image (horizontal cards, a `0N / FRAME` label from a card setting, no badge or heart). Fix the AI defect: the stars render as real SVG.
- **D10 — Price.** The design shows whole dollars (`$420`). Proposal: use Shopify's `money` format as is, so the store's currency settings decide the format.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 7 (note line 1) | The design draws `TRY ON VIRTUALLY` with wider tracking (ends at `1544` design px vs live `1514`) than line 2 (`SEE THE FIT IN REAL TIME.`, live `1589` vs `1590`), so both lines keep one shared style. | user, 2026-12-02 |
| 10 | Heart icon omitted (D5): Shopify has no built-in wishlist, and a non-functional heart button would be an accessibility defect. | user, 2026-12-02 |
| 15 (price format) | Live product cards use Shopify's `money` filter so store currency settings control formatting rather than hardcoding whole dollars (D10). | user, 2026-12-02 |
| 8, 9, 11, 12, 16, 17 (height and position) | The shared card uses a 4:3 image for every kind of product, which moves the rows below it down. | user, 2026-12-30 |
