# Project Context

Holds the plan currently under execution and its status. Nothing else. Unresolved discussion lives in [the board](board.md), and accepted, unscheduled work lives in [the backlog](backlog.md).

Last updated: 2026-12-23.

## SP2 — listing, search and content pages onto the spacing steps

**Status:** Parked — executed on 2026-12-23; both reviews are used, and the last defect was fixed with the user's approval and checked by the coordinator. Waiting on the user's browser pass, taken together with the rest of round 1.

**Outcome:** The margins, padding and gaps in the surface come from the space scale, as SP1 did for the product and cart group. `stylesheet-spacing` drops from 735 by 466, less any geometry value that stays raw and is listed.

**Dependencies:** SP1 is committed (`f612e49`). `npm.cmd run shopify:dev` must be running before the first edit; it answered on port 9292 when the prompt was written (2026-12-23).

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

**Estimate:** 466 findings in 24 files. One external implementer session does both parts from one prompt (user, 2026-12-23).

**Checkpoint:** none between the parts, unless a fix needs a method not listed here. Report after part 2.

**Bar:** judged on default settings and the development store's current content, at 375, 768, 1024 and 1440 CSS px. Must fix: a rhythm finding left in the surface, a new broken word, overflow, overlap or clipped content, a target that drops below 44 px, a failing validator. Reported for the user to judge: a spacing change over 6 px and over 25%, a section height change over 5%, a fidelity ratio more than 0.01 above the committed one. Accepted residue: smaller shifts from snapping to a step, and defects that exist before the batch.

**Review tier:** Ask (it runs from an external execution prompt). A separate session reviews this diff against the plan; the user's browser pass follows.

**Fidelity:** n/a — style unification onto the space scale, not a build against a design target (as SP1). Regression record: AB1, BL1, CL1, CN1, CO1, CO2b, FQ1, FT1, HD1, OE1, OV2, PD4 and SR1, whose sources include a changed file.

**Acceptance checks:**

1. `npm.cmd run lint:theme` passes; `[stylesheet-spacing]` equals 269 plus the listed geometry values; no other count rises.
2. `npm.cmd run lint:compat`, `npm.cmd run lint:liquid-syntax`, `npm.cmd run test:theme-check` and `npm.cmd run lint:records` pass, and Prettier passes on every changed file.
3. `npm.cmd run build:tw` leaves `assets/tailwind.output.css` matching the source.
4. The scripted comparison finds no new broken word, overflow or lost 44 px target on any page of the surface at the four widths.
5. `npm.cmd run test:layout` reports no new issue except the `shop.app` framing message.
6. The 13 fidelity reports match the final tree, with committed and new 1440 ratios recorded.
7. The user's browser pass at 375, 768, 1024 and 1440, taken together with the rest of round 1.

### Execution log (2026-12-23)

- Task 1 (Before-edit baseline): Verified `http://127.0.0.1:9292` (HTTP 200; existing dev server kept running). Captured 4-width baseline (`375`, `768`, `1024`, `1440`) across 12 routes + search drawer (`before.json`) via scratch script before the first edit.
- Task 2 (Part 1, 11 files, 259 findings): Migrated listing and search `{% stylesheet %}` blocks onto `--spacing-step-*` and matching semantic aliases; kept 1 positioning value raw in `sections/search.liquid` (`stylesheet-spacing` 735 → 477).
- Task 3 (Part 1 comparison): Compared `after-part1.json` vs `before.json` across all 4 widths: 0 new broken words, 0 new overflows, 0 lost 44 px targets.
- Task 4 (Part 2, 13 files, 207 findings): Migrated content page `{% stylesheet %}` blocks onto `--spacing-step-*` and matching semantic aliases; kept 4 geometry values raw across `sections/brand-hero.liquid` (1), `sections/page.liquid` (1), and `snippets/page-rail.liquid` (2) (`stylesheet-spacing` 477 → 274).
- Task 5 (Part 2 comparison & corrections): Fixed two regressions found during checks: (a) `sections/article.liquid` (`.article-page__container`) and `sections/article-read-next.liquid` (`.article-read-next__container`) base `padding-block` rules apply at 1440 (self-named containers cannot match their own `@container` query), so they were snapped at 1440 to `step-l`/`step-2xl` and `step-l`/`step-xl`; (b) `sections/blog.liquid` narrow `.blog-tabs__link` `padding-inline` adjusted from `step-s` to `step-m`, clearing a new `page-margin` finding at 520 px in `test:layout`.
- Task 6 (Validation & fidelity): Updated `theme-architecture-baseline.json` for the 24 files, rebuilt Tailwind (`build:tw`, 0 diff in `assets/tailwind.output.css`), passed all static checks, verified `test:layout`, and re-ran the 13 fidelity specs (12 updated, 1 failed capture as expected: `OE1`).

