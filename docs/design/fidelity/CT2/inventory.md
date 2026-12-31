# Detail inventory — CT2 cart recommendations

Design input: `docs/design/inputs/cart-desktop.png` (1440×2160 canvas). Compared frame: the "You may also like" frame, `[93, 1280, 1427, 1837]`. Compare width: 1440 CSS px (the frame maps to the live section frame, scale about 1.045, as in CT1).

Positions are design pixels, measured by script (luminance below 110 for text, below 238–248 for the faint lines, cobalt where blue > 150 and red, green < 110). Boxes are `[x0, y0, x1, y1]`.

Live capture: the CT1 URL (`/cart/add?id[]=…&id[]=…&return_to=/cart`) seeds two lines, so the section fetches `related` recommendations for the first line's product. Card images, titles, subtitles, ratings, prices and swatches are store data and masked.

The design shows no mobile recommendations (`cart-mobile/cart-mobile.png` ends at the service strip). Mobile follows the homepage featured cards' mobile layout; the user judges it in the browser.

Confirmed by the user on: 2026-12-03.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Section frame: 1 px light lines on all four sides, crosshairs at the corners | left `x 93`, right `x 1426`, top `y 1280`, bottom `y 1837` | intended || Matched (`w1440-overlay.jpg`): `.cart-recommendations__frame` 1 px border, four corner crosshairs; frame 1393×584 CSS px |
| 2 | Gap between the service strip and the frame | strip bottom `y 1247`, frame top `y 1280` (33) | intended || Matched (`w1440-side.jpg`): `padding_top` 36 (design 33 × 1.045 ≈ 34.5) |
| 3 | Heading slashes: cobalt `//` | `[125, 1308, 143, 1327]` | intended || Matched (`report.md`): Δx `−0.1`, Δy `−1.6`, Δw `−0.4`, Δh `4.1` (line box) |
| 4 | Heading `YOU MAY ALSO LIKE`: italic uppercase sans, open tracking | `[159, 1309, 415, 1327]` | Matched (`report.md`, live ink probe): ink right end ≈ 415 vs design 415; box Δx `−0.5`, Δy `−2.7`, Δw `3.1` (includes trailing tracking), Δh `5.1` (line box); italic, uppercase |
| 5 | `VIEW ALL →`: small uppercase and arrow, right aligned | `[1291, 1314, 1396, 1324]` | Matched (live ink probe, design px): text 1289.7–1359.2 vs 1291–1360, arrow 1377.1–1395.1 vs 1379–1396 (width only; height is Unmatched); box Δy `−9.8` / Δh `17.4` from the 24 px hit area (padding with matching negative margin, as CT1); accessible name "View all products" |
| 6 | Grid of four cards, equal width | `[113, 1354, 1408, 1811]`; cards at `x 113–433`, `444–757`, `768–1080`, `1092–1408` (about 316 wide, 11 gap) | Matched (`report.md`): grid Δx `0.9`, Δy `0.9`, Δw `−1.9`, Δh `−0.7`; last card Δw `−1`; first card Δw `−5.2` is accepted residue (see Unmatched) |
| 7 | Card frame: 1 px light border, `+` crosshairs at the corners (doubled where cards meet) | each card `y 1354–1811` | Matched (`w1440-overlay.jpg`): 1 px card border; four `+` marks per card from the section (`.cart-recommendations__card-mark`), doubled where cards meet |
| 8 | Heart icon, top right of each card | card 1 `[385, 1379, 406, 1397]` | Unmatched by decision (user, 2026-12-03: no heart) | Unmatched by decision (user, 2026-12-03) |
| 9 | Product image centred on a light ground | about `y 1370–1560` | intended (store image; masked) || Matched in position (`w1440-overlay.jpg`; masked). The first captures showed no image because the lazy images had not loaded; a browser probe at 1440 showed all four loaded (`complete`, natural width 294), and the final capture includes them |
| 10 | Title: uppercase, open tracking | card 1 `[139, 1592, 256, 1606]` | intended (store data; masked; homepage card style) || Matched in position (`w1440-overlay.jpg`; masked): title baseline on the design row |
| 11 | Subtitle (colour) | card 1 `[140, 1622, 219, 1635]` | intended (store data; masked) || Implemented (masked); this dev store's products have no colour option or type, so no subtitle renders |
| 12 | Rating stars and count | card 1 `[140, 1654, 293, 1666]` | intended when the product has rating metafields, as on the homepage card (masked) || Implemented as on the homepage card (masked); no rating metafields on this dev store |
| 13 | Price, right aligned | card 1 `[364, 1660, 410, 1677]` | intended (store data; masked) || Matched (`w1440-overlay.jpg`; masked): right-aligned on the rating row |
| 14 | Colour swatches | card 1 `[141, 1690, 246, 1713]` | intended when the product has colour swatches, clickable as on the homepage card (masked) | Implemented as on the homepage card (masked); `report.md` after PC2: diff `0.0184` unchanged |
| 15 | `ADD TO CART →` outlined button | card 1 `[139, 1738, 412, 1783]` | Unmatched by decision (user, 2026-12-03: the homepage card's details link stands in its place) | Unmatched by decision (user, 2026-12-03); `VIEW DETAILS →` sits on the button row |
| 16 | Space under the cards to the frame bottom | `y 1811–1837` | intended || Matched (`report.md`): cards Δh `−0.7`, frame bottom on the design line |

## Not in the design (from the split)

- Seed: the first cart line's product. With an empty cart, the section's `product` setting; with that unset, the section hides. Removing the last line refetches with the setting's product, or hides (user, 2026-12-03).
- Intent `related`, four products (user, 2026-12-03).
- Shopify returns nothing (new store, no data, all related products already in the cart): the section hides on the storefront. In the theme editor it shows the frame, heading and view-all link with a one-line hint (locale key) in place of the cards (user, 2026-12-03, browser pass).
- Loading: on first load nothing is visible until the fetch returns (below the fold). On a seed change the previous cards stay until the new response arrives (user, 2026-12-03). Timeout, error, or a response without the content region hide the section.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 8 | The heart (favorites) is not an approved capability | user, 2026-12-03 |
| 15 | Add to cart on cards is not approved; the homepage card's details link is used | user, 2026-12-03 |
| 5 | View all arrow ink about 17.2 × 6.7 design px vs the design's 19.2 × 11.5: the shared `assets/icon-arrow-right.svg` (also used by the cart's Continue shopping link) has a flatter head, and scaling it to the design height would make it about 29 px wide | user, 2026-12-03 (option A, after Verifier correction review) |
| 6 | First card 5.2 design px narrower than its design box: four equal columns replace the design's uneven card widths (313–320, noise), beyond the plan's ±3 px box target | coordinator, from the confirmed inventory (uneven widths are noise); Verifier review 1 |
