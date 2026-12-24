# Project Context

Holds the plan currently under execution and its status. Nothing else. Unresolved discussion lives in [the board](board.md), and accepted, unscheduled work lives in [the backlog](backlog.md).

Last updated: 2026-12-24.

## SP3 — homepage, header, footer and standalone pages onto the spacing steps (round 3)

**Status:** Parked — executed on 2026-12-23, checked and corrected by the coordinator. Waiting on the independent review of round 3, which the user runs in a separate session.

**Authorization (user, 2026-12-23):** execution of this batch, with design choices left to the coordinator. No merchant file.

**Outcome:** the margins, padding and gaps in the surface come from the space scale, as SP1 and SP2 did for the other pages. `stylesheet-spacing` drops from 276 by 262, to 14, plus any geometry value that stays raw and is listed. Those 14 are the exceptions kept by SP1 and SP2, outside this surface.

**Dependencies:** none open. `npm.cmd run shopify:dev` answered on port 9292 when this plan was written.

**Implementation surface** (findings in brackets):

- Part 1, homepage and shared sections (104), `{% stylesheet %}` blocks only: `sections/hero.liquid` (7), `sections/frame-geometry.liquid` (3), `sections/material-detail.liquid` (9), `sections/featured-frames.liquid` (14), `sections/service-strip.liquid` (26), `sections/optician-endorsement.liquid` (15), `sections/process-steps.liquid` (30)
- Part 2, header, footer and standalone pages (158): `sections/header.liquid` (39), `sections/footer.liquid` (13), `sections/404.liquid` (40), `sections/password.liquid` (25), `sections/newsletter-popup.liquid` (24), all `{% stylesheet %}` blocks only; `tailwind/tailwind.components.css` (14); `assets/gift-card.css` (3)
- `.agents/skills/check-theme-architecture/scripts/theme-architecture-baseline.json`: only lower or remove these files' `stylesheet-spacing` entries
- `assets/tailwind.output.css` through `npm.cmd run build:tw` only; fidelity reports; `docs/agent/context.md`

**Method** (the rules of SP1 and SP2, with what their reviews found):

1. Values only, in place: no regrouping, and no markup, type, colour, size, breakpoint or motion change.
2. Use the semantic alias when its intent matches and it is the nearest step, otherwise the nearest `--spacing-step-*`. Judge at 1440, at 375 for narrow-only rules, and at 768 for rules that apply only in the tablet range. A rule used on several pages is judged on each of them.
3. No decimal multiplier, disguised `%` or `em`, new token or `lint-allow`. A `clamp()` between two steps with a `cqi` preference only where a plain step breaks a layout.
4. A value that positions or sizes a drawing or media, or leaves room for a focus outline, stays raw, stays in the baseline and is listed with its reason.
5. A negative margin that cancels padding keeps cancelling it through the same variable. Targets of 44 px or more stay at 44 px or more.
6. A container with a fixed height or row height is checked for squeezed or clipped content after its spacing changes. If a step clips it, use a smaller step; changing the height is a method outside this plan.
7. The header keeps its height at every width unless a step forces a change, which is then reported.

**Estimate:** 262 findings in 14 files, one session with both parts.

**Checkpoint:** none between the parts. Report after part 2, and stop earlier when a fix needs a method not listed here.

**Bar:** judged with the development store's content at 375, 768, 1024 and 1440 CSS px, and at 900 and 1200 for clipping and overlap. Must fix: a rhythm finding left in the surface, a new broken word, overflow, overlap or clipped content, a target that drops below 44 px, a failing validator. Reported, not a failure: a spacing change over 6 px and over 25%, a section height change over 5%, a fidelity ratio more than 0.01 above the committed one. Accepted residue: smaller shifts from snapping to a step, and defects that exist before the batch.

**Review tier:** Ask, as part of the independent review of round 3.

**Fidelity:** n/a — style unification onto the space scale, not a build against a design target. Regression record: every spec whose sources include a changed file.

**Acceptance checks:**