### Validation results

- `npm.cmd run build:tw`: passed (0 diff in `assets/tailwind.output.css`).
- `npm.cmd run lint:theme`: passed (`[stylesheet-spacing]` 735 → 276 before baseline after the corrections = 269 + 7 kept geometry findings; `[stylesheet-font-size]` 0, `[raw-spacing]` 0, `[js-custom-event]` 0, `[js-section-mutation]` 0).
- `npm.cmd run lint:compat`: passed (`stylelint`, `eslint`, embedded compat 58 stylesheet blocks / 0 JS blocks).
- `npm.cmd run lint:liquid-syntax`: passed.
- `npm.cmd run test:theme-check`: passed (167 files inspected, 0 offenses).
- `npx prettier --check <24 changed files>`: passed.
- 4-width scripted comparison (`before.json` vs `after-final.json`): 0 new broken words, 0 new overflows, 0 lost 44 px targets. This was a sample and missed the filter drawer and the default page; review 1 and the correction pass below replace it.
- `npm.cmd run test:layout`: exited 1 with 9 `newIssues`, all 9 are the known `shop.app` CSP framing message (0 non-`shop.app` issues).
- Fidelity regression (1440 diff ratio, committed → new; all 12 captured overlays inspected, 0 overflow on all widths):
  - `AB1`: `0.0849` → `0.0939` (`+0.0090`)
  - `BL1`: `0.0864` → `0.0867` (`+0.0003`)
  - `CL1`: `0.0384` → `0.0394` (`+0.0010`)
  - `CN1`: `0.0786` → `0.0748` (`-0.0038`)
  - `CO1`: `0.0631` → `0.0595` (`-0.0036`)
  - `CO2b`: `0.0648` → `0.0614` (`-0.0034`)
  - `FQ1`: `0.0687` → `0.0705` (`+0.0018`)
  - `FT1`: `0.0780` → `0.0780` (`0.0000`)
  - `HD1`: `0.0280` → `0.0280` (`0.0000`)
  - `OE1`: `0.0575` → capture failed (`frame.selector ".endorsement__panel" matched nothing at 1440px`; homepage endorsement has no configured copy; committed report preserved).
  - `OV2`: `0.0595` → `0.0609` (`+0.0014`)
  - `PD4`: `0.0406` → `0.0455` (`+0.0049`)
  - `SR1`: `0.0509` → `0.0568` (`+0.0059`)

### Kept raw geometry values (6 values, 7 findings, left in baseline)

1. `sections/search.liquid` — `.search-page .listing-hero--search .listing-hero__copy` — `padding-block-start: 19.668cqi;` — positioning clearance below the absolutely-positioned hero label, dash, and `h1` title so the in-flow subtitle never overlaps them.
2. `sections/brand-hero.liquid` — `.brand-hero__ring` — `padding: var(--bh-ring-gap);` (`calc(var(--bh-ring-size) * 1.15 / 60.5)`) — sizes the circular portrait inset inside the ring so the cobalt arc runs in the 1.9% gap without covering the portrait.
3. `sections/page.liquid` — `@container page-reading-frame (width >= 64rem) .page-reading__column` — `padding-inline: clamp(0px, 42.2rem - 50cqi, 3.2rem);` — geometry clearance keeping the 78 rem reading column clear of the 4 rem left-edge crosshair at 64–84.4 rem container widths while dropping to 0 on wider screens.
4. `snippets/page-rail.liquid` — `.page-rail__track` — `padding-block-start: var(--rail-origin);` (`1.8rem`) — aligns the `0 mm` numeral with the `::before` repeating-linear-gradient ruler tick origin.
5. `snippets/page-rail.liquid` — `.page-rail__mark` — `padding-inline-start: var(--rail-num-pad);` (`1.8rem` / `1.4rem` / `1.1rem`) — offsets ruler numerals clear of the `--rail-major-w` tick drawing across container widths.
6. `snippets/accordion.liquid` — `.accordion__panel-inner` — `--accordion-focus-safe-inset: 4px` (2 findings: `margin` and `padding`) — room for the 2 px focus outline plus its 2 px offset; the file is back to its committed state.

### Changes exceeding reporting thresholds (for user judgment)

