# Work Board

The board is where work is discussed, researched and planned before it becomes a plan. Each topic carries its evidence, options and current leaning, and a status line (`discussing` or `awaiting user`, with the dates it was opened and last updated). When the user decides, the topic leaves the board in that change: into a plan in `docs/agent/context.md`, one line in `docs/agent/backlog.md`, a line under Pending migration, or deletion. Recording a plan does not authorize implementation. Project identity, scope, and overall status belong in `docs/project.md`; completed execution history belongs in Git.

Last updated: 2026-12-03.

## Topics

### Cart page

Status: discussing · Opened: 2026-12-03 · Updated: 2026-12-03

Evidence: `docs/design/inputs/cart-desktop.png` (1440 × 2160) and `cart-mobile/cart-mobile.png`. The current `sections/cart.liquid` (`cartPage()` in `assets/cart-page.js`) already has line items, quantity, remove, line and cart discounts, the tax note and `content_for_additional_checkout_buttons`. `templates/cart.json` holds one `cart` section.

The design has: a banner (`/ CART`, `YOUR CART`, copy, a product image on the right); an items panel (thumbnail, title, variant, `Frame Only`, colour swatches, quantity, remove); an order summary (subtotal, shipping and tax "calculated at checkout", total with currency, checkout button, Shop Pay, express buttons); the service strip; "You may also like" with four product cards (heart, rating, swatches, Add to cart).

Decisions to make, one at a time:

1. Role of `cart-desktop.png`: fidelity target (as the homepage and 404) or direction.
2. Swatches on cart lines: changing a line's variant is a new capability; leaning to show only the chosen variant's options as text.
3. Summary: the desktop design (calculated at checkout) over the mobile one (`FREE`, `$0`), which is demo data. Express buttons come from Shopify (`content_for_additional_checkout_buttons`), not drawn by the theme.
4. Banner: a new section with an image setting (merchant content), or no image.
5. "You may also like": Shopify product recommendations are a new capability; leaning to a separate batch, reusing `snippets/product-card.liquid`; heart and Add to cart need their own scope decision (favorites are not approved).
6. Empty cart state: not in the design; needs a proposal.

Leaning split: CT1 banner + items + summary + service strip reuse; CT2 recommendations.

## Pending migration

None. The seven lines approved on 2026-12-03 moved to their targets in HM1.

## Deferred ideas

- Figma or Stitch as the design-input relay: the spec names a source (a Figma file, frame and pinned version, or a Stitch export), and `fidelity` fetches and caches it. Build it only when a theme is actually designed on that platform. Figma API details must be verified from the official docs first. Estimate about 1 day. Source: board topic "Design input storage", 2026-12-01.
- Per-width design images: the spec's `design` accepts a map of width to image, so every width with a design is compared. Build it when the first multi-breakpoint design arrives. Estimate 2–3 h with tests. Source: same topic.
