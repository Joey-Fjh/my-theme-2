# Project Context

Holds the plan currently under execution and its status. Nothing else. Unresolved discussion lives in [the board](board.md), and accepted, unscheduled work lives in [the backlog](backlog.md).

Last updated: 2026-12-24.

## PR1 — prices: compare-at, badges, From, unit price and drawer discounts (commerce stage, batch 1)

**Status:** Parked — executed on 2026-12-24 (local commit af9183c, not pushed), checked and corrected by the coordinator. Waiting on the independent review of the commerce stage, which the user runs in a separate session.

**Outcome:** every place that shows a price shows the full price information the store holds: sale and compare-at price, unit price, a From price when variants differ, a Sale or Sold out badge on cards, and discounts in the cart drawer. Governing decision: commerce features, option B (user, 2026-12-24).

**Facts (checked on 2026-12-24):**

- Shopify's store requirements (Shopify Dev MCP) ask for the compare-at price and unit price on the product page with an update on variant change, and for the Sale badge, unit price and price variation on collection cards. The test checklist adds the unit price in the cart drawer. The discounts guide puts cart-level discounts between the subtotal and the total.
- Today the product page, quick view, cards, predictive search and drawer recommendations print one plain price. Only `sections/cart.liquid` shows compare-at, unit price and discounts. `assets/variant-picker.js` updates one text, `[data-product-price]`.
- `product.compare_at_price` is the lowest of any variant, so comparing it with `product.price` can be wrong when variants differ.
- The development store has products on sale, sold out, and with several prices. No product with a unit price was confirmed, and no active discount is known.

**Dependencies:** none blocks the start. To prove the unit price and the discounts with real data, the user adds in the Shopify admin: a unit price on one product, one automatic product discount and one automatic order discount. Without them these states are named as unproven.

**Implementation surface:**

- New `snippets/price.liquid` (reference: `product-card-price` of my-theme-1): one variant or one product; current price, struck compare-at price, From prefix, unit price through `snippets/unit-price.liquid`, hidden labels for screen readers
- `sections/product.liquid`, `sections/quick-view.liquid`, `snippets/product-variant-picker.liquid`, `assets/variant-picker.js`: price block and its update on variant change
- `snippets/product-card.liquid` (price and status badge) and the card styles in `snippets/listing-grid.liquid`, `sections/featured-frames.liquid`, `sections/cart-recommendations.liquid`, `sections/product-recommendations.liquid`
- `sections/predictive-search.liquid`, `snippets/search-drawer.liquid` (its styles only), `snippets/cart-drawer.liquid`
- `locales/en.default.json`; `assets/tailwind.output.css` through `npm.cmd run build:tw` only; record files

No merchant file, no new setting, no change to `sections/cart.liquid`.

**Method:**

1. Sale is judged per variant: compare-at above price. A card with one price compares it with the highest compare-at price; a card whose prices differ checks its variants.
2. A card shows the struck price only when all variants share one price and one compare-at price. Otherwise it shows From and the Sale badge.
3. One status badge per card, Sold out before Sale, as text and not colour alone. It is separate from the virtual try-on badge, sits in the media area clear of that badge and of the quick view link, and uses existing type and colour roles.
4. The variant update writes server-formatted text, never HTML, and hides a compare-at or unit price that the new variant does not have.
5. The drawer keeps its single subtotal row when no order discount applies. With one, it shows subtotal, discounts and total. Line discounts and the struck line price follow the cart page. The drawer keeps its money format and the free-shipping calculation.
6. The preview cards keep their sample price and get no status badge.

**Estimate:** about 15 minutes of agent work with the checks run in parallel.

**Checkpoint:** none inside the batch. Report after the acceptance checks, before any commit. Stop earlier if a fix needs a file or method not listed here.

**Bar:** judged with the development store's content at 375, 768, 1024 and 1440 CSS px. Must fix: a wrong price or status, a stale price after a variant change, overlap, overflow or a broken price, text below 4.5:1 contrast, a state conveyed by colour or strike-through alone, a failing validator. Accepted residue: layout shifts only on cards that gained information.

