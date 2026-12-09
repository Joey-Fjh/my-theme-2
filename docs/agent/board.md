# Work Board

The board is where work is discussed, researched and planned before it becomes a plan. Each topic carries its evidence, options and current leaning, and a status line (`discussing` or `awaiting user`, with the dates it was opened and last updated). When the user decides, the topic leaves the board in that change: into a plan in `docs/agent/context.md`, one line in `docs/agent/backlog.md`, a line under Pending migration, or deletion. Recording a plan does not authorize implementation. Project identity, scope, and overall status belong in `docs/project.md`; completed execution history belongs in Git.

Last updated: 2026-12-09.

## Topics

### Product page

Status: awaiting user · Opened: 2026-12-03 · Updated: 2026-12-08

Design input: `docs/design/inputs/product-desktop.png` (1440 × 2558) and `product-mobile/product-mobile.png` (direction). Today `templates/product.json` holds only `sections/product.liquid` (title, price, variant picker, quantity, buy buttons, description blocks; the section also has `collapsible_tab`, vendor, inventory and custom Liquid blocks). The user uploaded 24 more inputs on the same day (collection, collection list, search, about, contact, FAQ, blog, article, password, menu, and four overlays). Order changed (user, 2026-12-07): the simpler pages go first (CL1, FQ1, then PW1 the password page); this topic waits until they are done. Order after PW1 (user, 2026-12-08): about, contact, blog, article, search (all done), collection, then this topic; the gift card fits in anywhere (lines on `docs/agent/backlog.md`).

Split, top to bottom:

