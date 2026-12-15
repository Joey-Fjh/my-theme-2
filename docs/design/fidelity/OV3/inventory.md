# Detail inventory — OV3 Product quick view

Design input: `docs/design/inputs/overlay/quick-view.png` (1448×1086 canvas). Compared frame: the modal panel `[217, 85, 1231, 1007]` (1014 × 922 design px). Compare width: 1440 CSS px; the live panel is the `ui-dialog` modal at about 101.4rem wide, so the scale is about 1.0. 768 and 375 are captured as direction (no mobile design).

The page behind the modal (header, homepage) is not compared.

Positions are design pixels, measured by script on the canvas (ink: mean RGB below 130; lines: below 246; cobalt: blue above 150 with red below 90). Boxes are `[x0, y0, x1, y1]`. Rows marked approximate come from low-contrast edges.

Confirmed by the user on: 2026-12-15 (at OV3 authorization).

## Split

- **Design:** panel geometry, corner crosshairs, the gallery (main image, arrows, thumbnail row with the active outline), the vertical divider, the buy column (title, subtitle, rating, price, rule, option labels, swatches, size buttons, add to cart, secondary button), the rules, the four-item service strip with dividers, the tab row with the cobalt underline, the tab panel copy.
- **Settings:** the service strip's four icons and labels (new theme settings, the design's four as defaults; blank labels hide items, all blank hides the strip).
- **Store data:** media, title, colour subtitle, rating (`reviews` metafields), price, options and values, description, the Fit & size and Material metafields. Masked in the overlay where the dev store differs.
- **Out of scope (user, 2026-12-15):** `ADD TO WISHLIST` and the `REVIEWS (126)` tab: no wishlist feature or reviews app is approved. The secondary button slot holds `VIEW FULL DETAILS` (a link to the product page) instead.
- **Noise:** the rounded panel corners, the reflection under the frames, the soft image backgrounds.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Panel: centred modal, paper background, dimmed page behind | `[217, 85, 1231, 1007]` | intended (scrim from `ui-dialog`) | [x] Side and overlay show the centred paper panel and scrim. Report frame 1014 × 922, with no overflow. |
| 2 | Corner crosshair at the top left; small crosshair marks at the gallery's top right and the column's top right | `[241, 105, 261, 125]`; marks near `(797, 151)` and `(1198, 151)` | intended | [x] Overlay shows all marks at the top left, media corners and right edge. The divider meets the top-right gallery mark. |
| 3 | Close icon at the top right | `[1187, 105, 1206, 124]` | intended (44×44 target) | [x] Overlay centres the close glyph on the design. The larger target is recorded below. |
| 4 | Main image, light background | `[249, 151, 786, 578]` (approximate) | intended; media is store data | [x] Main media Δ(0, 0, 0, 0). Contained store photograph on the muted frame. |
| 5 | Previous and next arrows: white circles with chevrons on the image's sides | chevrons `[275, 369, 283, 382]` and `[753, 369, 761, 382]`, circles about 36 across | intended; hidden with one media | [x] No arrows on Black Leather Bag. Chrome DevTools on Casual Knitted Shirt3 showed both named arrow buttons and previous/next wrap. |
| 6 | Thumbnail row of four, the active one outlined in cobalt | row `[249, 591, 786, 693]`, active `[250, 591, 376, 693]` | intended; media is store data | [x] Thumbnails Δ(0, 0, 0, 0). Overlay shows the cobalt rectangle. DevTools verified aria-current follows selection. |
| 7 | Vertical divider between gallery and buy column | x about `797`, y `141`–`693` | intended | [x] Overlay places the divider on the gallery edge through the thumbnail baseline. |
| 8 | Title `AL-01 VECTOR`, heavy | `[837, 157, 1117, 186]` | intended; store data | [x] Uppercase heading. Title Δ(2, 0, 20.8, 1.4). See text exception below. |
| 9 | Colour subtitle `Crystal Clear` | `[840, 201, 974, 221]` | intended; store data (selected colour) | [x] Hidden on the first card. DevTools verified Brown, Black and Silver subtitle changes on Casual Knitted Shirt3. |
| 10 | Rating: five stars (last half) and `4.8 (126)` | `[840, 239, 1076, 260]` | intended (review metafields; hidden without data) | [x] Hidden in the dev-store DOM. Liquid checks both reviews fields, uses filled stars up to the integer rating and exposes the score and count. |
| 11 | Price `$420`, bold, large | `[840, 276, 933, 310]` | intended; store data | [x] The side image shows the formatted bold price. Shared picker targets data-product-price. |
| 12 | Rule under the price | y `333`, x `838`–`1197` | intended | [x] The side image shows the full buy-column rule after the available header fields. |
| 13 | `COLOR: Crystal Clear` label, mono | `[839, 351, 1035, 366]` | intended; label a locale key or the option name, value store data | [x] DevTools shows COLOR and the selected name. Switching to Silver updates both the legend and subtitle. |
| 14 | Colour swatches, round, the selected one ringed in cobalt | `[840, 381, 1050, 419]`, four about 39 across | intended; store data | [x] DevTools shows labelled colour radios. The current circle has an accent ring and unavailable values are marked. |
| 15 | `SIZE: Standard` label | `[840, 445, 980, 459]` | intended | [x] DevTools shows SIZE and the selected value on the shirt. XS to S changes the associated variant. |
| 16 | Size buttons: outlined, the selected one cobalt fill with white text | `[839, 479, 1197, 522]`, selected `[956, 479, 1079, 522]` | intended; values store data | [x] Outlined pills, active accent fill and an accessible radio group on the shirt. DevTools measured 44 px label height. |
| 17 | Add to cart: cobalt, full column width, label and `→` | `[839, 552, 1198, 605]` | intended | [x] Add to cart Δ(0, 0, 1, 0). The overlay aligns the cobalt button and arrow. |
| 18 | Secondary outlined button, full column width (design: wishlist; built: `VIEW FULL DETAILS`) | `[839, 623, 1199, 677]` | intended (content changed by scope) | [x] Full details Δ(0, 0, 0, 0). Outlined link occupies the secondary slot. |
| 19 | Rule above the service strip | y `728`, x `249`–`1199` | intended | [x] The top strip rule coincides in the overlay. DevTools measured the strip starting at panel y 643. |
| 20 | Service strip: four items, icon above label, vertical dividers between | icons y about `740`–`775`, labels y about `782`–`800`, first item `[310, 747, 422, 800]` | intended; items from theme settings | [x] First item Δ(1.6, 0, −0.5, 0.7). Side shows all four defaults, icons above labels and dividers. Model is the service-strip shipping substitute. |
| 21 | Rule under the service strip | y about `823`, x `249`–`1199` | intended | [x] The lower rule meets the tab row on the overlay. |
| 22 | Tab row: mono labels, the active one cobalt with a cobalt underline; a rule under the row | first label `[300, 849, 381, 863]`, underline `[257, 885, 428, 888]`, rule y about `886` | intended; tabs by data (Details always; Fit & size and Material when their metafields are set); Reviews out of scope | [x] First tab Δ(0.5, −0.5, 3, 1.4). Overlay aligns the accent underline and row rule. DevTools found Details only, without tab roles. |
| 23 | Tab panel copy | `[281, 910, 1165, 955]` | intended; store data (description or metafield) | [x] Panel copy Δ(0, −0.3, 2, 0.2). Description matches Black Leather Bag in the dev store. |
| 24 | Rounded panel corners, the reflection under the frames | panel, image | noise | [x] Classified as noise. The diff shows square shell corners, with no simulated product reflection. |

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 3 | The 44 × 44 close target exceeds the raster glyph box by 25 px on each axis. The graphic stays centred. | OV3 target size |
| 4–6 | The first product has a single apparel photograph. The multi-image sequence and arrows are available on the shirt. | Store media |
| 8 | The longer product name uses the compact heading treatment. Its measured width is 20.8 px wider than AL-01 VECTOR. | Store title and font |
| 9–12 | The first card has no colour or review data. Without those rows the price and its rule move up. The price comes from the store. | Store data |
| 13–16 | The first card has a default variant only. The shirt has size before colour, with apparel sizes and a different swatch count. | Store options |
| 18 | View full details replaces the wishlist action. | Approved scope A |
| 20 | The strip keeps four equal columns: its dividers sit at x 268, 506 and 744 against the design's 262, 514 and 762 (Δ +6, −8, −18 CSS px, Review 1). The design's columns are uneven (about 230, 252, 248 and 220 px), read as AI drift, as for the product-page strip in PD2. | User, 2026-12-15 (Review 1 F1) |
| 22 | The live font makes Details 3 px wider. Neither optional metafield is present. Reviews is excluded. | Font, store data and scope A |
| 23 | The description is merchant copy and wraps at different words. | Store data |

Evidence comes from [the locked run](report.md) with `npm.cmd run fidelity -- docs/design/fidelity/OV3/spec.json`, [side](w1440-side.jpg), [overlay](w1440-overlay.jpg), [diff](w1440-diff.jpg) and Chrome DevTools MCP. Deltas are x, y, width and height in CSS pixels relative to the panel. The [768](w768-live.jpg) and [375](w375-live.jpg) captures show the stacked gallery. The narrow view shows the two-column strip. Checkmarks record implementation evidence only. User review is pending.
