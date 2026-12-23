# Project Context

Holds the plan currently under execution and its status. Nothing else. Unresolved discussion lives in [the board](board.md), and accepted, unscheduled work lives in [the backlog](backlog.md).

Last updated: 2026-12-23.

## BK1 and BK2 — the five banners as blocks, and the search page refetch (round 1)

**Status:** Parked — executed on 2026-12-23 and checked by the coordinator. Waiting on the independent review of round 1, which the user runs in a separate session.

**Authorization (user, 2026-12-23):** both batches, including `templates/collection.json` (BK1) and the six template files below (BK2). The user accepted the results, including the About page shift under "Accepted deviation", and set the review and browser pass timing now in `docs/project.md`.

**BK1, done first:** the collection page went from 22 settings to 12: 6 annotation settings became `_hero-annotation` blocks, `hero_label` replaced 2 and `hero_notes` replaced 4. Its surface adds `sections/collection.liquid` and `templates/collection.json` to the one below. Its class names were replaced by the neutral ones of BK2.

**Outcome:** `collections`, `search`, `page` and `brand-hero` use the BK1 split, so all five banners share one annotation block and no numbered setting is left in them. The storefront looks the same. A plain search page load no longer refetches its results or moves focus.

**Split:**

| Section | Settings with an id | Label and value rows | Multi-line text settings |
| --- | --- | --- | --- |
| `collections` | 17 to 10 | 6 settings become `_hero-annotation` blocks | `hero_label` replaces 2 |
| `search` | 16 to 9 | 6 settings become `_hero-annotation` blocks | `hero_label` replaces 2 |
| `page` | 18 to 10 | 6 settings become `_hero-annotation` blocks | `hero_notes` replaces 3 |
| `brand-hero` | 26 to 13 | 6 `stage_spec_*` settings become `_hero-annotation` blocks | `spec_lines` replaces 5, `focus_lines` replaces 4 |

Everything else stays a setting or system feature.

**Dependencies:** SP2 is committed (`117f5e2`). `npm.cmd run shopify:dev` runs.

**Implementation surface:** `blocks/_hero-annotation.liquid`, `snippets/listing-hero.liquid`, `snippets/ring-stage.liquid`, `sections/collections.liquid`, `sections/search.liquid`, `sections/page.liquid`, `sections/brand-hero.liquid`, `assets/section-pagination.js`, `locales/en.default.json` and `locales/en.default.schema.json` (only keys this batch adds or leaves unused), `templates/list-collections.json`, `templates/search.json`, `templates/page.faq.json`, `templates/page.about.json`, `templates/page.contact.json`, `templates/blog.json` (only the section of the four types, content moved one to one), `assets/tailwind.output.css` through `build:tw` only, the CO1, CO2b, CL1, SR1, FQ1, AB1, BL1 and CN1 fidelity reports, record files. BK2 does not change `sections/collection.liquid` or `templates/collection.json`.

**Method:**

1. The block markup becomes neutral: `hero-annotation`, `hero-annotation__term`, `hero-annotation__value`, and the modifiers `hero-annotation--solo` (value blank) and `hero-annotation--placeholder`. The block type, its two settings and the blank rules stay. Each host (`listing-hero`, `brand-hero`) styles these classes inside its own container. A row with a value and no label keeps the value in the value column.
2. Each section captures `{% content_for 'blocks' %}` once at the top, outside every condition, loop and `paginate`, and passes it on. Each schema accepts only `_hero-annotation`, with `max_blocks` 6 or the highest number that fits.
3. `listing-hero` loses its numbered label, annotation and secondary parameters, their markup and their dead CSS, because no caller uses them any more. `.listing-hero__label`, `.listing-hero__annotation` and `.listing-hero__annotation-secondary` stay: fidelity specs measure them.
4. `ring-stage` gets optional parameters for the captured rows and for the multi-line focus text. Its numbered parameters stay for `password` and `product-gallery` (rounds 2 and 3).
5. `collections` keeps its fallback: a blank `hero_label` shows the two existing storefront strings, `collections.hero_label_line_1` and `collections.hero_label_line_2`. The setting default holds both lines in one schema key.
6. `page` with `show_banner` off renders no banner and no block markup.
7. Search refetch: `search.liquid` passes `search.default_sort_by` through a `data-*` attribute; `_stateMatchesLocation()` in `section-pagination.js` leaves out, on both sides, a `sort_by` equal to that default. The default type `article,page,product` is treated the same way through a second attribute, because Shopify fills it into the form when the URL has no `type` (added during execution). Without the attribute it behaves as today. A real mismatch (Back or Forward before the component starts) still refetches.