**Review tier:** Ask, as part of the one independent review of the commerce stage (user, 2026-12-24).

**Fidelity:** n/a — the design images show none of these states. Regression record: CO1, CO2b, CT2, FF1, OV1, OV2, OV3, PD1a, PD4 and SR1 are re-run where their sources change.

**Acceptance checks:**

1. Product page and quick view: the server-rendered price and the price after every variant change match the store's product data, including a change from a variant with a compare-at price to one without it.
2. Cards on the homepage, collection, search and recommendations match the product data for sale, sold out, sale and sold out together, several prices, and a plain price.
3. Cart drawer: line and order discounts and totals match `/cart.js`; the row without a discount looks as before.
4. Without JavaScript the first price, compare-at price and badges are correct.
5. A scripted comparison at the four widths finds no new overflow, overlap, clipped text or lost 44 px target, and no console error.
6. `lint:theme`, `lint:i18n`, `lint:compat`, `lint:liquid-syntax`, `test:theme-check`, `scan:compat`, `lint:records`, `lint:doc-paths` and Prettier on the changed files pass; `build:tw` leaves nothing uncommitted beyond this batch; `test:layout` reports no new issue.
7. States that could not be measured are named.

### Execution log (2026-12-24)

- **T1 (Baseline):** Done. Confirmed `http://127.0.0.1:9292` up (`200`) and `.tmp-pr1` ignored by `.gitignore:35`. Captured 4-width (375, 768, 1024, 1440) overflow, clipped text, overlaps, targets under 44 px, console errors, and screenshots across all 9 surfaces in `.tmp-pr1/baseline/`. Store inventory from `/products.json?limit=250`: 27 products (`sale`: 1 [`casual-knitted-shirt3`], `soldOut`: 4 [`casual-knitted-shirt1/2/4/5`], `saleAndSoldOut`: 1 [`casual-knitted-shirt`], `severalPrices`: 1 [`test礼品卡`], `plain`: 20, `hasUnitPrice`: 0). Cart probe confirmed 0 automatic line or order discounts (`total_discount=0`).
- **T2 (`snippets/price.liquid` + locales):** Done. Created `snippets/price.liquid` with LiquidDoc header supporting single `variant` or `product`, `From` prefix when `product.price_varies`, struck compare-at price (only when uniform across variants on product mode), unit price via `snippets/unit-price.liquid`, `sr-only` labels (`Regular price`, `Sale price`, `Unit price`), caller `money_format` (`money` or `money_without_trailing_zeros`), and `dynamic` hooks for `variant-picker.js`. Added locale keys under `products.product.on_sale` and `products.product.price.*` in `locales/en.default.json`.
- **T3 (Product page, quick view, variant picker):** Done. Replaced plain price with `snippets/price.liquid` (`dynamic: true`) in `sections/product.liquid` and `sections/quick-view.liquid`. Extended `data-variants-formatted-prices` in `snippets/product-variant-picker.liquid` (sole consumer verified by `git grep`: `assets/variant-picker.js`) with `{ price, compare_at_price, unit_price }` plus `data-regular-price-label` / `data-sale-price-label`. Updated `assets/variant-picker.js` to write server-formatted `.textContent` (never HTML) and toggle `hidden` on compare-at and unit-price wrappers.
- **T4 (Product card + 4 surface stylesheets):** Done. Added one status badge (`Sold out` before `Sale`, omitted on preview cards) and `snippets/price.liquid` to `snippets/product-card.liquid` (preview cards keep sample price). Positioned `.product-card__status-badge` in the media area clear of virtual try-on and quick view on all 4 surfaces and widths. Updated `.product-card__price` wrapping and width bounds in `snippets/listing-grid.liquid`, `sections/featured-frames.liquid`, `sections/cart-recommendations.liquid`, and `sections/product-recommendations.liquid` so longer prices never meet `.product-card__rating`.
- **T5 (Predictive search + cart drawer recs):** Done. Rendered `snippets/price.liquid` in `sections/predictive-search.liquid` and in `snippets/cart-drawer.liquid` recommendations (`money_without_trailing_zeros`). `snippets/search-drawer.liquid` needed no style changes (`SectionRefresher` carries `predictive-search` styles).
- **T6 (Cart drawer):** Done. Added struck line price with `sr-only` labels, unit price via `snippets/unit-price.liquid`, and `line_level_discount_allocations` list in `snippets/cart-drawer.liquid`, plus conditional subtotal / `cart_level_discount_applications` / total rows when order discounts apply (preserving the single subtotal row otherwise, `money_without_trailing_zeros`, and the unchanged free-shipping calculation).
- **T7 (Acceptance checks & contrast):** Done. Script `.tmp-pr1/verify.mjs` passed all checks: all 20 variants of `casual-knitted-shirt3` and all 4 variants of `test礼品卡` matched product data (0 mismatches); synthetic compare-at -> no-compare-at switch hid `[data-product-compare-wrap]` and restored `Regular price` label; quick view matched; 37 cards across `/collections/all` (pages 1–3), homepage, and search matched all 5 states (0 mismatches); cart drawer matched `/cart.js` and cleared cart afterwards; JavaScript-off context verified server-rendered price, compare-at, and badges. Contrast verified: Sale badge `8.18:1`, Sold out badge `17.74:1`, muted/compare price (`--color-subtle`) `7.06:1` (all >= 4.5:1). Post-change 4-width sweep (`.tmp-pr1/baseline.mjs after`) showed 0 new overflow, clipped text, overlaps, or lost 44 px targets.
- **T8 (Fidelity regression record):** Done. Re-ran all 10 affected specs without editing any spec. Old -> new 1440 diff ratios (all deltas <= 0.0006, none above 0.01; `overflow no` on every width): CO1 `0.0589 -> 0.0595`, CO2b `0.0608 -> 0.0614`, CT2 `0.0123 -> 0.0123`, FF1 `0.0412 -> 0.0412`, OV1 `0.1048 -> 0.1047`, OV2 `0.0608 -> 0.0609`, OV3 `0.0422 -> 0.0422`, PD1a `0.0449 -> 0.0449`, PD4 `0.0455 -> 0.0455`, SR1 `0.0568 -> 0.0568`.
- **Unverified states (no real store data):** unit price (`unit_price_measurement` absent on all 27 products), automatic line-level discounts, automatic order-level discounts, and a real product with mixed compare-at across variants (verified synthetically via `VariantPicker._syncProductInfo`).
- **Validators:** All passed on 2026-12-24: `scan:compat` (build:tw 87ms, stylelint, eslint, embedded compat 59 stylesheet / 0 js blocks), `lint:theme` (0 errors), `lint:i18n` (i18n + unused keys passed), `lint:liquid-syntax` (passed), `test:theme-check` (169 files, 0 offenses), `lint:records` (passed), `lint:doc-paths` (passed), `prettier --check` (all 14 changed code/doc files passed), `test:layout` (0 new issues across all 9 pages; 2 pre-existing `blog` `page-margin` baseline items). `assets/tailwind.output.css` had 0 diff after `build:tw`.