1. Main product: a gallery on the homepage ring (cobalt arcs, crosshairs, spec annotations top right and bottom left, a width readout), four thumbnails; the buy column with breadcrumb, title, colour subtitle, rating, price, description, colour swatches, size buttons with a Size Guide link, quantity, Add to cart and Buy it now. Mobile: title and price above the image, a zoom icon.
2. Service strip with a second line per item (Virtual try-on, Prescription ready, Global shipping, Easy returns): the existing `service-strip` section, configured in the template.
3. Product story: heading, tagline, copy, and a four-image mosaic.
4. Technical specifications: a label and value table, and front and side drawings with dimension lines (close to 02 Frame Geometry's drawing).
5. FAQ: questions in an accordion (the existing `accordion` snippet).
6. You may also like: four cards with arrows (a carousel); mobile shows two with dots. Close to CT2 with the product as its seed.
7. Optician endorsement: the existing section.
8. Footer: shared, done.

Capabilities the design shows that need a decision in their batch: virtual try-on and favorites (not approved so far), the Size Guide target, the mobile zoom, the carousel (backlog: "Defer carousel"), and ratings (the card's review-metafield rule applies).

**Decided (user, 2026-12-03): the data map below.** References: my-theme-1 for implementation, Horizon for organization, Shopify Dev MCP for platform facts. Shopify Dev MCP (Dynamic data sources, checked 2026-12-03): a section on the product template exposes the product's attributes and metafields as dynamic sources to its own settings and its blocks' settings, so the settings in this map can each be connected to a product metafield in the editor, and nothing in the theme names a metafield except the `metafield_text` row and the ratings. `product_option_value.swatch` gives the colour or image for swatches; this theme's `snippets/product-variant-picker.liquid` already renders it.

**Decision now: PD1 scope.** Today `snippets/product-gallery.liquid` is a plain grid of media with no stage or thumbnails, and the theme has no dialog or lightbox module. my-theme-1 has them: `product-gallery-thumbnails.liquid` and `product-gallery.js` (stage, thumbnails, jump to the variant's image), `ui-dialog.liquid` with `dialog-root.js`, and `image-lightbox.liquid` with `image-lightbox.js`.

- A. Two batches. **PD1a** (about 1.5 days): port the thumbnail gallery, draw the ring stage and annotations, and rebuild the buy column to the design (breadcrumb, title, colour subtitle, rating, price, description, swatches, size buttons, quantity, Add to cart, Buy it now); Size Guide links to the chosen page and hides when unset. **PD1b** (half a day to a day): port the dialog and the lightbox, so Size Guide opens in a dialog and the mobile zoom icon opens the lightbox. **Leaning:** PD1a alone gives a working page in the new look, and each review stays small.
- B. One batch with everything (about 2–2.5 days): one review cycle, but the largest diff so far.

Either way, my-theme-1 product blocks the design does not show (share, payment icons, pickup availability, selling plans, magnifier, callout) stay out; each would need its own decision.

The data map: my-theme-1's product template mixes sources: the `product` object for the buy area, section blocks with plain settings per template (`collapsible_tab`, `callout`, `icon_with_text_group`, `formula-details` attributes), a row block that names a metafield key (`product-comparison-table` `metafield_text`, for example `custom.ingredients`), a `product` setting on a block (`feature-tabs`), the review metafields for ratings, and a `product-recommendations` section (`related` or `complementary`, limit). Proposed map:

| Part | Source | my-theme-1 pattern |
| --- | --- | --- |
| 1 Buy column | `product`: title, price, media, options with swatches, description; colour subtitle from the variant colour (as the card); rating from `reviews.rating` and `reviews.rating_count` (`DESIGN.md`) | `product.liquid` blocks |
| 1 Gallery annotations | Fixed rows from the product (title, current colour) plus short text settings for the rest; a row with no value hides | `callout` block settings |
| 1 Size Guide | A page chosen in a block setting, opened in a dialog; hidden when unset | `ui-dialog` |
| 1 Mobile zoom | Port the lightbox | `image-lightbox`, `image-magnifier` |
| 2 Service strip | Section blocks | existing section |
| 3 Product story | Section settings (heading, tagline, copy, four images) | `editorial-collage` |
| 4 Specifications | Row blocks, each a label with either plain text or a metafield key; the drawing's dimensions as settings | `metafield_text` row |
| 5 FAQ | Question blocks (question, rich-text answer) | `collapsible_tab` |
| 6 Recommendations | `routes.product_recommendations_url` with the product as seed, `related` or `complementary` as a setting | `product-recommendations` (and CT2) |

Per-product differences beyond the metafield rows come from alternate product templates, as in my-theme-1.

Overlays and menus are built in my-theme-1 and are ported, not designed from nothing: `overlay-group.json` (a `custom.overlay` section group rendered in `layout/theme.liquid`) with `cart-overlay`, `search-overlay` and `newsletter-overlay`; quick view (`product-quick-view` from the card); `header-dropdown-super-menu` and `header-mobile-menu-drawer` for the menus. Each is its own batch after the pages, against `overlay/*.png` and `menu-*.png`.

Proposed batches after the decision (estimates for build, review and browser pass):

| Batch | Parts | Estimate |
| --- | --- | --- |
| PD1 | 1, the main product (largest; may split into gallery and buy column) | 1–1.5 days |
| PD2 | 2 and 3, service strip config and product story | half a day |
| PD3 | 4, technical specifications | half a day |
| PD4 | 5 and 7, FAQ and endorsement in the template | 3–4 h |
| PD5 | 6, recommendations (grid or carousel) | 3–4 h |

Payoff: PD1 alone makes the page buyable in the new look; PD2–PD5 bring the rest of the design.

## Pending migration

None. The seven lines approved on 2026-12-03 moved to their targets in HM1.

## Deferred ideas

- Shopify's `{% partial %}` tag (Liquid July '26 developer preview, 2026-07-21) for the search and collection grid, count and filter regions, once it leaves preview: today it needs a preview development store and adds `@shopify/partial-rendering`; the project's section refresh does the same job. A low-risk trial per `javascript-runtime.md`. Source: board topic "Search page", 2026-12-08.
- Figma or Stitch as the design-input relay: the spec names a source (a Figma file, frame and pinned version, or a Stitch export), and `fidelity` fetches and caches it. Build it only when a theme is actually designed on that platform. Figma API details must be verified from the official docs first. Estimate about 1 day. Source: board topic "Design input storage", 2026-12-01.
- Per-width design images: the spec's `design` accepts a map of width to image, so every width with a design is compared. Build it when the first multi-breakpoint design arrives. Estimate 2–3 h with tests. Source: same topic.