1. `lint:theme` passes; `[stylesheet-spacing]` equals 14 plus the listed geometry values; no other count rises, and no baseline entry outside the surface changes.
2. `lint:compat`, `lint:liquid-syntax`, `test:theme-check`, `lint:records`, `lint:doc-paths` and Prettier on the changed files pass; `build:tw` leaves the compiled CSS matching the source.
3. The scripted comparison finds no new broken word, overflow, overlap, clipped content or lost 44 px target on any page of the surface at the six widths.
4. `test:layout` reports no new issue except the `shop.app` message.
5. The fidelity reports match the final tree, with the committed and new 1440 ratios recorded.
6. States that could not be measured are named. Known beforehand: the newsletter popup, because its display mode is off in `sections/overlay-group.json`, a merchant file; and OE1, because the homepage endorsement has no copy.

### Execution log

- Task 1 (Baseline): done — recorded computed spacing, header/section heights, broken words, overflow, clipping, and <44 px targets across 14 routes × 6 widths + mega menu and mobile drawer states in `.tmp-sp3/baseline.json` (25.5 s).
- Task 2 (Part 1 — homepage & shared sections): done — mapped all 7 sections onto spacing steps (10 raw geometry values retained: 1 in `hero`, 1 in `featured-frames`, 8 in `process-steps`); comparison against baseline found 0 new overflow, 0 broken words, 0 clipped elements, 0 dropped <44 px targets, and 0 header height changes.
- Task 3 (Part 2 — header, footer & standalone pages): done — mapped all 7 files onto spacing steps (4 raw geometry values retained: 1 in `header`, 2 in `404`, 1 in `password`), rebuilt `assets/tailwind.output.css` (`14 insertions, 14 deletions`); comparison against baseline found 0 new overflow, 0 broken words, 0 clipped elements, and 0 dropped <44 px targets across all 14 routes × 6 widths + menus. Header height stayed identical at 375, 768, 900, 1024 and 1440; at 1200 it changed from 94.09 px to 83.5 px (-10.59 px) because the wordmark now fits on one line.
- Task 4 (Mapping check): done — every changed declaration verified at its judging width (1440 desktop, 1024 compact header, 768 tablet, 375 narrow) and across shared routes; 0 non-nearest steps chosen (exact midpoints and scale-ceiling/near-zero cases documented below).
- Task 5 (Baseline update): done — lowered/removed `stylesheet-spacing` entries for the 14 surface files only in `.agents/skills/check-theme-architecture/scripts/theme-architecture-baseline.json` (276 → 28: 14 pre-existing SP1/SP2 + 14 listed SP3 raw geometry values).
- Task 6 (Validate): done — `build:tw`, `lint:theme` (`[stylesheet-spacing] 28 before baseline`), `lint:compat` (58 stylesheet blocks, 0 js blocks), `lint:liquid-syntax`, `test:theme-check` (168 files, 0 offenses), `lint:records`, `lint:doc-paths`, and Prettier on all 16 changed files passed; `test:layout` reported 9 `newIssues`, all the known `shop.app` CSP framing message (1 per page).
- Task 7 (Fidelity): done — ran all 27 capturable affected specs in 3 parallel streams (`CT1`, `CT2`, `OV1` serialized; `OE1` and `OV4` kept committed reports); 0 overflows at any capture width; opened overlays for the 3 specs moving > 0.002 (`HD1` +0.0046, `MD1` +0.0152, `PW1` +0.0032); only `MD1` exceeded +0.01 above committed. Removed `.tmp-sp3`; `shopify:dev` remains running on `http://127.0.0.1:9292`.

**Summary & Bar threshold lists (baseline vs final):**