**Estimate:** about 16 source files, one session.

**Checkpoint:** the end of the batch. Stop earlier if the block cannot serve both hosts without a third markup variant, or if a fix needs a method not listed here.

**Bar:** judged with the development store's content at 375, 768, 1024 and 1440 CSS px. Must fix: lost, changed or reordered banner content; a difference over 1 px or in type or colour on any of the five banner types; a change on the product page or, where reachable, the password page; an empty list, dash or frame without content; a search page that refetches or takes focus on a plain load; a failing validator. Accepted residue: defects present before this batch and outside the surface.

**Review tier:** Ask, as the independent review of round 1. SP2 has already used its two reviews and is not reviewed again.

**Fidelity:** n/a — a structure change that must not alter the look, not a build against a design target. Regression record: CO1, CO2b, CL1, SR1, FQ1, AB1, BL1 and CN1.

**Acceptance checks:**

1. The setting counts match the table; none is numbered; each schema accepts one block type and sets `max_blocks`.
2. The six templates hold the same text in the same order; blank numbered values are dropped, as they render nothing today.
3. Banner positions, sizes, type and colours match the state before the batch at the four widths on `/collections/all`, `/collections`, `/search?q=shirt&type=product`, `/pages/faq?view=faq`, `/pages/about?view=about`, `/pages/contact?view=contact` and `/blogs/news`; the product stage does too.
4. For `listing-hero` and `brand-hero`: no blocks, label only, value only, both blank and the maximum number of rows leave no empty element, clipping, overlap or misaligned column.
5. `/search?q=shirt`, `/search?q=shirt&type=product` and `/search?q=shirt&sort_by=price-ascending` make no section request on load and leave focus on the body; a form that does not match the URL still refetches; changing the sort still updates the results and moves focus to the summary.
6. `lint:theme`, `lint:compat`, `lint:liquid-syntax`, `lint:i18n`, `test:theme-check`, `lint:records`, `lint:doc-paths` and Prettier pass; `build:tw` leaves the compiled CSS matching the source; `test:layout` reports no new issue except the `shop.app` message.
7. The eight fidelity 1440 ratios stay within 0.002 of the committed ones, SR1 without the focus ring included.
8. The user looks at the five banners and the editor in the final browser pass, not in this review.

**Accepted deviation:** on the About page the value of the third row moves left by 4.09 px at 1440 and 3.52 px at 1024. The rows were separate grids; they now share one column.

### Results claimed (2026-12-23)

- Settings with an id: `collection` 12, `collections` 10, `search` 9, `page` 10, `brand-hero` 13. `max_blocks` is 6 in all five, measured with 6 rows without clipping or overlap; the rows are hidden at 375.
- Four search URLs make no section request in the 6 seconds after load and leave focus on the body. A form that does not match the URL refetches; changing the sort updates the results and focuses the summary.
- 1440 ratios: CO1 0.0595, CO2b 0.0614, CL1 0.0394, SR1 0.0568, FQ1 0.0705, AB1 0.0938, BL1 0.0867, CN1 0.0748; AB1 is 0.0001 below its earlier value and the rest are unchanged.
- The static validators pass. `test:layout` exits 1 with 9 new issues, all the `shop.app` framing message.
- Not measured: the product stage before the batch. The numbered branch of `snippets/ring-stage.liquid` is unchanged apart from indentation and nesting, and the password page, which uses it, measures the same before and after.
