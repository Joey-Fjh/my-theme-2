# Detail inventory — PD1a Product page, main product

Design input: `docs/design/inputs/product-desktop.png` (1440×2558 canvas). Compared frame: `.product-main__frame`, the box between the frame lines `x 100` and `x 1412`, from the header rule `y 68` to the bottom rule `y 823`: `[100, 68, 1412, 823]`. With `pad [14, 12]`, the overshoots are included (the bottom rule runs `x 90–1426`, the right frame line starts at `y 56`). Compare width: 1440 CSS px; the frame maps to the live frame between the 16 px page margins (1408 CSS px, scale about 1.073). Mobile direction, not a pixel target: `docs/design/inputs/product-mobile/product-mobile.png`.

Positions are design pixels, measured by script (luminance below 120 for text, below 160 for the buy column, below 236 for faint lines, cobalt where blue > 150 and red, green < 110; light blue ring where blue − red > 15; coordinator, 2026-12-09). Boxes are `[x0, y0, x1, y1]`.

Live capture: `/products/casual-knitted-shirt3` on the dev store (Size 2 values, Color 10 values, 8 images; apparel demo data). Title, colour, price, description, media, swatches and option values are store data and are masked. The store has no review metafields, so the rating row hides in the capture. The product's option order is Size then Color; the design shows Color first. The picker follows the product's option order.

Scope (board topic "Product page", option A, user 2026-12-09): PD1a builds the gallery stage, the thumbnails and the buy column. Size Guide is a plain link to a chosen page, hidden when no page is set. The dialog for Size Guide and the mobile zoom lightbox come with PD1b. The service strip and everything below it come with PD2–PD5.

Confirmed by the user on: 2026-12-09 (D1).

## Split (design-fidelity step 0)

| Part | Owner |
| --- | --- |
| Frame lines, ring, arcs, crosshairs, annotation layout, buy column geometry, type roles, button and swatch styles | design |
| Top-left label, annotation rows other than the product's own, lower-left lines, readout, Size Guide page | settings (blank row hides) |
| Breadcrumb collection, title, colour subtitle, rating, price, description, media, swatches, option values, variant availability | store data |
| The left-gutter ruler, the header `2` badge | noise |

## Page data map (decided by the user, 2026-12-03; governs PD1a–PD5)

| Part | Source |
| --- | --- |
| 1 Buy column | `product`: title, price, media, options with swatches, description; colour subtitle from the current variant's colour option (as the card); rating from `reviews.rating` and `reviews.rating_count` (`DESIGN.md`) |
| 1 Gallery annotations | Fixed rows from the product (title, current colour) plus short text settings for the rest; a row with no value hides |
| 1 Size Guide | A page chosen in a block setting; PD1a links to it, PD1b opens it in a dialog; hidden when unset |
| 1 Mobile zoom | PD1b: port the lightbox (my-theme-1 `image-lightbox`) |
| 2 Service strip | `service-strip` section blocks |
| 3 Product story | Section settings (heading, tagline, copy, four images) |
| 4 Specifications | Row blocks, each a label with plain text or a metafield key; the drawing's dimensions as settings |
| 5 FAQ | Question blocks (question, rich-text answer), the `accordion` snippet |
| 6 Recommendations | `routes.product_recommendations_url` seeded by the product, `related` or `complementary` as a setting |