- **Must-fix checks (14 routes × 6 widths + mega menu & mobile drawer):** 0 new horizontal overflow, 0 new broken words, 0 new clipped elements, 0 targets dropping below 44 px.
- **Header height changes:** 0 px at 375, 768, 900, 1024, 1440; `-10.59 px` (`94.09 → 83.5 px`, `-11.3%`) at 1200 on all 13 routes with the site header (wordmark stays on one line).
- **Section height changes > 5% (peak per route/section):** `404@1440 main` `-8.7%` (bottom padding `16.29cqi → step-4xl`); `header@1200` `-11.3%` (all routes); `service_strip` `+6.8%` to `+18.1%` (at 768/900/1024 across home, contact, blog, article, product, collection-all, collections, search, cart); `optician-endorsement` (`manifesto`/`philosophy`/`journal_panel`/`pull_quote`/`optician_endorsement`) `-12.3%` at 375 and `+8.2%` to `+11.4%` at 768/900; `process_steps@900` `+15.5%` (about, about-default); `password@768 main` `+26.7%` (`446.98 → 566.11 px`, desktop `cqi` padding snapped to fluid steps at 768).
- **Spacing changes > 6 px and > 25% (38 unique selector/property peaks):** driven by `cqi` desktop rules evaluated at 768/900/1024/1200 where fluid steps have a higher 0.6× floor (`404` copy/actions/CTAs/explore, `password` copy/title/message/form at 768, `process-steps` frame/timeline/CTAs at 768/900, `service-strip` card gap/padding at 768/1024, `featured-frames` card details at 1200), plus `404@1440 .not-found__explore pb` (`226.92 → 80 px`, `-65%`, scale ceiling), `header__bar pb` at 900/1024 (`24 → 16.64/17.74 px`), `footer__main pt` at 1024 (`25 → 17.74 px`), and `article@375 .rte--prose p mb` (`16 → 9 px`, `-44%`).
- **Fidelity ratios > +0.01 above committed:** `MD1` (`0.0535 → 0.0687`, `+0.0152`; overlay inspected, mosaic edge shift only). All other 26 captured specs within `+0.0046` (and `AL-H1`, `CO1`, `CO2b`, `OV2`, `TY1` improved).
- **Raw geometry values kept (14 in SP3 surface):** `hero.liquid` (1: `.hero__portrait-ring` `padding: var(--hero-ring-gap, 1cqi)`), `featured-frames.liquid` (1: `.product-card__details` `padding-block-start: 18.556cqi` media clearance), `process-steps.liquid` (8: `.process-steps__step` and `:nth-child(1..2)` `padding-inline-start` + `.process-steps__dot` and `:nth-child(1..4)` `margin-inline-start` aligning dots to timeline line), `header.liquid` (1: `.mega-menu__promo-body` `padding-block-start: 33.25rem` promo media clearance), `404.liquid` (2: `.not-found__content` `padding-block-start: 15.65cqi` ring alignment; `.not-found__ring` `padding: var(--nf-ring-gap)`), `password.liquid` (1: `.password-hero__ring` `padding: var(--pw-ring-gap)`).
- **Unverified states (not measured live):** `sections/newsletter-popup.liquid` (popup off in `sections/overlay-group.json`; `OV4` kept committed report; arithmetic checked at 375 and 1440), `assets/gift-card.css` (no live gift card URL; arithmetic checked at 375 and 1440), `OE1` (homepage endorsement has no copy; kept committed report).

### Coordinator check and corrections (2026-12-23)

- **Rich text lists:** `.rte.rte--prose ul, ol` had dropped from 22 px to 12 px of start padding at 375, which leaves no room for two-digit markers. It is now `1.5em` (23.25 px at every width), the value the base `.rte` list already uses, because this room follows the type size.
- **Rich text paragraphs:** the gap had dropped from 16 px to 9 px at 375. It is now `step-l` (12 px at 375, 20 px at 1440) by the coordinator's choice: not the nearest step at 1440, but readable on a phone.
- **Password annotations at 768:** the wider column gap had moved the values to about 1.6 px from the frame line (about 5 px before). The gap is now `clamp(step-s, 1.15cqi, step-m)`, 8.3 px at 768 and 15 px at 1440.
- **Seen, not changed:** the fit buttons of Frame Geometry leave 2 to 3 px beside the numbers at 375. The narrow rule that sets this is older than the batch, and the presentation polish on the backlog covers it.
- After the corrections: `lint:theme` (28), `lint:compat`, `lint:liquid-syntax`, `test:theme-check` and `lint:records` pass. The 27 capturable fidelity specs were re-run; only HD1 0.0326, MD1 0.0687 and PW1 0.084 moved by more than 0.002, as before the corrections, with no overflow.
- **Popup (2026-12-24):** measured with its display mode switched on temporarily, with the user's permission, and restored with no change to `sections/overlay-group.json`. At 375 × 812, 375 × 667, 768 × 1024, 900 × 900, 1024 × 768 and 1440 × 900 nothing is clipped, overlaps or scrolls. The panel is 657 px high at 1440 (652 before). OV4 was re-run: 0.1336 to 0.1495, above the reporting threshold because the larger padding and gaps move the text; no overflow.

## BK4 — password page split into blocks (round 3)

**Status:** Parked — executed on 2026-12-24 and checked by the coordinator. Waiting on the independent review of round 3, which the user runs in a separate session.

