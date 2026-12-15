# Detail inventory — OV2 Search drawer

Design input: `docs/design/inputs/overlay/search-overlay.png` (1440×1320 canvas). Panel on the canvas: `[849, 0, 1440, 1320]` (591 design px wide). Compared frame: the top of the panel, `[849, 0, 1440, 1000]`, because the tool's viewport is 1000 CSS px tall and the live drawer is viewport-high. Compare width: 1440 CSS px, so the scale is 1.0. 768 and 375 are captured as direction (full-width drawer).

The page behind the drawer (header, search results) is not compared.

Positions are design pixels, measured by script on the canvas (ink: mean RGB below 130; lines: below 246; cobalt: blue above 150 with red below 90). Boxes are `[x0, y0, x1, y1]`. Rows marked approximate come from low-contrast edges.

Confirmed by the user on: 2026-12-15 (at OV2 authorization).

## Split

- **Design:** panel width and geometry, the title row with the cobalt bar and the close icon, the rule under it, kicker and heading, the outlined search field with icon and clear button, the popular-searches list with cobalt arrows, the rules, the suggested-products header with `VIEW ALL →`, product rows (image, title, subtitle, price, arrow) with rules between them, and the tips band at the bottom.
- **Settings:** the popular search terms (a header setting, one term per line; blank hides the block). Kicker, heading and tips copy are locale keys (theme UI copy).
- **Store data:** the query, the predictive product results (images, titles, product type, prices). Masked in the overlay.
- **Noise:** the soft grey card backgrounds and the shadowed product images, the slight drift of the tips band's top rule.

## Desktop (fidelity target at 1440)

Evidence comes from [the report](report.md) and its [JSON](report.json) produced by `npm.cmd run fidelity -- docs/design/fidelity/OV2/spec.json`, plus Chrome DevTools MCP `evaluate_script`, `take_snapshot` and `take_screenshot`. Deltas are (x, y, width, height) in CSS pixels. Ticks record implementation checks only. User review remains open.

Local images include the [side comparison](w1440-side.jpg), [overlay](w1440-overlay.jpg), [diff](w1440-diff.jpg), [desktop browser](devtools-1440.jpg) and [mobile browser](devtools-375.jpg).

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Panel: right drawer, full height, paper background, dimmed page behind | `[849, 0, 1440, 1320]`, 591 wide | intended (scrim from `ui-dialog`) | [x] The report measures 591 × 1000. The desktop DevTools capture shows the right edge, paper panel and scrim. At 375 the mobile panel fills 375 × 812. |
| 2 | Title `SEARCH` with a cobalt bar before it | bar `[888, 38, 896, 70]`, title with bar `[888, 38, 1055, 72]` | intended; text a locale key | [x] Bar and text align in the top-left overlay. Title Δ (+0.5, 0, +0.3, +0.3). |
| 3 | Close icon at the top right | `[1375, 56, 1393, 74]` | intended (44×44 target) | [x] Icon aligns in the top-right overlay. The button box is listed below. |
| 4 | Rule under the title row, overshooting the content edges | y `104`, about x `883`–`1405` | intended | [x] The header starts at y 38 and measures 67 high including its rule. The side image shows the overshoot on both ends. |
| 5 | Kicker `FIND YOUR FRAME`, mono, small | `[890, 139, 1028, 150]` | intended; locale key | [x] Kicker Δ (−1.5, 0, +1.5, −0.2). |
| 6 | Heading `SEARCH THE COLLECTION` | `[889, 181, 1185, 199]` | intended; locale key | [x] Heading Δ (−0.5, −0.2, +0.2, −0.3). |
| 7 | Search field: outlined box (heavier border), search icon, query, clear `×` at the right | box `[888, 237, 1400, 318]`, icon `[910, 258, 944, 294]`, clear `[1365, 271, 1374, 280]` | intended; query is store data | [x] Field Δ (+0.5, −0.5, 0, 0). DevTools shows the search and clear icons and the dark focus outline. Clearing hid the clear button and product area. |
| 8 | `POPULAR SEARCHES` label, mono | `[890, 347, 1023, 357]` | intended; locale key | [x] Label starts at y 346.5 with height 10.8. See the text width below. |
| 9 | Popular terms, one per row, a cobalt `↗` at the right of each | terms at y `381`, `432`, `484` (first `[889, 381, 1018, 396]`), arrows at x `1374`–`1388` | intended; terms from the setting | [x] First term Δ (−0.5, −0.3, +0.2, +0.3). DevTools found the three default links with URL-encoded terms. The overlay shows the cobalt arrows. |
| 10 | Rule above the suggested products | y `540` | intended | [x] The rule above the products header coincides with the design in the overlay. DevTools measured the header start at y 540.9. |
| 11 | `SUGGESTED PRODUCTS` label and cobalt `VIEW ALL →` | label `[889, 571, 1068, 583]`, link `[1271, 567, 1354, 578]` | intended; locale keys, link to the full results | [x] Label Δ (−0.5, 0, +0.3, −0.4). The link starts within 0.8 of the target. See its box below. |
| 12 | Rule under the suggested-products header, overshooting | y `607`, about x `883`–`1405` | intended | [x] The products header is 67 high including its rule. The overlay shows the rule extending beyond both sides. |
| 13 | Product row: image left, title, subtitle (product type), price, cobalt `→` at the bottom right | image `[888, 629, 1075, 771]` (approximate), title `[1096, 643, 1251, 660]`, subtitle `[1097, 685, 1199, 700]`, price `[1097, 717, 1147, 737]`, arrow `[1372, 739, 1394, 751]` | intended; content is store data | [x] Image Δ (+0.5, −0.1, +0.5, −1.4). Title starts at panel x 247, y 642.9. DevTools shows a single image, title, price and arrow link in each row. See the data difference below. |
| 14 | Rules between product rows, three rows shown | y `786`, `959` (approximate), `1129` | intended; up to 3 results | [x] DevTools measured row starts at y 614.9, 786 and 957.1, each 171.1 high, and showed the final row above the tips after scrolling. |
| 15 | Tips band at the panel bottom: pale fill and top rule, `SEARCH TIPS / AXIS-LAYR` cobalt mono, two lines of copy (second lighter) | band top y `1202`, kicker `[891, 1228, 1122, 1240]`, lines `[890, 1259, 1186, 1275]` and `[890, 1288, 1198, 1303]` | intended; locale keys with the shop name | [x] DevTools measured y 881.4 and height 118.6 before and after scrolling at 1440. Both captures show the localized kicker, shop name and two lines on the bottom band. |
| 16 | Soft grey card backgrounds and shadows on the product images | product images | noise | [x] Excluded as confirmed noise. The component uses the live image with a quiet fill. |

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 3 | The close button measures 44 × 44 around the icon. Δ (−12.5, −13, +26, +26) against the icon box. | OV2 target size |
| 8 | The live mono label is 15.8 wider than the ink box. The overlay shows the full label. | OV2 font allowance |
| 11 | View all measures 86.3 × 44. Its target is 33 taller and starts 16.6 higher than the ink, with 3.3 extra width from the live text and arrow. | OV2 target size and font allowance |
| 7, 13–15 | The query is shirt, the first title is 60.8 wider, and the store returns apparel without product types. Prices, images and shop name follow store data. Some masked images were still loading in the immediate fidelity captures. Both DevTools captures were taken after all product images loaded. | OV2 store data and pinned tips decision |
