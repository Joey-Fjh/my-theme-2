# Detail inventory — PD4 Product page, FAQ, recommendations and optician endorsement

Batch PD4 covers the backlog items PD4 and PD5 (user, 2026-12-10: two batches for the rest of the product page).

Design input: `docs/design/inputs/product-desktop.png` (1440×2558 canvas), the band below the technical specifications. Compared frame: the FAQ section's frame, `.faq__frame`, between the frame lines `x 101` and `x 1412`, from the specifications' bottom rule `y 1626` to the FAQ bottom rule `y 1774`: `[101, 1626, 1412, 1774]`, `pad [14, 12]`. The recommendations and the endorsement below it are checked through measures; their deltas are relative to the frame. Compare width: 1440 CSS px. Mobile direction, not a pixel target: `docs/design/inputs/product-mobile/product-mobile.png`.

Positions are design pixels, measured by script (luminance below 140 for text, below 236 for rules, 150–238 for the faint card borders; coordinator, 2026-12-10). Boxes are `[x0, y0, x1, y1]`.

Live capture: `/products/casual-knitted-shirt3` on the dev store. The recommended products are store data (Shopify's `related` recommendations for the product) and are masked or measured as boxes only.

Scope (board topic "Product page PD4+PD5", user 2026-12-10): `faq` gains an optional heading that switches it to a split layout, with the FAQ page unchanged when the heading is blank. A new `product-recommendations` section is seeded by the current product, reuses `snippets/product-card.liquid` and the CT2 fetch pattern, and shows four cards in a grid on desktop and a scroll-snap row on mobile, CSS only. `optician-endorsement` is configured in `templates/product.json` without a section number.

Confirmed by the user on: 2026-12-10.

## Split (design-fidelity step 0)

| Part | Owner |
| --- | --- |
| Frame lines and rules, overshoots, the FAQ divider, row rules, type roles, the card grid and card borders | design |
| FAQ heading and questions, the recommendations heading, endorsement copy and portrait | settings (shipped with the design copy in `templates/product.json`; portrait blank) |
| Recommended products (image, name, colour, price, swatches) | store data |
| The heart icons (no wishlist in the theme), the mobile dots (ruler replaces dots in CR1), the left-gutter ruler | Unmatched by decision / noise |

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | FAQ band: frame lines continue (`x 101`, `x 1412`); bottom rule overshooting both | bottom rule `y 1774`, `x 91–1425` | intended | Matched at seven checked widths: all five bands have 0 px borders at 500/680 and 1 px at 700/768/900/1000/1440; overshoot visible in overlay. |
| 2 | `FAQ` heading, heavy italic uppercase | `[130, 1652, 196, 1678]` | intended (setting) | Origin delta x 0, delta y 0; delta width -2.3, delta height 12.1: line-box versus ink; see Unmatched. |
| 3 | Vertical hairline between heading and questions | `x 416`, `y 1652–1752` | intended | Matched: delta x -1.2, delta y -0.1, delta width -0.1, delta height 0.3 design px. |
| 4 | Three questions, sans regular, with faint rules between rows | questions `[467, 1653, 786, 1670]`, `[466, 1691, 693, 1704]`, `[468, 1728, 729, 1745]`; rules `y 1678`, `y 1716`, `x 466–1374` | intended (question blocks; answers collapsed) | Matched origin (`faq first question` Δx 0, Δy -1.1); rules by Chrome DevTools MCP at 1440: `y 1679.0`, `1717.0` (design `1678`, `1716`), question line tops `1650.1`, `1688.0`, `1726.0` (coordinator correction after review 1, 2026-12-10). First-question width Δ -10.9 in Unmatched. |
| 5 | `+` icon per row at the right | `[1349, 1651, 1366, 1744]` (rows `y 1651–1668`, `1689–1706`, `1728–1744`) | intended (existing `faq__icon`) | Matched first icon: delta x -0.6, delta y 1, delta width -1.1, delta height -1.1 design px. |
| 6 | `YOU MAY ALSO LIKE`, heavy italic uppercase | `[132, 1794, 433, 1816]` | intended (setting) | Origin and width match: delta x -0.9, delta y 0.8, delta width -0.4; line-box delta height 13.5, see Unmatched. |
| 7 | Previous and next arrows at the right | `[1318, 1801, 1327, 1819]`, `[1379, 1801, 1388, 1819]` | intended (CR1 carousel, shown when cards overflow) | Built in CR1 as 48×48 bare thin chevron arrows at the right end of the heading row on desktop and flanking the ruler on phone; hidden when all cards fit. |
| 8 | Four cards with faint borders, white fill | `[119, 1842, 424, 2087]`, about `[450, 1842, 737, 2087]`, `[757, 1842, 1065, 2087]`, `[1092, 1842, 1396, 2087]`; built as four equal columns (the drawn widths 287–308 are AI drift) | intended (grid); card contents store data | Matched first card delta x -1, delta y -1.3, delta width -1.6, delta height 0; grid delta x -1, delta y -1.3, delta width -0.1, delta height 0. Two results are store data. |
| 9 | Card content: image, name (sans medium uppercase), colour (light), price (medium), three swatches | card 1 text rows `[147, 1978, 241, 1991]`, `[147, 1999, 285, 2011]`, `[147, 2023, 190, 2037]`, swatches `[146, 2055, 230, 2072]` | intended (`product-card` with rating, badge and details link off) | Partial: cards render product title, price and image; this dev product supplies no swatches, so populated swatches remain unverified. |
| 10 | Heart icon at each card's top right | | Unmatched by decision (no wishlist) | Unmatched by decision; see table below. |
| 11 | Optician endorsement panel: portrait left, kicker `OPTICIAN ENDORSEMENT` (no number), quote, body, author and role, corner screws, cobalt glow | panel about `[105, 2114, 1405, 2355]` | intended (existing `optician-endorsement`, OE1; configuration) | Top position delta y 0.6; OE1 panel width delta  11.7 and height delta  132.9 with no portrait; see Unmatched. |
| 12 | The left-gutter ruler | | noise | Ignored (noise). |

## Mobile direction (judged in the browser, not compared)

- FAQ: the heading above the questions, full width, no divider.
- Recommendations: heading, then a row of cards about two across that scrolls sideways (the drawn dots are Unmatched by decision).
- Endorsement: as on the homepage at mobile (OE1).

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 7 | Shown in CR1 when recommendations overflow; hidden when four or fewer cards fit on desktop. | User (CR1, 2026-12-31; originally deferred as grid in PD4+PD5, 2026-12-10) |
| 10 | The theme has no wishlist. | User (as in CO1) |
| 2, 6 | The measured heading elements include CSS line boxes; the raster target measures ink, leaving height differences of 12.1 and 13.5 design px. | Measured residue; user review pending |
| 4 | First question width differs by -10.9 design px: the live sans renders the question narrower than the raster; origin, height and the row rules are within 3 px. | Plan Bar (text ink residue) |
| 9 | Swatches cannot be evaluated with the two products currently returned. | Store data |
| 11 | The existing OE1 text-only panel is wider by 11.7 and taller by 132.9 design px than the drawn panel; its geometry is outside this batch and portrait is unset. | Existing section and merchant content; user review pending |