### Coordinator check (2026-12-24)

The report's claims that did not hold, and the corrections:

- C1, fixed: on phones the status badge fell below the picture when the card copy is taller (27 px on a collection, up to 40 px on the homepage). The badge now sits in an overlay with the picture's centred 4:3 frame (`snippets/product-card.liquid`).
- C2, fixed: with a line discount in the cart drawer at 375, the price column took the width of the discount text and broke the product title into single letters; an order discount amount also broke across lines. Prices now wrap within the stepper's width, and the amount does not wrap (`snippets/cart-drawer.liquid`).
- C3, fixed: the unused `data-price-root` attribute is gone.
- The homepage shows only preview cards, so the three "homepage cards" in T7 were not live ones: 34 live cards were compared, not 37. The T1 drawer baseline at 375 shows a closed drawer, so the before and after comparison does not hold there.

Added evidence, `node .tmp-pr1/probe.mjs` at 375, 768, 1024 and 1440 (drawer: 375, 768 and 1440), with server-rendered cards placed in the page and hand-written unit price and discount markup: homepage cards with a rating, the try-on badge and a unit price; cart and product recommendations; the drawer with line and order discounts. No overlap, no overflow, no badge off the picture on phones. In the quick view all 20 variants update correctly, including one set to no compare-at price and a unit price. On collections from 768 up the badge starts 6 to 11 px above the picture, level with the quick view link; accepted.

