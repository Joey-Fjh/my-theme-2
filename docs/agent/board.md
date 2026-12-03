# Work Board

The board is where work is discussed, researched and planned before it becomes a plan. Each topic carries its evidence, options and current leaning, and a status line (`discussing` or `awaiting user`, with the dates it was opened and last updated). When the user decides, the topic leaves the board in that change: into a plan in `docs/agent/context.md`, one line in `docs/agent/backlog.md`, a line under Pending migration, or deletion. Recording a plan does not authorize implementation. Project identity, scope, and overall status belong in `docs/project.md`; completed execution history belongs in Git.

Last updated: 2026-12-03.

## Topics

### Cart page

Status: discussing · Opened: 2026-12-03 · Updated: 2026-12-03

Evidence: `docs/design/inputs/cart-desktop.png` (1440 × 2160) and `cart-mobile/cart-mobile.png`. The current `sections/cart.liquid` (`cartPage()` in `assets/cart-page.js`) already has line items, quantity, remove, line and cart discounts, the tax note and `content_for_additional_checkout_buttons`. `templates/cart.json` holds one `cart` section.

The design has: a banner (`/ CART`, `YOUR CART`, copy, a product image on the right); an items panel (thumbnail, title, variant, `Frame Only`, colour swatches, quantity, remove); an order summary (subtotal, shipping and tax "calculated at checkout", total with currency, checkout button, Shop Pay, express buttons); the service strip; "You may also like" with four product cards (heart, rating, swatches, Add to cart).

User split (2026-12-03):

1. **Banner.** Left side (label, title, copy, dash) reproduced. Right side: the ring as on the homepage Hero, the image fitted to the ring's circle (its left edge follows the arc). The background planes and grid lines may be attempted as decoration, not tied to any setting. Corners square as on the homepage (the design's rounding is noise).
2. **Items and order summary.** Reproduced, with square corners. The payment buttons (Shop Pay, Apple Pay, Google Pay, PayPal) are Shopify output (`content_for_additional_checkout_buttons`, shown only when the store enables them): masked, not drawn. The summary follows the desktop design (shipping and tax calculated at checkout); the mobile `FREE` / `$0` is demo data.
3. **Service strip.** The homepage `service-strip` section reused as is (its schema only excludes the header and footer groups). Adding it to `templates/cart.json` is a merchant-file change and needs authorization.
4. **You may also like.** Researched (Shopify Dev MCP, my-theme-1): feasible. The `recommendations` object is populated only when a section is fetched from `routes.product_recommendations_url` with `product_id` and `section_id`; Shopify's cart-drawer example seeds `product_id` with `cart.items.first.product_id`. Shopify excludes products already in the cart, out-of-stock and zero-price products. my-theme-1 `sections/product-recommendations.liquid` and `snippets/product-recommendations-section.liquid` implement the fetch with loading, empty, timeout and error states, for the product page only (`enabled_on` product). On the cart page the list must refetch when the first item changes or is removed, and needs a rule for an empty cart. Cards reuse `snippets/product-card.liquid`; the heart (favorites) and Add to cart on a card are not approved capabilities.
5. **Footer.** No cart-specific work: the footer is shared. The grey bars are `.footer__placeholder-bar`, shown in the editor because `sections/footer-group.json` stores an empty `menu` in all three columns. Covered by the backlog item "Ship footer default content".

Leaning batches: **CT1** banner, items and summary (fidelity target at 1440 for these three parts, payment buttons and images masked; mobile as direction), plus the service strip in `templates/cart.json` under authorization. **CT2** cart recommendations (new section and JS, Ask). Footer defaults stay their own backlog batch.

Parts 1–3 (banner, items and summary, service strip) and their decisions moved into the CT1 plan in `docs/agent/context.md` (2026-12-03). Part 5 stays the footer backlog item.

Open for CT2 (part 4), after CT1: empty-cart behaviour (no `product_id`: hide, or a fallback collection), intent (related), refetch when the first line changes, and card actions (heart and Add to cart not approved).

## Pending migration

None. The seven lines approved on 2026-12-03 moved to their targets in HM1.

## Deferred ideas

- Figma or Stitch as the design-input relay: the spec names a source (a Figma file, frame and pinned version, or a Stitch export), and `fidelity` fetches and caches it. Build it only when a theme is actually designed on that platform. Figma API details must be verified from the official docs first. Estimate about 1 day. Source: board topic "Design input storage", 2026-12-01.
- Per-width design images: the spec's `design` accepts a map of width to image, so every width with a design is compared. Build it when the first multi-breakpoint design arrives. Estimate 2–3 h with tests. Source: same topic.