**Authorization:** the user asked for the execution prompt and leaves design choices to the coordinator (2026-12-23). Handing the prompt to the implementer authorizes the batch, including section `main` of `templates/password.json`. No other merchant file.

**Outcome:** the last numbered settings of the theme are gone. With the current content the password page looks the same.

**Split:** `password`, 20 settings to 10.

- `label` (`textarea`) replaces 2 lines, and `focus_lines` (`textarea`) replaces 4.
- `_hero-annotation` theme blocks replace the 6 row settings, as in `sections/brand-hero.liquid`.
- `color_scheme`, `title`, `subtitle`, `image`, `readout`, `band_image` and both paddings stay.

**Not split, decided by the coordinator:** `featured-frames` (its products come from a collection), `optician-endorsement` and `help-banner` (single content). They have no numbered setting, and a merchant would have nothing to add or reorder. `frame-geometry` waits, because it is eyewear content and the user has not fixed what the store sells ([backlog](backlog.md)).

**Dependencies:** SP3 is committed, because both batches change `sections/password.liquid`. `npm.cmd run shopify:dev` runs.

**Implementation surface:** `sections/password.liquid`, `snippets/ring-stage.liquid`, `templates/password.json` (section `main` only), `locales/en.default.schema.json` (only keys this batch adds or leaves unused), `assets/tailwind.output.css` through `build:tw` only, the PW1, PD1a, AB1, BL1 and CN1 fidelity reports, `docs/agent/context.md`.

**Method:**

1. `password` captures `{% content_for 'blocks' %}` once at the top, outside every condition, and passes it to `ring-stage` as `spec_blocks`; `focus_lines` goes to the parameter of that name. The schema accepts only `_hero-annotation`.
2. `max_blocks` is the highest number of rows, up to 6 and at least 3, whose text clears the ring, the readout and the frame lines at every measured width where the rows show. Three rows are the current content.
3. The `.password-hero__specs-row`, `-term` and `-val` rules give way to rules for `.hero-annotation`, `__term`, `__value`, `--solo` and `--placeholder` inside `.password-hero__specs-list`, with the same values. A value without a label stays in the value column. The CSS change goes no further.
4. The multi-line label is split into lines as in `snippets/listing-hero.liquid`; blank lines are skipped, and a blank label renders nothing.
5. `ring-stage` loses `spec_1..3_*` and `focus_line_1..4` with their markup, because no caller is left. `spec_blocks`, `focus_blocks` and `focus_lines` stay.
6. Unused locale keys go; new labels and info texts use locale keys.

**Estimate:** 4 source files and 5 fidelity re-runs, one session.

**Checkpoint:** the end of the batch. Stop earlier if a value cannot move one to one, or if a fix needs a method not listed here.

**Bar:** judged with the development store's content at 375, 768, 900, 1024, 1200 and 1440 CSS px. Must fix: lost, changed or reordered content; a position or size difference over 1 px, or any type or colour difference, on the password page, the product gallery or the brand hero pages; an empty list, dash or element without content; a row that touches the ring, the readout or a frame line at the allowed number of rows; a failing validator. Accepted residue: defects that exist before the batch.

**Review tier:** Ask, as part of the independent review of round 3.

**Fidelity:** n/a — a structure change that must not alter the look, not a build against a design target. Regression record: PW1, and PD1a, AB1, BL1 and CN1 because they use `ring-stage`.

**Acceptance checks:**

1. `password` has 10 settings with an id, none numbered, and one accepted block type; no section in `sections/` has a numbered setting id.
2. In `templates/password.json` only `main` changes, and the rendered text and its order are the same.
3. Before and after measurements agree within the bar on /password, the product page, About, Contact and the blog.
4. Edge states: no row, label only, value only, both blank, the maximum number of rows; blank and one-line `label` and `focus_lines`. None leaves an empty element, clipping or overlap. Temporary template edits are reverted.
5. A repository search finds no consumer of a removed setting, parameter, class or locale key.
6. `lint:theme`, `lint:compat`, `lint:liquid-syntax`, `lint:i18n`, `test:theme-check`, `lint:records`, `lint:doc-paths` and Prettier pass; `build:tw` leaves the compiled CSS matching the source; `test:layout` reports no new issue except the `shop.app` message.
7. The five 1440 fidelity ratios stay within 0.002 of the committed ones.
8. The user checks the blocks in the editor in the final browser pass.

