# Project Context

Holds the plan currently under execution and its status. Nothing else. Unresolved discussion lives in [the board](board.md), and accepted, unscheduled work lives in [the backlog](backlog.md).

Last updated: 2026-12-23.

## SP2 — listing, search and content pages onto the spacing steps

**Status:** Planned as the first batch of round 1 (`docs/project.md`, 2026-12-23). Not started: on 2026-12-23 the user asked to hold execution; it waits for the user's authorization.

**Outcome:** The margins, padding and gaps in the surface come from the space scale, as SP1 did for the product and cart group. `stylesheet-spacing` drops from 735 by 466, less any geometry value that stays raw and is listed.

**Dependencies:** SP1 is committed (`f612e49`). `npm.cmd run shopify:dev` must be running before the first edit; it was stopped on 2026-12-23.

**Implementation surface** (`{% stylesheet %}` blocks only; findings in brackets):

- Part 1, listing and search (259): `sections/search.liquid` (61), `sections/collection.liquid` (37), `snippets/listing-grid.liquid` (34), `snippets/search-drawer.liquid` (33), `sections/collections.liquid` (27), `snippets/listing-hero.liquid` (20), `snippets/listing-filters.liquid` (19), `sections/predictive-search.liquid` (11), `snippets/listing-sort.liquid` (9), `snippets/listing-tabs.liquid` (4), `snippets/pagination.liquid` (4)
- Part 2, content pages (207): `sections/faq.liquid` (31), `sections/main-page-contact.liquid` (31), `sections/article.liquid` (28), `sections/brand-hero.liquid` (28), `sections/blog.liquid` (22), `sections/help-banner.liquid` (14), `sections/link-cards.liquid` (14), `sections/support-cards.liquid` (11), `sections/page.liquid` (9), `snippets/article-card.liquid` (9), `sections/article-read-next.liquid` (6), `snippets/accordion.liquid` (2), `snippets/page-rail.liquid` (2)
- `theme-architecture-baseline.json`: only lower or remove these files' `stylesheet-spacing` entries
- `assets/tailwind.output.css` through `npm.cmd run build:tw` only; the fidelity reports named below; record files

**Method** (SP1's rules):

1. Values only, in place: no regrouping, and no markup, type, colour, size, breakpoint or motion change.
2. Use the semantic alias when its intent matches and it is the nearest step, otherwise the nearest `--spacing-step-*`. Judge at 1440, at 375 for narrow-only rules, and at 768 for rules that apply only in the tablet range.
3. No decimal multiplier, disguised `%` or `em`, new token or `lint-allow`. A `clamp()` between two steps with a `cqi` preference only where a plain step breaks a layout.
4. A value that positions or sizes a drawing or media stays raw, stays in the baseline and is listed.
5. A negative margin that cancels padding keeps cancelling it through the same variable. Targets of 44 px or more stay at 44 px or more.
6. Before the first edit, record the values, section heights, broken words, overflow and target sizes by script at 375, 768, 1024 and 1440, so each part is compared with the committed state.

**Estimate:** 466 findings in 24 files. The coordinator edits directly, without prompt hand-offs.

**Checkpoint:** none between the parts, unless a fix needs a method not listed here. Report after part 2.

**Bar:** judged on default settings and the development store's current content, at 375, 768, 1024 and 1440 CSS px. Must fix: a rhythm finding left in the surface, a new broken word, overflow, overlap or clipped content, a target that drops below 44 px, a failing validator. Reported for the user to judge: a spacing change over 6 px and over 25%, a section height change over 5%, a fidelity ratio more than 0.01 above the committed one. Accepted residue: smaller shifts from snapping to a step, and defects that exist before the batch.

**Review tier:** Show (stylesheet blocks only, edited by the coordinator). The user's browser pass is the review; the round's independent review also covers this diff.

**Fidelity:** n/a — style unification onto the space scale, not a build against a design target (as SP1). Regression record: AB1, BL1, CL1, CN1, CO1, CO2b, FQ1, FT1, HD1, OE1, OV2, PD4 and SR1, whose sources include a changed file.

**Acceptance checks:**

1. `npm.cmd run lint:theme` passes; `[stylesheet-spacing]` equals 269 plus the listed geometry values; no other count rises.
2. `npm.cmd run lint:compat`, `npm.cmd run lint:liquid-syntax`, `npm.cmd run test:theme-check` and `npm.cmd run lint:records` pass, and Prettier passes on every changed file.
3. `npm.cmd run build:tw` leaves `assets/tailwind.output.css` matching the source.
4. The scripted comparison finds no new broken word, overflow or lost 44 px target on any page of the surface at the four widths.
5. `npm.cmd run test:layout` reports no new issue except the `shop.app` framing message.
6. The 13 fidelity reports match the final tree, with committed and new 1440 ratios recorded.
7. The user's browser pass at 375, 768, 1024 and 1440, taken together with the rest of round 1.