Each setting can be connected to a product metafield in the editor (dynamic sources, Shopify Dev MCP, 2026-12-03). Per-product differences beyond that come from alternate product templates.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Frame: left and right frame lines, the divider between gallery and buy column, the bottom rule overshooting both frame lines | `x 100` (`y 40–846`), `x 907` (`y 68–823`), `x 1412` (`y 56–939`); bottom rule `y 823`, `x 90–1426` | intended | Matched (`w1440-overlay.jpg`, `w1440-diff.jpg`; frame 1393×802 CSS px, divider at `61.51cqi`, overshooting bottom rule and ticks aligned) |
| 2 | Ring: thin light-blue circle on a pale grey disc, the product image inside it | circle `x 195–793`, `y 76–669` (about 598 across, centre about `(494, 372)`) | intended (shared `ring-stage`) | Matched (`ring`: Δx 0.9, Δy 0, Δw -2.5, Δh 2.8 design px; `w1440-overlay.jpg`) |
| 3 | Two cobalt arcs on the ring, top left and bottom right | `[249, 103, 381, 211]`, `[617, 559, 724, 645]` | intended (shared `ring-stage`) | Matched (`w1440-overlay.jpg`, `w1440-side.jpg`; `129°–156°` and `303°–338°` arcs) |
| 4 | Vertical crosshair through the ring centre: from the header rule into the ring, and from inside the ring past its bottom | `x 499`, `y 68–135` and `y 608–677` | intended | Matched (`w1440-overlay.jpg`, `w1440-side.jpg`; `::before` and `::after` hairlines on `.product-main__ring`) |
| 5 | Horizontal crosshair arms outside the ring | `y 368`, `x 175–207` and `x 781–814` | intended (shared `ring-stage`) | Matched (`w1440-overlay.jpg`, `w1440-side.jpg`; shared `ring-stage` crosshairs) |
| 6 | Top-left label `ARCHITECTURAL / ACETATE / EYEWEAR`, mono uppercase, three lines, and a short dash under it | text `[138, 103, 256, 155]`; dash `[139, 178, 167, 180]` | intended (setting) | Matched (`label`: Δx 1.1, Δy 0, Δw -0.1, Δh 1.9; `label dash`: Δx 1, Δy 1.9, Δw 0, Δh -0.1) |
| 7 | Top-right annotation: `MODEL AL-01`, `FRAME CLEAR`, `LENS CLEAR`, mono, two columns | `[756, 101, 864, 152]`, rows at `y 101`, `121`, `141` | intended (model from the product title or a setting; the other rows settings; a blank row hides) | Matched (`specs`: Δx 1, Δy 0.1, Δw 3.7, Δh 0.6; `MODEL` defaults to `product.title` under C1 and truncates cleanly inside `8.5cqi`; `FRAME CLEAR` and `LENS CLEAR` render in full) |
| 8 | Lower-left annotation `[ AL-01 ]`, `49 □ 21 – 145`, `ACETATE`, `UV400`, `ANTI-REFLECTIVE`, mono | `[138, 499, 267, 597]`, five lines | intended (settings, the shared `focus` lines) | Matched (`focus`: Δx 1.1, Δy 0, Δw 0.1, Δh -1.3) |
| 9 | Width readout `⊘ 142.0 mm`, mono | `[771, 527, 861, 539]` | intended (setting) | Matched (`readout`: Δx 1, Δy 0, Δw 1.4, Δh 3.2) |
| 10 | Four thumbnails in a row under the ring, the current one with a cobalt border | `[143, 689, 321, 796]`, `[336, 690, 500, 794]`, `[516, 691, 683, 794]`, `[699, 690, 867, 795]`; cobalt border `[145, 690, 320, 794]` | intended (product media; masked) | Matched (`thumbs`: Δx 1, Δy 0, Δw 0, Δh 0.1; R2-3: `assets/product-gallery.js` computes scroll target from `getBoundingClientRect` with `Math.floor`/`Math.ceil` and clamps to strip range without moving page scroll (`pageScrollY: 0`); `min-width: clamp(4.4rem, 11.8vw, 17.5rem)` prevents Chromium `fullPage` container-query clamp; 0 px overhang on both sides at 375 (`scrollLeft: 84`) and 1440 (`scrollLeft: 197`) before and after `fullPage` screenshot; `w1440-live.jpg` shows media 5 whole with cobalt border) |
| 11 | Breadcrumb `HOME / EYEWEAR / AL-01 VECTOR`, mono uppercase, and a short cobalt rule under it | text `[948, 99, 1263, 112]`; rule `[947, 129, 1000, 133]` | intended (the collection crumb when the product is opened from a collection; current crumb masked) | Matched rule (`breadcrumb rule`: Δx 0, Δy 1.2, Δw 0, Δh 0) and origin (`breadcrumb`: Δx -1.1, Δy 0, Δh 1.2); `Δw -87.7` in Unmatched (no collection crumb on direct URL) |
| 12 | Title `AL-01 VECTOR`, heavy italic uppercase | `[947, 157, 1308, 194]` | intended (store data, masked) | Matched origin (`title`: Δx 0, Δy 1.2) and style; `Δw 90.6`, `Δh 46.7` in Unmatched (2-line dev store title) |
| 13 | Colour subtitle `Crystal Clear`, light italic | `[949, 206, 1149, 239]` | intended (current variant's colour; masked) | Matched (`w1440-side.jpg`; updates live on swatch click in Chrome DevTools MCP) |
| 14 | Rating: five cobalt stars (the last empty), `4.8 (126)` | stars `[948, 252, 1078, 272]`; text `[1104, 255, 1185, 273]` | intended (review metafields; hidden without data) | Unmatched (dev store has no `reviews.rating` metafields; hides cleanly) |
| 15 | Price `$420`, bold | `[948, 285, 1040, 320]` | intended (store data, masked) | Matched height and x (`price`: Δx -1.1, Δh -0.4); `Δy 5.5` and `Δw 376.2` in Unmatched (2-line title, hidden rating, block `<p>` width). Restores `snippets/product-tax-note.liquid` under price (F1) as secondary text. |
| 16 | Description, four lines of body copy | `[948, 337, 1334, 418]` | intended (store data, masked) | Matched (`w1440-side.jpg`; follows its block position on mobile between thumbnails and colour picker with zero CSS reordering, F2) |
| 17 | `COLOR:` label, mono uppercase, and the current value | label `[948, 441, 1013, 455]`; value `[1037, 441, 1138, 458]` | intended (value masked) | Matched (`w1440-side.jpg`; `COLOR:` ink height `15.0` vs target `14.9 CSS px` at 1440, Δ +0.1 px; `<legend>` first child of `<fieldset>`, F6; order after Size in Unmatched) |
| 18 | Four round swatches, the current one with a cobalt ring | `[947, 468, 984, 505]`, `[1014, 470, 1047, 503]`, `[1075, 470, 1107, 502]`, `[1135, 470, 1169, 502]` | intended (`swatch`; masked) | Matched (`w1440-side.jpg`, `w375-live.jpg`; 10 dev store colours, cobalt ring on selected, 44×44 px mobile targets) |
| 19 | `SIZE` label and `Size Guide →` at the right | label `[948, 527, 987, 541]`; link `[1286, 526, 1387, 538]` | intended (link hidden when no page is set) | Matched (`w1440-side.jpg`; `SIZE` ink height `15.0` vs target `14.9 CSS px` at 1440, Δ +0.1 px; R2-1: `<legend>` stays first child of `<fieldset>`, CSS grid row 1 places `SIZE` left and `Size Guide →` right above row 2 buttons; DevTools proof with temporary link + 3rd pill at 375/768/1024/1440: 0 overlap, `gapY` 8.0 / 3.6 / 4.7 / 7.3 px, `elementFromPoint` hits link at all 4 widths, tap target `76.1 × 44` CSS px at 375; hidden when `size_guide_page` is unset) |
| 20 | Three equal size buttons, outlined; the current one cobalt outline and cobalt text | `[946, 558, 1092, 599]`, `[1099, 559, 1241, 598]`, `[1249, 559, 1392, 598]` | intended (option values; masked) | Matched (`w1440-side.jpg`; 3-column equal grid, cobalt outline/text on selected; size button text ink height `13.0` vs target `12.7 CSS px` at 1440, Δ +0.3 px; 2 dev store sizes) |
| 21 | `QUANTITY` label and an outlined stepper `− 1 +` at the right | label `[948, 627, 1037, 641]`; stepper about `[1243, 615, 1393, 651]` (right edge faint) | intended | Matched (`quantity stepper`: Δx 0.4, Δy 0.3, Δw -0.1, Δh 0; `QUANTITY` ink height `16.0` vs target `15.9 CSS px` at 1440, Δ +0.1 px) |
| 22 | `ADD TO CART` button: cobalt fill, white uppercase text, arrow at the right | `[947, 672, 1393, 719]`; text and arrow `[1107, 688, 1372, 703]` | intended | Matched box and text (`add to cart`: Δx 0, Δy 0.2, Δw 0.4, Δh 0; text ink height `15.0` vs target `14.9 CSS px`, Δ +0.1 px); arrow painted ink (`29.9 × 11.3` vs `30.8 × 18.0` CSS px) moved to Unmatched (R2-2, user 2026-12-10) |
| 23 | `BUY IT NOW` button: outlined, uppercase | `[947, 731, 1393, 778]` | intended (Shopify dynamic checkout; see Unmatched if the platform button cannot take the outline style) | Matched (`buy it now`: Δx 0, Δy 0.1, Δw 0.4, Δh 0; text ink height `15.0` vs target `14.9 CSS px`, Δ +0.1 px; outlined style applied cleanly) |
| 24 | Header active state, the `2` cart badge, the left-gutter ruler | | noise | Ignored (noise) |
| 25 | Buy-column label ink heights (`SIZE`, `COLOR:`, `QUANTITY`) at 1440 (scaled by `1393/1312 = 1.0617`) | `SIZE` 14.9, `COLOR:` 14.9, `QUANTITY` 15.9 CSS px | intended (F4, section-scoped `cqi` type) | Matched via Chrome DevTools MCP canvas glyph metrics: `SIZE` `15.0` (Δ +0.1), `COLOR:` `15.0` (Δ +0.1), `QUANTITY` `16.0` (Δ +0.1) CSS px |
| 26 | Buy-column control text ink heights (size pill, `ADD TO CART`, `BUY IT NOW`) and Add to cart arrow at 1440 | pill 12.7, buttons 14.9 CSS px; arrow 30.8 × 18.0 CSS px | intended (F4, section-scoped `cqi` type) | Matched text via Chrome DevTools MCP: pill `13.0` (Δ +0.3), `ADD TO CART` `15.0` (Δ +0.1), `BUY IT NOW` `15.0` (Δ +0.1) CSS px; arrow painted ink (`29.9 × 11.3` vs `30.8 × 18.0` CSS px) moved to Unmatched (R2-2, user 2026-12-10) |

## Mobile direction (judged in the browser, not compared)

- Breadcrumb, title, colour subtitle, rating and price above the image.
- The image without the ring stage and its annotations; four thumbnails under it. The zoom icon comes with PD1b.
- Colour, size with Size Guide, Add to cart and Buy it now, full width.
- The mobile image drops the description and the quantity stepper. Read that as AI drift: keep both on mobile and propose their position at checkpoint 1.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 11 | `breadcrumb` `Δw -87.7`: direct product URL `/products/casual-knitted-shirt3` has no `collection` context, so the middle collection crumb omits (renders when opened from a collection). | Plan Bar (store data) |
| 12 | `title` `Δw 90.6`, `Δh 46.7`: dev store product title (`Casual Knitted Shirt3`) is longer than `AL-01 VECTOR` and wraps to two lines (masked). | Plan Bar (store data) |
| 14 | Rating row hidden on the dev store because `product.metafields.reviews.rating` and `rating_count` are unset; code renders the card's star markup and accessible label when metafields exist. | Plan Bar (accepted residue) |
| 15 | `price` `Δy 5.5`, `Δw 376.2`: 2-line dev store title plus hidden rating shifts y by +5.5 design px, and `<p class="product-main__price">` spans the column width (masked). | Plan Bar (store data) |
| 17–20 | Dev store option order is Size (2 values) then Color (10 values) rather than Color (4 values) then Size (3 values); `Size Guide →` hides when `size_guide_page` block setting is unset. | Plan Bar (accepted residue) |
| 22, 26 | Add to cart arrow painted ink measures `29.9 × 11.3` CSS px against `30.8 × 18.0` CSS px (the SVG viewport is `30.78 × 17.97`, but the shared `assets/icon-arrow-right.svg` path is flatter than the design's arrow). | User decision on review 2 (R2-2, 2026-12-10) |
| R2-4 | `test:layout` runtime findings from blocked Shopify requests in the reviewer's environment (0 geometry findings; implementer's environment exits 0 with 0 findings across 9 pages). | User decision on review 2 (R2-4, 2026-12-10) |