- **Fidelity ratio > +0.01 above committed:** None (max delta is `AB1` `+0.0090`; `OE1` could not be captured).
- **Spacing changes > 6 px and > 25%** (corrected tree, every rendered instance, computed margin, padding and gap including `auto` margins; filter and search drawers left out): 37 at 375, 221 at 768, 257 at 1024 and 6 at 1440. The 6 at 1440 are on `/collections/all`. All come from moving `cqi` and fixed `rem` rules onto the fluid space scale.
- **Section height changes > 5%** (corrected tree): none at 1440.
  - 375: About brand hero `-7.51%` and link cards `-12.94%`; Contact brand hero `-10.06%` and main `-6.36%`; article `-13.50%` and read next `-23.83%`; blog `-7.97%`; help banner `+14.20%`; product FAQ `-5.37%`; search empty state `-15.93%`.
  - 768: About brand hero `+8.84%`; article `-6.86%` and read next `-11.29%`; FAQ `+9.03%`; help banner `+25.49%`.
  - 1024: link cards `+6.99%`; read next `-7.72%`; blog `+6.48%`; support cards `+5.69%`; FAQ `+6.17%`; help banner `+12.54%`; default page `-8.72%`; product FAQ `+9.11%`.
- **Unverified states:** Collection menu tabs (`collectionTabs: false`), search product-type tabs (`searchTabs: false`), price-range filter inputs (dev store has none configured) plus `OE1` fidelity capture.

### Review 1 and corrections (2026-12-23)

Review 1: FAIL, two regressions, one mapping defect and an incomplete record. It proved the surface, the static checks, `test:layout`, 12 fidelity reports, and no other new clipping, overlap, broken word or overflow. `OE1` stays unproven.

- **Filter group target (P1):** `.listing-filters__summary` measured 41.55 px at 768 in the drawer. Its `min-height: 4.4rem` moved from the `width < 48rem` block to the base rule.
- **Accordion focus inset (P1):** back to 4 px, kept as geometry; its baseline entry of 2 is restored.
- **Search product cards (P2):** beside the filter column the card padding is `step-l`, through a `search-grid` container rule like the one `sections/collection.liquid` already has. The unfiltered grid keeps `step-xl`.
- **Found by the coordinator with the same nearest-step test at 1440:** filtered product card footer gap to `step-m` (`sections/search.liquid`, `sections/collection.liquid`); filter column gap in `sections/search.liquid`, collection pagination bottom padding and help banner top padding to `step-2xl`. `.faq__answer` keeps `step-l`: the nearest step is `step-xl` on the FAQ page (25.8 px) and `step-l` on the product page (24.3 px).
- **Record (P2):** the threshold lists above are recomputed.

Evidence on the corrected tree: a scratch script switched the committed and current stylesheets on the same DOM for 15 page states at 375, 768, 1024 and 1440 (filter drawers exist only at 375 and 768): no document overflow and no target dropping below 44 px. It does not test overlap or clipping. `lint:theme`, `lint:compat`, `lint:liquid-syntax`, `test:theme-check` and Prettier pass; `build:tw` leaves no difference; `test:layout` reports 9 new issues, all `shop.app`. CO1, CO2b, FQ1, FT1, PD4 and SR1 were re-run after the last source change; the other six do not list a corrected file.

### Correction review and final fix (2026-12-23)

Correction review: FAIL on one defect; the review 1 corrections and the extra mapping fixes passed. In a product grid without the filter column at 1024, a card's top line (number and product name) was squeezed to 0.73 px. The coordinator also found one clipped card on the real search page with filters at 1200, a width neither review measured.

- **Cause:** `.listing-grid` had a fixed row height (`40.128cqi`), so the larger spacing squeezed the top line.
- **Fix, outside the plan's method and approved by the user:** `grid-auto-rows: minmax(40.128cqi, auto)`, as `sections/collection.liquid` already does beside its filter column. Rows keep the old height as a minimum.
- **Evidence (coordinator self-check):** no clipped top line in 28 combinations (collection and search, with and without the filter column, at 375, 768, 820, 900, 1024, 1200 and 1440); before the batch, one card was clipped on each page without filters at 900. The 15-state comparison is unchanged: no document overflow, no target dropping below 44 px, same height list. `lint:theme` (276), `lint:compat`, `lint:liquid-syntax`, `test:theme-check` and Prettier pass; `build:tw` leaves no difference; `test:layout` reports 9 new issues, all `shop.app`. CO1 and CO2b were re-run with unchanged ratios. SR1 was re-run too, although its spec does not list `snippets/listing-grid.liquid`.
- **Not proven:** OE1; the menu tabs and price filter, which the development store does not have.
