# Project

## Identity

This repository, `Joey-Fjh/my-theme-2`, owns the official Shopify theme for AXIS / LAYR, a storefront that mainly presents eyewear (sculptural acetate frames, materials and fit) and may also sell other products. It started from the internal Shopify Skeleton-derived mother template and carries its shared architecture; Git starts from the imported theme at `e920623`. [DESIGN.md](../DESIGN.md) is the Shopify design draft. The design input is the set of images under [docs/design/inputs](design/inputs/README.md).

Theme Store submission is outside the current delivery scope. The work is for the AXIS / LAYR merchant storefront.

## Inventory Boundary

The storefront covers the homepage, product, collection, collection list, search, cart, blog, article, about, contact, FAQ, default, password, gift card and 404 pages, the header with desktop and mobile menus, the footer, and the cart, search, quick view and newsletter overlays. The theme retains the Liquid module structure, Tailwind CSS v4, Alpine runtime, on-demand adapters and validation tooling. See the [Theme Block reference](references/architecture/theme-blocks.md) for block ownership.

The design images supply the visual sequence. Their demo ratings, fit controls, swatches, favorites, virtual try-on, shopping bag and newsletter feedback do not establish Shopify feature or data approvals. Each branded section or new commerce capability follows its own scope decision.

## Status

Updated: 2026-12-31. This section states where the project stands; finished batches live in Git.

- Every page and overlay with a design input is built. The style is unified on typography roles and spacing steps, and numbered settings are split into blocks.
- The required commerce features are built. Unit price, line and order discounts, a filled pickup answer and the installments banner are not proven with store data.
- The harness is complete and is also in the mother template (`my-skeleton-theme`, `main` at 76d8f75).
- One product card with global settings serves the whole theme. Its colour swatches switch the image, price and link, and a mouse shows the second image. An own image per colour, and "From" turning into a variant price, are not proven with store data.
- "You may also like" on the product page is a carousel with thin arrows and a ruler, up to 8 products, and the main product image can be swiped on a phone (CR1). Its independent review is still open.
- Next: the discussion of homepage motion, the user's browser pass, phone width first, and the product page on product metafields; then the open lines on the [backlog](agent/backlog.md). Content and service claims are checked before launch.

## Decisions in force

Products and content

- Nothing may require eyewear facts from a product. Every product template works for any product: fixed spec labels in the template, values from product metafields, empty rows hidden. The service strip and FAQ of the product page use wording for any product; the endorsement stays on the homepage only.
- Ratings, swatches, badges and subtitles show only from a product's own data. The heart (wishlist), a Reviews tab and virtual try-on are not approved features.
- Blank sections show plain, unlinked example content on the storefront and in the editor. An example never carries a rating, a person's name, a service promise, a try-on or environmental claim, or a design product name. Product data sections hide when a real product has no data, Frame Geometry hides without fits, and blank banner images show a placeholder only in the editor.
- The footer has no locale fallback, so a merchant can hide the newsletter by clearing its text.

Design

- The design images are a style reference, on desktop and on a phone. Consistency across the site and the result with real products come first (user, 2026-12-30).
- The `/collections` hero subtitle stays at 25 px at 1440, because a larger one collides with the CTA.
- The geometry values listed in the `stylesheet-spacing` baseline stay raw. New ones need a reason.
- The three annotation rows of the product and password pages are a limit, because a fourth crosses the ring.
- Homepage carousel: deferred.

Behaviour

- Filters apply on Apply, not on change. Forms, filters, sort and menus work without JavaScript.
- Dialogs use a native `<dialog>` through `snippets/ui-dialog.liquid`. A valid popup signup closes the popup before Shopify's hCaptcha challenge.
- `shop.app` framing errors in the console come from the local host and are accepted.

Working method

- The coordinator decides small design points. Only execution and review hand-offs, merchant files and commits interrupt the user. The user does one browser pass when the work is nearly done.
- `my-theme-1` is the model for blank sections and the harness; Horizon is a reference for block organization only. A generic harness fix goes to the mother template as well.