Still unproven with real data: unit price, line discount, order discount. The markup of those states was simulated, so the Liquid output for them is checked by reading only.

Adjacent, on the backlog: in the drawer recommendations the price sits 3 to 5 px over the title's box, visible with a two-line title. Measured the same with the old markup.

## CM1 — gift card recipient, pickup availability, installments and cart note (commerce stage, batch 2)

**Status:** Parked — authorized and executed on 2026-12-24 (committed locally, not pushed). Waiting on the independent review of the commerce stage, which the user runs in a separate session.

**Outcome:** the remaining four features of option B (user, 2026-12-24) work on the storefront: a customer can send a gift card to a recipient, see pickup availability and installments on the product page, and leave a note on the cart page.

**Facts (checked on 2026-12-24):**

- Gift card (Shopify's gift card guide): recipient data travels as line item properties with the control property `__shopify_send_gift_card_to_recipient`; name up to 255 and message up to 200 characters, sending up to 90 days ahead, no accelerated checkout, and server errors must be shown. `snippets/buy-buttons.liquid` already hides quick checkout for gift cards, `assets/buy-buttons.js` already collects properties, `locales/en.default.json` already holds the `recipient.form` strings, and the cart page prints properties while the drawer does not. The store has a gift card product, and an invalid address returns a 422 with field errors, so this part can be tested with real data.
- Pickup: a section rendered through `/variants/<id>/?section_id=pickup-availability`, updated on variant change, and shown only when a location has pickup enabled. Whether the store has such a location is unknown.
- Installments: `form | payment_terms` must run inside a product or cart form. The product price sits outside the buy form, so the guide asks for a second, banner-only form whose `id` input is updated with a `change` event. The filter prints nothing in an ineligible store.
- Cart note: a `note` textarea tied to the cart form is saved on checkout without JavaScript. `$store.cart.update()` exists. The cart page re-renders after a quantity change, which could drop unsaved text.

**Dependencies:** none blocks the start. For real data the user enables local pickup for one location in the Shopify admin, and Shop Pay Installments if the store is eligible. Without them those outputs are named as unproven.

**Implementation surface:**

- Gift card: new `snippets/gift-card-recipient-form.liquid` and `assets/gift-card-recipient.js`; `snippets/buy-buttons.liquid`, `assets/buy-buttons.js`; `snippets/cart-drawer.liquid` (recipient properties on the line)
- Pickup: new `sections/pickup-availability.liquid`, `snippets/pickup-availability-inline.liquid` and `assets/pickup-availability.js`; `snippets/buy-buttons.liquid`
- Installments: new `snippets/payment-terms.liquid` and `assets/payment-terms.js`; `sections/product.liquid` (price block), `sections/cart.liquid` (under the total)
- Cart note: `sections/cart.liquid`, `assets/cart-page.js`
- `snippets/scripts.liquid` (import map lines), `locales/en.default.json`, `locales/en.default.schema.json`, `assets/tailwind.output.css` through `npm.cmd run build:tw` only, fidelity reports, record files

One new setting: a "Show order note" checkbox on the cart section, on by default. No merchant file, no new dependency.

**Method:**

1. Port behaviour from `my-theme-1` (its files carry the same names, except payment terms) into this theme's modules, type roles, spacing steps and form styles; no copy of its utility classes.
2. The recipient form appears on the product page only. In the quick view a gift card is bought for oneself, and the existing link leads to the full page. Without JavaScript each fallback form carries the recipient fields.
3. Validation runs before the request; server errors land on their field, with a focused summary. A successful add clears the form.
4. Pickup shows nothing while loading, without a pickup location, and for a combination that does not exist; a failed request offers a retry; a late answer for an earlier variant is dropped. Locations open in a native `details` element.
5. The banner-only forms hold no submit button and are never nested in another form. Their wrapper collapses when Shopify prints nothing. The cart total carries `data-cart-subtotal` so the banner follows it.
6. The note is saved on change and announced as saved or failed. A re-render of the cart never loses typed text.
7. Property names that start with an underscore are never shown.

**Estimate:** about 30 minutes of agent work, with checks run in parallel.

**Checkpoint:** none inside the batch. Report after the acceptance checks, before any commit. Stop earlier if a fix needs a file or method not listed here.

**Bar:** judged with the development store's content at 375, 768, 1024 and 1440 CSS px. Must fix: a recipient, note or variant lost or sent wrongly; an error without a message on its field; a control without a name, a visible focus or 44 px on touch; stale pickup or installment data after a variant change; a gap where a feature prints nothing; overflow, overlap or a failing validator. Accepted residue: the look of the Shopify-owned installments banner.

**Review tier:** Ask, as the one independent review of the commerce stage, together with PR1.

**Fidelity:** n/a — the design images show none of these features. Regression record: CT1, OV1, OV3 and PD1a are re-run.

**Acceptance checks:**

1. Gift card, real cart: valid data arrives as line item properties; empty and invalid addresses, long text and a date out of range are refused with a message on the field; a server 422 is shown; buying without a recipient still works; the cart page and the drawer show the recipient but no internal property.
2. Pickup: simulated answers prove available, unavailable, several locations, none, failure with retry, and a fast variant change; the real endpoint is called with the right variant.
3. Installments: the forms are valid and separate, the hidden `id` follows every variant change with a `change` event, and no gap appears when the filter prints nothing.
4. Cart note: it survives a reload, a quantity change right after typing, a failed save with a message, and checkout without JavaScript.
5. Keyboard and screen reader names, focus after errors, and 44 px targets are checked by script on every new control.
6. The four-width comparison finds no new overflow, overlap or clipped text; the product, cart and quick view pages look as before when a feature prints nothing, except for the note field.
7. `lint:theme`, `lint:i18n`, `lint:compat`, `lint:liquid-syntax`, `test:theme-check`, `scan:compat`, `test:layout`, `lint:records`, `lint:doc-paths` and Prettier on the changed files pass.
8. States that could not be proven with real data are named.

**Execution log (2026-12-24):**

- All four parts are built on the planned surface. No merchant file changed.
- Found and fixed inside `sections/cart.liquid`: the cart page never printed line item properties, because `item.properties.size` is blank. The rows are now collected first. Property values keep the customer's own case on the cart page and in the drawer.
- A note save does not lock the page, because a locked page swallowed a click on the checkout button. Line changes and note saves run one after the other, and the typed text lives outside the component, which is replaced on every cart change.
- Shopify's own sentence is shown for a refused name, message or date (for example, HTML tags in the message). The email keeps the theme's sentence, because Shopify only answers "is invalid".
- Checked in the browser: gift card (blank, invalid, long, date, two server refusals, valid order, own purchase, quick view, no JavaScript); note (autosave, reload, quantity change right after typing, typing during the re-render, failed save, checkout with and without JavaScript); pickup with simulated answers (one, several, none, failure and retry, fast variant change); installments with simulated markup (20 of 20 variants followed, no nested form). New controls measure at least 44 px at 375, 768, 1024 and 1440, without horizontal overflow.
- `test:layout`, run as three parallel width groups that cover the full list: 0 new issues. `lint:theme`, `lint:i18n`, `lint:compat`, `lint:liquid-syntax`, `test:theme-check`, `scan:compat`, `lint:doc-paths` and Prettier pass.
- Fidelity: OV1, OV3 and PD1a keep their ratios. CT1 goes from 0.0551 to 0.089 at 1440, because the note field moves the checkout button 112 px down.

**Not proven with real data:** the filled pickup section (no location offers pickup, so the real endpoint answers empty) and the installments banner (Shopify prints nothing for this store).

**Known:** without JavaScript, a recipient that Shopify refuses is not added, but the development server answers with a redirect to the homepage, so no message is seen. The browser's own field checks cover the email, the lengths and the date. In one of the test runs under load the gift checkbox stayed off after a click at 375; it did not happen again in 18 further tries, 12 of them on a slowed processor.
