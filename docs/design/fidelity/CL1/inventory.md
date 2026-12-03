# Detail inventory — CL1 collection list page

Design input: `docs/design/inputs/collections-desktop.png` (1440×2160 canvas). Compared frame: the banner top (the header rule) to the service strip's top rule, `[88, 68, 1419, 1744]`: banner, card grid and pagination. The service strip (`y 1744–1893`) is a separate section, checked by measures; the footer is shared and done. Mobile direction, not a pixel target: `docs/design/inputs/collections-mobile/collections-mobile.png`.

Positions are design pixels, measured by script (luminance below 110 for text, below 244 for the faint lines, cobalt where blue > 150 and red, green < 110). Boxes are `[x0, y0, x1, y1]`.

Live capture: `/collections` on the dev store, which has 12 collections, so six per page gives two pages and the pagination shows. Collection titles, images and descriptions are store data and masked; the banner image is a section setting and masked.

Confirmed by the user on: 2026-12-03.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Banner frame: 1 px light lines left and right, bottom rule; top is the header rule; crosshairs at the corners | `[88, 68, 1419, 547]` | intended | ✓ Part 1: banner Δ `0, 0, 0, 0`; overlay confirms 1 px side/bottom rules and corner crosshairs |
| 2 | Banner divider: 1 px vertical line between copy and image, with a crosshair where it meets the bottom rule | `x 655`, `y 68–547` | intended | ✓ Part 1: divider at `42.6cqi` (`x 655`) with top/bottom crosshairs on overlay |
| 3 | Label: two mono uppercase lines, open tracking | `[133, 110, 357, 123]`, `[132, 136, 368, 149]` | intended (section setting, default from locale) | ✓ Part 1: banner label Δ `0, -0.1, +5.8, +3.2` (line-box; ink aligned on overlay) |
| 4 | Short ink dash under the label | `[133, 175, 165, 177]` | intended | ✓ Part 1: banner dash Δ `0, +0.1, 0, -0.1` |
| 5 | Title `ALL COLLECTIONS`: very large heavy italic sans, uppercase | ink `[128, 224, 639, 271]` (cap about 47) | intended (section setting, default from locale) | ✓ Ink scan (`w1440-live.jpg` vs `w1440-design.jpg`, lum < 110, scale 1.0594): design `[51, 164, 584, 211]` vs live `[51, 164, 583, 210]`, Δ `[0.0, 0.0, -0.9, -0.9]` design px |
| 6 | Subtitle: light italic uppercase sans, two lines | ink `[130, 298, 602, 329]`, `[130, 348, 639, 378]` | intended (section setting, default from locale) | Unmatched (see Unmatched table): capital ink `EXPLORE THE AXIS` and `LAYR` within `0.94` design px (`y 241–271` vs `242–271`), but Inter `/` solidus descender extends line 1 height `+3.78` design px (`y 240–275` vs `241–272`), and line 2 advance width is `-8.5` design px |
| 7 | CTA: outlined square button, uppercase label and arrow | box `[129, 440, 519, 493]` (390 × 53) | intended (label and link settings; hidden without a link) | ✓ Banner CTA Δ `0, +0.6, +0.6, 0`; hides when `cta_url` blank |
| 8 | Banner image fills the right panel | `[655, 69, 1419, 546]` | intended: section setting (masked); placeholder when unset | ✓ `.listing-hero__media` fills right panel; verified in browser: empty on storefront (`heroImg: false`, `heroArc: true`, `heroCrosshairs: 8`), placeholder in `request.design_mode` |
| 9 | Cobalt arc on the upper left of the image, drawn over it | ink about `[676, 99, 903, 310]` | intended (the Hero's arc) | ✓ Cobalt arc overlays right panel, curve matches on `w1440-overlay.jpg`; clear of copy at 375, 440, 768 |
| 10 | Two `+` crosshairs on the image panel | about `(647, 145)` and `(1366, 349)` | intended as decoration | ✓ Two decorative crosshairs over media panel on `w1440-overlay.jpg`; clear of copy at 375, 440, 768 |
| 11 | Annotation top right: `MODEL / FRAME / LENS` mono labels and values, a dash below | `[1286, 107, 1393, 159]`, dash `[1286, 182, 1327, 184]` | intended (text settings; a row with no value hides) | ✓ 2-column CSS grid (labels col 1, values left-aligned col 2); ink design `[1262, 41, 1373, 95]` vs live `[1262, 41, 1365, 95]` (Δ `[0.0, 0.0, -7.6, 0.0]` design px); dash live `40 × 2` design px (`Δy 0.0`); row hides when value blank |
| 12 | Gap between banner and grid | `y 547–578` | intended | ✓ `margin-block-start: 2.329cqi` (31 design px); first card Δy `0` |
| 13 | Grid: two columns of cards with 1 px light borders and `+` crosshairs at every card corner (doubled where cards meet) | columns `x 88–746`, `759–1419` (gap 13); rows `y 578–928`, `945–1286`, `1303–1651` (gap 17) | intended | ✓ First card Δ `0, 0, +1, -2`; second card Δ `+1, 0, -1, -2`; last card Δ `+1, +0.4, -1, +0.1`; 4 corner crosshairs per card |
| 14 | Card index `01 /` in cobalt, then the title in ink, bold uppercase sans | `[130, 600, 326, 624]` | index intended (page offset); title store data (masked) | ✓ First card index Δ `-0.1, 0, +0.4, +3.1`; page 1 renders `01 /`–`06 /`, page 2 renders `07 /`–`12 /` from `paginate.current_offset` |
| 15 | Card image centred, no frame | card 1 about `[185, 668, 670, 794]` | intended (store image; masked) | ✓ Centred `fit: 'contain'`; fallback `collection.image` → first product image → placeholder (`hasImg: true` across all 12 dev-store collections) |
| 16 | One-line description, regular sans | `[135, 823, 577, 841]` | intended (store data as plain text; masked); hidden when blank | ✓ Plain text `strip_html`, single-line ellipsis on desktop, 2-line clamp on mobile; verified on page 1 & 2 (`hasDesc: false` on blank collections, `true` on populated collections) |
| 17 | Short ink dash under the description | `[136, 861, 164, 862]` | intended | ✓ First card dash Δ `0, -0.1, 0, +0.5` |
| 18 | `EXPLORE →`: uppercase label and arrow | `[138, 886, 283, 901]` (label `138–226`, arrow `254–283`) | intended (locale key) | ✓ Regular weight (`400`), tighter tracking (`+0.025em`); label ink design `[61, 856, 152, 871]` (`91×15`) vs live `[60, 855, 150, 869]` (`90×14`), Δ `[-0.9, -0.9, -1.9, -1.9]` (`dw -0.9, dh -0.9` design px); single stretched link per card with `Explore <Title>` accessible name; `44px` height at 375 |
| 19 | Pagination: chevrons and page numbers in one centred row; current page a cobalt square with a white number | prev `[581, 1687, 591, 1706]`, current `[647, 1670, 705, 1719]`, page 2 `[751, 1687, 762, 1705]`, next `[916, 1686, 926, 1706]` | intended; the page count is store data (the design shows three, the store two) | ✓ `pagination current` Δ `+13, +0.5, +0.3, -0.3` (x-offset from 2 vs 3 pages in Unmatched); `aria-current="page"`, visually hidden `Previous`/`Next` labels, `44×44` tap targets; mobile window (`pages >= 5`) keeps both arrows + current + first/last within `272px` at `320px` and `375px` with zero clipping (`2/6/12` pages verified) |
| 20 | Service strip: top and bottom rules with end crosshairs | `y 1744`, `y 1892` | intended (existing section) | ✓ Compact layout renders top and bottom overhanging rules with 4 end crosshairs; blocks render in compact mode only with a non-blank title (no nameless links); homepage SS1 re-run unchanged (`diff 0.0604`, columns `0.0 px` drift) |
| 21 | Strip lead label `DESIGNED TO FIT YOUR LIFE`, mono uppercase | `[119, 1806, 464, 1823]` | intended (new optional setting) | ✓ `strip lead` Δ `0, 0, -17.8, +7.7` (exact x/y origin; Roboto Mono width in Unmatched) |
| 22 | Four items: icon above a two-line mono uppercase title, no description, centred; short dividers between | items `[551, 1775, 627, 1858]`, `[758, 1763, 885, 1858]`, `[1016, 1763, 1109, 1858]`, `[1258, 1765, 1339, 1858]`; dividers `x 693`, `946`, `1176` | intended (new compact layout setting) | ✓ Verified in browser (`stripTitles`: 4 titles, `stripDescs: 0`) and on `w1440-live.jpg` / `w375-live.jpg` (lead above 4 items in one row on mobile) |

## Not in the design (from the split)

- No collections: the banner stays and the grid area shows a short empty message (new locale key), as my-theme-1 does.
- A collection with no image uses its first product's image, then a placeholder (my-theme-1 `collection-card`).
- One page: no pagination.
- Collections per page is a setting (default 6; the design's 2 × 3).

## Mobile direction (`collections-mobile/collections-mobile.png`)

- Follow: the banner text stacked over the image on the right, no CTA and no annotation; the two-column card grid with crosshairs; pagination; the strip's lead label above four items in one row.
- Fixes: tap targets of 44 px for pagination and `EXPLORE`; the card description may wrap to two lines.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 6 | Subtitle line 1 `/` solidus descender adds `+3.78` design px to line 1 ink height (`y 240–275` vs design `241–272`, while capital ink `EXPLORE THE AXIS` and `LAYR` are within `0.94` design px); line 2 right edge (`-8.5` design px) is Inter Light Italic advance width vs. AI raster for `EYEWEAR UNIVERSE.` (top, bottom, and left ink within `0.9` design px) | user, 2026-12-04 (browser pass) |
| 19 | `pagination current` horizontal offset (`+13` design px): dev store has 2 pages (12 collections ÷ 6) vs. the design's 3 pages; vertical alignment and box size match within ±0.5 design px | user, 2026-12-04 (browser pass) |
| 21 | `strip lead` box width (`-17.8` design px): Roboto Mono glyph advance width differs from the AI raster for `DESIGNED TO FIT YOUR LIFE`; x and y origin match (`0, 0`) | user, 2026-12-04 (browser pass) |