### Execution log (BK4)

- Task 1 (Baseline): done — recorded positions, sizes, type, colour, and password row clearances at 375, 768, 900, 1024, 1200 and 1440 CSS px across `/password`, `/products/casual-knitted-shirt3`, `/pages/about?view=about`, `/pages/contact?view=contact`, and `/blogs/news` in `.tmp-bk4/baseline.json` (10.5 s).
- Task 2 (`sections/password.liquid`, schema, locales, `templates/password.json`): done — captured `{% content_for 'blocks' %}` (`_hero-annotation`), replaced `label_line_1..2` with `label` and `focus_line_1..4` with `focus_lines` (10 settings with id remain), replaced `.password-hero__specs-row/-term/-val` CSS with `.hero-annotation*` rules, migrated section `main` of `templates/password.json` and `locales/en.default.schema.json`.
- Task 3 (Row limit): done — cloned 3–6 rows in browser at 768, 900, 1024, 1200 and 1440 CSS px; 3 rows clear the ring (`+10.32 px` text / `+2.34 px` dash at 768), right frame (`+5.73 px`) and readout (`+215.31 px`) everywhere, while 4 rows touch/overlap the ring at 768 (`-0.52 px` text / `-7.82 px` dash); set `"max_blocks": 3`.
- Task 4 (`snippets/ring-stage.liquid`): done — removed `spec_1..3_*` and `focus_line_1..4` parameters, doc lines and fallback markup; `brand-hero` and `product-gallery` pass only retained parameters.
- Task 5 (Consumer & numbered-id search): done — `Select-String` across `sections/`, `snippets/`, `blocks/`, `templates/`, `locales/` found 0 consumers of removed settings, parameters, classes (`password-hero__specs-row/term/val`), or locale keys; `sections/*.liquid` schema scan found `numberedSettingIdsCount=0`; `password` has 10 settings with id, `max_blocks: 3`, and 1 block type (`_hero-annotation`).
- Task 6 (Post-edit measurements vs baseline): done — initial `subgrid` change shifted `dd[2]` (`LENS GREY`) by `4.10 px`; restored `display: flex` on `.password-hero__specs-list` and per-row `grid-template-columns: minmax(4.6cqi, auto) auto` on `.hero-annotation` (with `grid-column: 2` on `.hero-annotation__value`) per Method 3, then re-ran comparison: `0.00 px` max geometry delta and `0` type/colour failures across all 600 checked elements on `/password`, `/products/casual-knitted-shirt3`, `/pages/about?view=about`, `/pages/contact?view=contact`, and `/blogs/news` at all 6 widths; password clearances identical to baseline.
- Task 7 (Edge states): done — tested no row + blank `label`/`focus_lines`, label-only + value-only (in column 2) + both-blank + one-line `label`/`focus_lines` with empty lines, and only-blank row via temporary edits to `templates/password.json`; 0 empty elements, clipping, overlap, or overflow; reverted and confirmed via `git diff -- templates/password.json`.
- Task 8 (Validate): done — `build:tw` (`0` diff in `assets/tailwind.output.css`), `lint:theme` (`[stylesheet-spacing] 28 before baseline`), `lint:compat` (58 stylesheet blocks, 0 js blocks), `lint:liquid-syntax`, `lint:i18n`, `test:theme-check` (168 files, 0 offenses), `lint:records`, `lint:doc-paths`, and Prettier on all 5 changed files passed; `test:layout` reported 9 `newIssues`, all the known `shop.app` CSP framing message (1 per page); all 5 fidelity specs passed with `0.0000` delta (`PW1` 0.0840, `PD1a` 0.0449, `AB1` 0.0938, `BL1` 0.0868, `CN1` 0.0746) and overlays inspected. Removed `.tmp-bk4`; `shopify:dev` remains running on `http://127.0.0.1:9292`.

### Coordinator check (BK4, 2026-12-24)

- Diff read in full, validators and `build:tw` re-run: all pass. The rendered password page has the same text in the same order.
- The PW1, PD1a, AB1 and CN1 captures are byte-identical to the committed ones at every width. One BL1 capture differed at 768; a re-run gave the committed file again there and a different one at 1440, with the same ratio, so the BL1 captures vary between runs.

Unverified (deferred to user's final browser pass per acceptance check 8): Theme Editor block selection, reordering, and blank-block placeholder rendering (`request.design_mode`).
