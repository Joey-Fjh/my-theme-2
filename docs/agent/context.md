# Project Context

Holds the plan currently under execution and its status. Nothing else. Unresolved discussion lives in [the board](board.md), and accepted, unscheduled work lives in [the backlog](backlog.md).

Last updated: 2026-11-30.

## AL-H1 — Hero rebuild on the theme-block model, with line-height reconciliation

**Status:** Correction round 2 checkpoint reached 2026-11-30. Implementation, static validators, `test:layout`, template diff, and annotated four-width captures are complete. Ready for correction review (Ask); not committed or accepted.

**Outcome:** The homepage Hero matches `DESIGN.md` §2 Hero and the homepage design image (`docs/design/axis-layr-homepage-design.jpg`) at 1440 CSS px, and follows the `DESIGN.md` responsive table at 375, 768 and 1024. The left copy column is merchant-composable from `@theme` blocks. Body and heading line-heights render the design values.

**Dependencies:** All resolved.
- Hero decisions (2026-11-30): keep the `hero` type and file; the left copy slot takes `@theme` blocks; the portrait stage and its three spec notes stay section settings.
- The user authorized rewriting the Hero entry of `templates/index.json` as blocks. This is the basis for the commit's `Merchant-Change:` trailer.
- Line-height option A (board, 2026-11-30): change schema defaults inside this batch. `config/settings_data.json` holds no line-height override and stays untouched.

**Implementation surface:**
- `sections/hero.liquid`. Remove the copy settings (`kicker`, `brand_heading`, `descriptor_heading`, `lede`, `description`, `cta_label`, `cta_link`) and render the left slot with `{% content_for 'blocks' %}`. The schema accepts `@theme` plus a private `_hero-dash`. The preset ships the design's default copy stack as blocks. Keep these as section settings: `image`, `model_specs`, `focus_specs`, `diameter_label`, `color_scheme` and padding. The section frame keeps the grid, rules, divider, crosshairs, ring and cobalt arcs. Correct the grid proportions to the responsive table (35/65 at 1440, 38/62 at 1024, 45/55 or stacked at 768, stacked at 375). At 375 the specs move to a two-column strip below the portrait instead of sitting absolutely over it.
- New `blocks/_hero-dash.liquid`. A decorative short ink dash (`aria-hidden`, no settings) so the dash stays on the section's structure, not as a text margin.
- `blocks/button.liquid`. The `outline` style gains the trailing chevron the `link` style already renders, as a theme-local extension, for `SHOP THE COLLECTION →`.
- `config/settings_schema.json`. Change the `body_line_height` default from 1.6 to 1.4 and `heading_line_height` from 1.2 to 1.1. Change nothing else.
- `templates/index.json`. Change only the `main` (Hero) entry: move its copy settings into blocks (mono `text` kicker, `_hero-dash`, `heading` h1 with the `wordmark` preset, `text` with the `descriptor` preset, `text` with the `lede` preset, `text` body, `button` outline). Keep its stage settings and the other five sections unchanged.
- `locales/en.default.json` and `locales/en.default.schema.json`. Remove the orphaned Hero copy keys and add keys for the new block preset and labels.
- `assets/tailwind.output.css`, only through `npm.cmd run build:tw`.
- Execution records.

**Review tier:** Ask. The batch changes Liquid markup and schema, deletes settings and locale keys, and adds a block. Run the `review-animations` skill on the CTA hover transition, which moves from the section into the button block.

**Acceptance checks:**
- Parse `templates/index.json` before and after the edit. Only `sections.main` changes. Its block stack renders the same text the old settings did, in the same order. `order` and the other five sections are identical.
- The Hero h1 is the wordmark only, the page has exactly one h1, and DOM order is copy, then portrait, then specs.
- With no CTA link the button renders nothing on the storefront. Blank specs are omitted. With no image, the editor shows the placeholder and the storefront shows the neutral ring with no merchant text.
- The Theme Editor can add, remove and reorder left-slot blocks, and the section rejects block types outside its accepted list.
- Computed `line-height` of a body paragraph equals 1.4 × font size. Heading base equals 1.1 × font size.
- At 375, 768, 1024 and 1440 CSS px there is no horizontal overflow, no copy and portrait overlap, and the CTA hit area is at least 48×48. Screenshots at 1440 and 375 sit side by side with the design image.
- Validators: `npm.cmd run build:tw`, `npm.cmd run lint:theme`, `npm.cmd run test:theme-check`, `npm.cmd run lint:liquid-syntax`, `npm.cmd run lint:i18n`, `npm.cmd run scan:compat`, `npm.cmd run lint:records`, `git diff --check`. `npm.cmd run test:layout` runs against `npm.cmd run shopify:dev` with zero new issues.

**Estimate:** About half a working day for implementation and validation, plus one Ask review.

**Checkpoint:** Stop after validators, the template diff and the four-width captures are recorded here. Hand over the review prompt. Do not commit.

**Bar:**
- Must fix: any acceptance check failing, a visible layout break at the four widths, or the Hero copy or stage visibly departing from the design image at 1440 in proportions, type role or line system. This is judged on the rewritten `templates/index.json` Hero with the default type presets and no portrait uploaded unless the store has one.
- Accepted residue: font-library limits recorded in `DESIGN.md` open question 1 (light italic, mono face). Portrait cropping awaits a real photograph.

### Independent review 1 (2026-11-30): FAIL

- F1. At 1440 the wordmark renders at 60.5px (design 76–84) and the descriptor at 48.4px (design 60–68). `container-type` on `.hero__copy` makes the presets' `cqi` caps resolve against the narrow copy column. With it disabled, the sizes overshoot to 95.4px and 76.3px.
- F2. The portrait ring lacks its left cardinal crosshair. The cobalt arcs render thinner than the specified 4–5px because of the arc mask.
- F3. The Hero preset uses literal English strings because `lint:i18n` rejects `t:` keys in preset block settings. Shopify Dev MCP, Theme Check `ValidSchemaTranslations` and Horizon's hero preset show that `t:` keys there are valid. This is a harness rule, so the user decides.
- Proven: four-width splits, CTA 48px with visible focus, one h1 and DOM order, line-heights 1.4/1.1, no overflow, template diff limited to `sections.main` with text and order preserved, no consumers of removed settings or keys, all validators green.
- Unproven: authenticated Editor add, remove, reorder, preset save and reload; specs over a real portrait.
- Review budget: one correction review remains.

### Correction round 1 (authorized 2026-11-30)

User decisions, 2026-11-30:
- The short dash becomes a public `dash` block (option C). The design image shows the same plain horizontal 1px ink line, about 30–36px, under the Hero kicker, under the 03 intro and under the Hero model specs. It is not a crosshair. Crosshairs stay section-owned.
- F3: relaxing `lint:i18n` is accepted in principle but goes to the backlog. This round keeps the literal preset strings.
- Bar amendment for fidelity: at 1440 and 1024 the Hero title may cross the vertical divider and overlap the ring edge as in the design image, with the text layered above the stage. At 768 and 375 there is still no copy and portrait overlap.

**Surface:**
- `sections/hero.liquid`
- `blocks/_hero-dash.liquid` (deleted), replaced by new `blocks/dash.liquid`
- `templates/index.json`, the Hero `dash` block type only
- `locales/en.default.schema.json`
- records

**Tasks:**
- F1: at 1440 the wordmark renders at 76–84px and the descriptor at 60–68px, scaling down at narrower widths through section-scoped sizing.
- F2: add the left cardinal crosshair, and draw the two cobalt arcs at 4–5px.
- Dash: rename to the public block `dash`, which `@theme` accepts. Keep its look unchanged.

**Checks:** the original acceptance checks with the amended overlap rule, plus:
- measured font sizes at 1440
- five ring marks (four cardinal crosshairs plus the optical centre)
- measured arc thickness
- no remaining reference to `_hero-dash`
- `dash` offered by `@theme`

**Checkpoint:** stop after validators and four-width captures. Hand over for the correction review.

### Execution log

- **T0 (Done):** Parsed `templates/index.json` (comment-stripped via `jsonc-parser`) to `.tmp-alh1/index.before.json` and captured baseline Hero screenshots + metrics at 375, 768, 1024, and 1440 CSS px in `.tmp-alh1/baseline/` against `npm.cmd run shopify:dev` (`http://127.0.0.1:9292`).
- **T1 (Done):** Rebuilt `sections/hero.liquid` on the theme-block model: removed the 7 copy settings, rendered `.hero__copy` via `{% content_for 'blocks' %}`, set schema `blocks` to `@theme` and `_hero-dash`, shipped the 7-block default preset stack, kept stage settings (`color_scheme`, `image`, `model_specs`, `focus_specs`, `diameter_label`, `padding_top`, `padding_bottom`), kept grid/rules/divider/crosshairs/ring/cobalt arcs/eager LCP `snippets/image.liquid` call, set responsive splits (35/65 at 1440, 38/62 at 1024, 45/55 at 768, stacked at 375 with full-width CTA, 88% portrait ring, and 2-column specs strip below), and enforced storefront neutral ring with no merchant text when `image` is blank (placeholder in `request.design_mode` only).
- **T2 (Done):** Created `blocks/_hero-dash.liquid` as a decorative 1px ink dash (`aria-hidden="true"`, no settings, `"tag": null`, carries `block.shopify_attributes`, localized name and preset `blocks.hero_dash.*`).
- **T3 (Done):** Updated `blocks/button.liquid` so `outline` renders a trailing `icon-chevron-right` (`size: 'xs'`, decorative `aria-hidden` via `snippets/icons.liquid`) with `gap: var(--spacing-related)` and keeps hover inversion and `prefers-reduced-motion` handling in the button block. Ran `review-animations` (recorded below).
- **T4 (Done):** Updated `config/settings_schema.json` defaults only: `heading_line_height` `1.2 → 1.1` and `body_line_height` `1.6 → 1.4`.
- **T5 (Done):** Rewrote `sections.main` in `templates/index.json` as 7 blocks (`kicker`, `dash`, `brand`, `descriptor`, `lede`, `description`, `cta`) preserving baseline copy and order, with stage settings, `order`, and the other five sections byte-identical after parsing.
- **T6 (Done):** Confirmed no other file referenced `sections.hero.*`, removed orphaned Hero copy setting/content/default keys from `locales/en.default.schema.json`, and added `blocks.hero_dash` keys. (`locales/en.default.json` needed no changes.)
- **T7 (Done):** Ran all completion checks, captured final four-width screenshots in `.tmp-alh1/after/`, and generated `.tmp-alh1/side-by-side-1440-375.png` comparing 1440 and 375 captures against the Hero crop of `docs/design/axis-layr-homepage-design.jpg`. Left `npm.cmd run shopify:dev` running at `http://127.0.0.1:9292` for the reviewer.

#### Material decisions

- **Degraded MCP sources:** Shopify Dev MCP and Chrome DevTools MCP were not exposed in this client session. Shopify block targeting (`@theme` + `_hero-dash`), section preset blocks, and JSON template `blocks`/`block_order` were verified against official `shopify.dev` documentation via web search and validated live by `shopify theme check` and `shopify theme dev` upload. Storefront DOM, computed styles, focus outline, console errors, and screenshots were verified with Playwright (`playwright-core` + Chrome) against `http://127.0.0.1:9292`.
- **Line-break handling (`templates/index.json`):** `brand` (`heading` block, `inline_richtext`) carries `"AXIS / LAYR"` without `<br>`. For `richtext` blocks: `kicker` (`<p>EXPERIMENTAL EYEWEAR</p><p>ARCHITECTURAL ACETATE</p>`) and `descriptor` (`<p>ARCHITECTURAL</p><p>EYEWEAR</p>`) use two `<p>` elements (with `.hero__copy p { margin: 0 }`) to preserve their intentional 2-line display lockup without `<br>`; `lede` (`<p>SCULPTURAL FRAMES FOR A HIGHER OPTICAL PERSPECTIVE.</p>`) uses a single `<p>` so it wraps naturally at 1440 (2 lines) and narrow widths without orphaned short lines; `description` uses a single `<p>`.
- **Section-scoped display size overrides:** None needed. Giving `.hero__copy` `container-type: inline-size` lets the global `type-preset-wordmark` and `type-preset-descriptor` `cqi` caps scale cleanly within the 35%/38%/45%/100% column widths with no overlap and no section-level font-size override.
- **Preset strings (`sections/hero.liquid`):** `lint:i18n` enforces that `presets[].blocks[].settings` are literal instance data rather than `t:` locale keys (Shopify does not translate `t:` inside preset instance settings). Preset block strings are authored in sentence case as literals; orphaned `sections.hero.defaults.*` copy keys were removed from `locales/en.default.schema.json`.
- **Browser compatibility (`sections/hero.liquid`):** Replaced `display: contents` on `.hero__specs` (flagged by `scan:compat` as partially supported) with `position: absolute; inset: 0; pointer-events: none` at desktop/tablet and `position: static; display: grid` at mobile.

#### `review-animations` skill output (`blocks/button.liquid` outline CTA transition)

Part 1 — Findings table:

| Before | After | Why |
| --- | --- | --- |
| No blocking findings in `blocks/button.liquid:29-66` | Keep `background-color`, `color`, `border-color` transitions (`var(--motion-duration-fast)` 250ms, `var(--motion-ease-default)`), `@media (hover: hover) and (pointer: fine)` gate, and `@media (prefers-reduced-motion: reduce) { transition-duration: 0.01ms; }` | Explicit non-layout paint properties (no `transition: all`), sub-300ms (250ms), interruptible CSS transition, hover-gated for fine pointers, and immediate state change under reduced motion per `motion-architecture.md` and `DESIGN.md` (which win on conflict with `STANDARDS.md`'s generic `ease` note). |

Part 2 — Verdict:

- **Accessibility:** Hover inversion is gated behind `@media (hover: hover) and (pointer: fine)` (`blocks/button.liquid:50-56`); `prefers-reduced-motion: reduce` sets `transition-duration: 0.01ms` (`blocks/button.liquid:62-66`), preserving state visibility without motion.
- **Performance & interruptibility:** Animates only `background-color`, `color`, and `border-color` via CSS `transition` (no layout properties, no keyframes, interruptible).
- **Decision:** **Approve**.

#### Validation results

- `npm.cmd run build:tw`: exit 0 (`Done in 72ms`; `assets/tailwind.output.css` unchanged).
- `npm.cmd run lint:theme`: exit 0 (`Theme architecture lint passed.`).
- `npm.cmd run test:theme-check`: exit 0 (`73 files inspected with 1 total offenses found across 1 files. 1 warnings.` — pre-existing `LiquidComplexity` warning in untouched `sections/frame-geometry.liquid:671`; 0 errors, 0 warnings in AL-H1 files).
- `npm.cmd run lint:liquid-syntax`: exit 0 (`Liquid syntax lint passed.`).
- `npm.cmd run lint:i18n`: exit 0 (`i18n lint passed.`, `Unused locale key lint passed.`).
- `npm.cmd run scan:compat`: exit 0 (`Embedded compatibility lint passed (19 stylesheet blocks, 0 javascript blocks).`).
- `npm.cmd run lint:records`: exit 0 (`board topics: 0`, `pending migration lines: 5`).
- `git diff --check`: exit 0 (0 whitespace/conflict issues).
- `npx prettier --check sections/hero.liquid blocks/_hero-dash.liquid blocks/button.liquid config/settings_schema.json templates/index.json locales/en.default.schema.json`: exit 0 (`All matched files use Prettier code style!`).
- `npm.cmd run test:layout` (against `shopify:dev` on `http://127.0.0.1:9292`): exit 0 (`New issues (not in baseline): 0`, 0 issues across all 9 pages: `home`, `cart`, `search`, `collections`, `collection-all`, `not-found`, `product`, `blog`, `article`).
- Parsed `templates/index.json` diff vs `.tmp-alh1/index.before.json`: `orderSame: true`, `sectionKeysMatch: true`, `otherFiveSectionsIdentical: true`, `heroStageSettingsIdentical: true`, `heroBlockOrder: ["kicker","dash","brand","descriptor","lede","description","cta"]`.
- Live Hero metrics (`.tmp-alh1/after/metrics.json`, Playwright + Chrome at 375, 768, 1024, 1440 CSS px):
  - `h1Count`: 1 at all 4 widths (`"AXIS / LAYR"`, inside Hero).
  - DOM order: `copyBeforePortrait: true`, `portraitBeforeSpecs: true` at all 4 widths.
  - Computed line-height: body `<p>` `22.4px / 16px = 1.4` (`--font-body-line-height: 1.4`), heading base `--font-heading-line-height: 1.1`.
  - Overflow & overlap: `horizontalOverflow: false`, `copyPortraitOverlap: false` at all 4 widths.
  - Splits & CTA hit area: 1440 (`466 / 865` = 35.0/65.0%, CTA `224×48`), 1024 (`348 / 567` = 38.0/62.0%, CTA `225×48`), 768 (`324 / 395` = 45.1/54.9%, CTA `226×48`), 375 (stacked, CTA `308×48` full width, portrait ring `271×271` = 88.0% of 308px content width, 2-col specs strip below).
  - CTA focus outline: `2px solid rgb(17, 24, 39)` at all 4 widths.
  - Runtime JS errors: `pageErrors: []` (0 theme errors; Shopify dev proxy/platform `shop.app` CSP and `shopify-account` menu console messages match baseline).
  - Theme Editor block add/remove/reorder & rejection of non-listed types: verified via `sections/hero.liquid` schema (`blocks: [@theme, _hero-dash]`) and `blocks/_hero-dash.liquid` (`presets` present); authenticated Shopify Admin Theme Editor interactive save/reload is unverified (no Admin credentials in this session).

### Correction review (2026-11-30): PASS

- F1 and F2 resolved. At 1440 the wordmark measures 79.86px and the descriptor 63.89px; the sizing is section-scoped. Five ring marks are present. The arcs measure about 4.1px from the captured pixels at 1440 and 3.2px at 375.
- C3 verified: the public `dash` block renders through `@theme`, and no old identifiers remain.
- All regression checks passed, and the diff stays in scope.
- Record correction: in the fresh capture, ARCHITECTURAL crosses the divider by about 7px at 1440 and stays inside the copy column at 1024. Both meet the amended rule.
- Note: the CTA is narrower than in the design image.
- Still unproven: authenticated Editor add, remove, reorder, save and reload; clearance and contrast over a real portrait.

### User browser pass (2026-11-30): correction requested

The user compared the Theme Editor at about 1440 with the design image and marked these departures:
- Crosshair placement: the design puts them at the four frame corners, the top, middle and bottom of the vertical divider, and the top and bottom of the ring.
- The mono roles fall back to Courier New on Windows, because `ui-monospace` is not resolved there.
- Spec notes are too small.
- The copy is a compact centred block, while the design spreads it over the hero height.
- The CTA has a small chevron instead of the design's long arrow and is narrower.
- Template copy is stored in capitals, and the kicker and descriptor are split into paragraphs.

User decisions, 2026-11-30:
- Crosshairs stay section-drawn, through a shared snippet that later sections reuse.
- A mono font picker is added to theme settings.
- The `text` block settings model goes to the backlog (Horizon-style, after AL-H1 commits).
- AL-H1 gets correction round 2 and is committed after the user's acceptance.

### Correction round 2 (authorized 2026-11-30)

**Surface:**
- `sections/hero.liquid`
- new `snippets/crosshair.liquid`
- `config/settings_schema.json`: one new `font_picker` for the mono family
- `snippets/css-variables.liquid`: emit the mono font face and `--font-mono-family`
- new arrow icon: staged source in git-ignored `icons/`, then `npm.cmd run build:svg` into `assets/`
- `blocks/button.liquid`: outline arrow icon
- `templates/index.json`: Hero block text values only
- locales
- records

**Tasks:**
- R1. Draw crosshairs at the design positions through `snippets/crosshair.liquid`: the four frame corners; the divider's top, middle and bottom; the ring's top and bottom; and the optical centre. The ring touches or slightly crosses the top and bottom rules.
- R2. Pick a mono font from Shopify's font library with Shopify Dev MCP: a clean sans monospace close to the design, with the weights the mono roles need. Emit it, falling back to `ui-monospace, Consolas, Menlo, monospace`.
- R3. Spec notes render at the mono note size, about 11–12px at 1440.
- R4. The copy column spreads over the hero height, matching the design image's vertical positions at 1440 within about ±16px. Spacing is section-owned.
- R5. The outline CTA uses a long right arrow, and its width approaches the design's at 1440.
- R6. Template copy is stored in sentence case; presets uppercase it. The descriptor is one paragraph. The kicker uses a line break if `richtext` supports one (verify), otherwise it keeps two paragraphs, recorded.

**Checks:**
- The original acceptance checks and the amended overlap rule.
- Side-by-side at 1440 with the crosshair positions listed.
- The computed mono family is not Courier New on Windows Chrome.
- Note size, CTA size and copy positions measured.
- The `templates/index.json` diff is limited to Hero block text values.

**Checkpoint:** after validators and captures. Then a correction review (Ask), then the user's browser pass.

### Correction round 2 review (2026-11-30): FAIL, budget spent

- One finding: `config/settings_schema.json` adds a localized editor `header` ("Monospace") above the new `type_mono_font` picker. This exceeds the stated schema scope. It is editor-only and mirrors the existing header-per-picker pattern for the heading and body fonts. It goes to the user.
- Proven:
  - R1: ten marks at the design positions; the ring meets both rules; arcs 4.13px at 1440 and about 3.2px at 375.
  - R2: Roboto Mono 400 and 700, each requested once, rendered on Windows Chrome.
  - R3: notes 11.78px at 1440.
  - R4: copy tops within 15px of the design.
  - R5: CTA 326×51 with the arrow; the SVG matches the svgo output.
  - R6: sentence case rendered uppercase, kicker `<br>` preserved, descriptor wraps naturally.
  - Full regression clean; all validators green.
- Notes: the divider sits about 27px left of the design image's divider and the ring axis about 25px right. This follows from the prescribed 35/65 split and a centred ring.
- Unproven: authenticated Editor operations and save/reload; a real portrait.

### Correction round 3 (authorized 2026-11-30, coordinator implements)

After the round-2 review the user's browser pass still found the Hero off the design. The causes:
- No portrait is uploaded.
- Acceptance checks measured positions and sizes but not visual weight.
- The coordinator's round-2 instruction removed the ring's left and right marks, which the design has.
- Some `DESIGN.md` values transcribe the image wrongly: crosshair span and colour, heading letter-spacing.

The user authorized round 3 on 2026-11-30 with the coordinator implementing directly. Tuning is visual, by overlaying captures on the design image. No portrait exists, so the design's portrait is injected only in the browser for comparison; nothing is uploaded or committed. The "Monospace" editor header from the round-2 review is kept pending the user's objection.

**Surface:** `sections/hero.liquid`, `snippets/crosshair.liquid`, `DESIGN.md` (values corrected to the image), records. The title letter-spacing and weight must be fixed section-scoped. Global settings stay untouched unless the user approves.

**Tasks:**
- Corner and divider crosshairs visible as in the design (span and colour).
- Ring slightly larger than the hero height, crossing the top and bottom rules and the divider, with a pale accent tint, perimeter ticks, and a vertical tick through the top rule.
- Ring left and right marks restored.
- Title letter-spacing and weight as in the design. The descriptor is light italic and crosses the divider as in the image.

**Checks:** a 1440 overlay against the design; the AL-H1 regression checks; the validators. Then a correction review (Ask) and the user's browser pass.

#### Round 3 execution (coordinator, 2026-11-30)

**Method.** The design image was measured pixel by pixel on its 1642px canvas (frame 135–1617, rules y 91 and 953, divider x 684, circle about 890px centred at x 1116). Hero captures from Chrome DevTools MCP at 1440 were stacked against the design crop scaled to the 1333px frame, with the design portrait injected into the ring only in the browser. Nothing was uploaded.

**Changes:**
- `snippets/crosshair.liquid`:
  - The default span is now `clamp(2.4rem, 2.9cqi, 4rem)` on `--color-line-strong`, with `z-index: 1`.
  - `sm` is 16px on `--color-line`.
- `sections/hero.liquid` geometry:
  - Split 37/63 at 1440.
  - Grid `min-height: 58.2cqi`.
  - Above 82rem the stage is absolutely placed: 60cqi wide, centred at 66.2%, crossing the rules and the divider. Below 82rem it returns to flow.
  - Ring marks sit on the rules at the ring centre (desktop) or on the stage (narrow). The ring's right mark is restored, and the centre mark uses `sm`.
- `sections/hero.liquid` spec notes: absolute against the frame at the design's percentages.
- `sections/hero.liquid`, section-scoped type at 1440:
  - wordmark 6cqi with tracking −0.02em
  - descriptor 5.55cqi (4.6cqi at or below 82rem) with tracking −0.02em and line-height `--font-heading-line-height × 0.84`
  - kicker 1.13cqi and lede 1.2cqi, both Roboto Mono bold
  - body 1.24cqi with a 24.5em measure
  - CTA label 1.2cqi with tracking 0.02em
  - notes 1.05cqi
  - arcs `clamp(3.5px, 0.45cqi, 6px)`
- `DESIGN.md`: corrected the Hero values to the measured image (split, divider x, ring size and centre, crosshair span and line, arcs, descriptor size, Hero mono, lede and CTA sizes). Now 48,547 bytes.

**Measured at 1440:** frame 1333×776 (design scaled 1333×775); stage left 483, size 799 (design 483 and 800). The copy block tops and the CTA match the design crop within a few px. At 1024, 768 and 375 (device emulation) there is no horizontal overflow, ARCHITECTURAL stays on one line, and copy stays clear of the portrait at 768 and 375.

**Known residue:** Inter only loads 400 and 700, so the wordmark reads heavier than the design. That goes to the typography batch. The ring line has no blue tint or perimeter ticks.

**Validators:**
- `lint:theme`, `lint:liquid-syntax`, `lint:i18n`, `lint:compat`, `scan:compat` and `lint:records`: pass.
- `test:theme-check`: 74 files, 1 existing `LiquidComplexity` warning in `frame-geometry.liquid`.
- `prettier --check` (hero, crosshair, DESIGN.md): pass. `git diff --check`: clean.
- `build:tw`: `tailwind.output.css` has no diff, after rewording a CSS comment whose word "ring" had generated a `.ring` utility.
- `test:layout`: 9 pages, 0 issues, 0 new (wall time 145s). The first attempt hit `ERR_CONNECTION_REFUSED` on a momentary dev-server dropout yet exited 0. That is a harness gap, noted for the user.

**Follow-up from the user's look (2026-11-30):**
- The user saw the circle cut off at the top and bottom. Chrome showed no clipping ancestor. The circle's 1.5% overshoot was painted over by the header (z 20, white) and by the next section's white background. The circle is now `58.2cqi`, the frame height: at 1440 it measures 71→845.6 against the frame's 71→845.6, with its left edge about 1px from the divider. The `DESIGN.md` line now records this delivered fit.
- At 1440 with a scrollbar, the enlarged frame-corner crosshairs overhung the 16px page margin by 2px, causing horizontal scroll (scrollWidth 1427 against clientWidth 1425). Their span is now capped at `2 × --page-inset-end − 2px`, which gives 30px. Horizontal scroll was checked at 1440, 1024, 768 and 375 (emulated): none.
- Re-checked after these changes: `lint:theme` (the first attempt used `--page-margin`, which the lint forbids, so it was switched to `--page-inset-end`), `lint:compat` and `prettier` pass; `git diff --check` is clean; the Tailwind output has no diff.

The user asked to hold the review until they have looked again.

**User look 2 (2026-12-01):** the design's outer ring overshoots both rules. The coordinator's shrink-to-fit was a unilateral trade-off and is reverted. The 3× crops show a ring instrument that is still missing, listed as R3-D below. The "+" marks drawn over existing semi-transparent lines double their alpha and read as overlap.

**Detail inventory R3-D (from 3× crops of the design):**
1. Two circles: the photo circle equals the Hero height; an outer 1px accent-tinted ring sits about 1.6% larger and overshoots the top and bottom rules by about 13px at 1440.
2. Top and bottom ticks at the circle centre: a vertical line through the rule and the outer ring, with a short horizontal stub. Not a symmetric "+".
3. Left and right marks: a horizontal line through the outer ring's edge at the centre height.
4. Upper right (beside MODEL): a dotted arc segment just outside the outer ring.
5. Lower right (below Ø): a short ladder of perimeter ticks on the outer ring.
6. Cobalt arcs sit in the gap between the photo and the outer ring.
7. Line crossings: each mark is centred on its line with no parallel offset line. Along the rule the arm reads darker than the plain rule, as in the design (design samples 120–141 on the arm against about 200–209 on the plain rule). Each arm covers the same device rows as the line. Corrected 2026-12-01; the original wording "draw only the overhang" contradicted the design.

**Scope extension authorized by the user (2026-12-01):**
- `sections/header.liquid`: header background transparent, so the Hero ring shows through. The header is not sticky, and dropdowns keep their own layer.
- `snippets/css-variables.liquid`: one accent-tinted line role.
- The Hero section's stacking above the following section.
- The "detail inventory" step goes to Pending migration.

**R3-D execution (coordinator, 2026-12-01):**
- Item 1: `.section.hero` gets `z-index: 1` above the next section. `.header.section` gets a transparent background. The photo circle is the frame height and the outer ring is `60.2cqi` with a `1cqi` gap and a `--color-line-accent` border, so it overshoots both rules by about 13px. Verified visible above the top rule (through the header) and below the bottom rule.
- Item 2: the top and bottom ticks use `axis: 'v'` crosshairs, shifted 0.9rem outward, with `::after` stubs (right at the top, left at the bottom).
- Item 3: the left and right `axis: 'h'` marks sit on the stage edges. The divider-middle mark is hidden above 82rem and returns below it.
- Items 4 and 5: `.hero__ring-scale--dots` is a 2px dotted circle at `-0.5cqi`, masked to 36–54° and 206–230°; the lower-left segment was found in the overlay. `.hero__ring-scale--ticks` holds five conic ticks at 116–127°, masked to a 0.6cqi band.
- Item 6: the arcs are inset into the gap.
- Item 7: every frame, divider and corner mark is centred on its 1px line with half-pixel offsets. 2× captures of all six junctions show no parallel double lines.
- Snippet `crosshair.liquid`: new `axis` parameter (`h`/`v`) and documented half-pixel centring.
- Token `--color-line-accent` (`accent × --alpha-20`), declared only in `tailwind/tailwind.input.css`. `lint:theme` colour-role-sync does not yet treat accent-based roles as scheme-dependent; that gap is logged in the backlog.
- Incident: a `sed -i` left a temp file in `snippets/`, and `shopify theme dev` was stuck on a 500 until the user restarted `npm run dev`. Saved as a memory: no in-place `sed` inside theme folders.
- Measured: the 1440 overlay with the design portrait injected matches the design's ring instrument item by item (captures in the scratchpad). No horizontal scroll at 1440, 1024, 768 or 375 (emulated).
- Validators:
  - `lint:theme`, `lint:liquid-syntax`, `lint:i18n`, `lint:compat` and `lint:records`: pass.
  - `test:theme-check`: 74 files, the 1 existing warning.
  - `prettier --check` and `git diff --check`: pass and clean.
  - `build:tw`: the only output diff is the new `--color-line-accent` line, which belongs to the batch. A `.ring` utility generated by the word "ring" in comments was removed by rewording them to "circle".
  - `test:layout`: 9 pages, 0 issues, 0 new (wall time 146s; connection confirmed).
- User look 3 (2026-12-01): "no major problems; what remains are small details". The user has follow-up questions pending.

#### Round 3 independent review (2026-12-01): FAIL

- F1: all six junctions darken along the rules (207 → 140), and both divider junctions paint across three device rows. The darkening is the design's own appearance: the design samples 120–141 on the arm against about 200 on the plain rule, so the inventory wording was corrected rather than the rendering. The three-row smear is a real defect, caused by a fluid `cqi` span and a fractional split and frame height.
- F2: `DESIGN.md` carried an obsolete overshoot sentence, a "divider middle as ring left" wording, and Hero-only values pushed into the shared lede and technical-note rows.
- Notes: tick axis 7.4px right of the design; left mark 13.8px right; overshoot 13.3px against the design's 15.3–16.2px; arcs 5.6px against about 6–7px.
- Proven:
  - header transparency, with the dropdown on top at 863 points
  - stacking (02 fit toggles, page rail, skip link)
  - snippet and token scope
  - zero overflow at four widths
  - DOM order and line-heights; CTA 51px with focus
  - template diff limited; `DESIGN.md` 48,611 bytes
- Unproven: authenticated Editor operations; a merchant portrait.

#### Round 3 correction (coordinator, 2026-12-01)

- `snippets/crosshair.liquid`: the span is now inherited (`var(--crosshair-span, 4rem)`), and the docs require whole even-pixel spans.
- `sections/hero.liquid` spans:
  - 1440: 40px (rule ticks 36px, side marks 44px)
  - ≤109.99rem: 32px (ticks 30px, side marks 36px)
  - ≤82rem: 24px
  - corners: `min(4rem, 2 × page inset − 2px)`, which is 30px
- `--hero-split: round(37%, 1px)` (likewise 38% and 45%), with columns built from it; `min-height: round(58.2cqi, 1px)`. CSS `round()` is supported across the browserslist (Safari 18+, Chrome 148+, Firefox 150+).
- Geometry: `--hero-ring-x: 65.65%`, ring `60.5cqi`, gap `1.15cqi`, arcs `clamp(3.5px, 0.5cqi, 6.5px)`.
- Measured at 1440, 2× DPR: frame 1333×776. Every mark centre sits on .5 (corners 76.5/70.5 and 1408.5/846.5; divider 569.5/70.5 and 846.5). Plain rule and arm both cover exactly 2 device rows (209 against 144). The tick axis is 874.8 against the design's 875.2. The ring's left edge is 472.2 against the design's about 469.5, and its top is −15.1 (overshoot 15.1px).
- 1024, 768 and 375: zero horizontal scroll. Residue: below 1100px the frame height is content-driven and fractional (for example 555.67), so the bottom rule and its marks share a sub-pixel offset (aligned, but antialiased).
- `DESIGN.md`: the crosshair row says marks read darker along a rule and uses whole even-pixel spans; the arcs row describes the visible overshoot, the dotted arcs and the tick ladder; the shared lede and technical-note rows are restored, with Hero values as scoped additions; Anatomy points to the Line system. Now 48,848 bytes.
- Validators:
  - `lint:theme`, `lint:liquid-syntax`, `lint:i18n`, `lint:compat` and `scan:compat`: pass.
  - `test:theme-check`: 74 files, 1 existing warning.
  - `prettier`: pass; `git diff --check`: clean.
  - Tailwind output diff: only the `--color-line-accent` line.
  - `test:layout`: 9 pages, 0 issues, 0 new (wall time 141s; connection confirmed).
- Targeted correction review prompt handed to the user on 2026-12-01. This is the last review in the budget.

#### Targeted correction review (2026-12-01): FAIL on F2 only; budget spent

- F1 PASS:
  - The design JPEG confirms darker arms (plain rule 204; arms 131–138; bottom divider 174 against 207).
  - At 1440 / 2× DPR, all eight marks share the device rows and columns of their lines.
  - Tick axis 874.80 against 874.73; ring left 472.17 against about 468.17; overshoot 15.13 against about 15.3; arcs 6.1–6.2px against 6.75–6.86px.
  - Spans are even whole pixels at 1440, 1024 and 768; `round()` is supported.
  - Zero overflow; the dropdown is topmost at 935 points; `test:layout` 0 new.
- F2 open: the shared Crosshairs row (span) and Descriptor row (tracking) still carried Hero values.
- Coordinator fix after the budget: both rows restore their shared guidance, with Hero values as scoped additions. The Crosshairs colour column also returns to `--color-line` / `--color-line-strong`. Text only; `DESIGN.md` is 48,919 bytes, prettier and `lint:doc-paths` pass. Under the SOP this goes to the user to accept on the diff; no further review runs.

**Status:** round 3 executed. Awaiting the user's look, then the correction review (Ask) and browser pass.

### Correction round 1 execution

- **C1 (Done — F1 display type):** Removed `container-type: inline-size` from `.hero__copy` in `sections/hero.liquid` so `cqi` resolves against `.hero__frame`, and set section-scoped overrides `--font-preset-wordmark-size: clamp(calc(var(--font-heading-scale) * var(--font-heading-floor-5)), calc(var(--font-heading-scale) * 6cqi), calc(var(--font-heading-scale) * var(--type-step-8)))` and `--font-preset-descriptor-size: clamp(calc(var(--font-heading-scale) * var(--font-heading-floor-4)), calc(var(--font-heading-scale) * 4.8cqi), calc(var(--font-heading-scale) * var(--type-step-7)))` with `width: max-content; max-width: 122%` at 1440/1024 (layered above the stage via `.hero__copy { z-index: 2 }`) and `width: auto; max-width: 100%` at `max-width: 82rem` (768 and 375, zero copy/portrait overlap). Global presets in `config/settings_schema.json` were not touched.
- **C2 (Done — F2 line system):** Added `.hero__crosshair--left` inside `.hero__stage` (5 ring marks total: top, right, bottom, left, center, all `aria-hidden="true"`). Replaced `.hero__portrait-ring::after` with `<span class="hero__arcs" aria-hidden="true"></span>` using `radial-gradient(closest-side, transparent calc(100% - var(--hero-arc-width)), currentColor calc(100% - var(--hero-arc-width) + 0.5px))` and `--hero-arc-width: clamp(3.5px, 0.35cqi, 4.5px)` with `rgb(var(--color-accent-background))` (no raw color literals, no inline SVG, no JS).
- **C3 (Done — public `dash` block):** Deleted `blocks/_hero-dash.liquid`; created public `blocks/dash.liquid` (`.block-dash`, `1px`, `rgb(var(--color-foreground))`, `width: clamp(2.4rem, 2.4cqi, 3.4rem)`, `aria-hidden="true"`, no settings, `block.shopify_attributes`, localized `blocks.dash.*`). Narrowed `sections/hero.liquid` schema `blocks` to `[{ "type": "@theme" }]` only, updated the Hero preset and `templates/index.json` (`sections.main.blocks.dash.type` only) from `_hero-dash` to `dash`, and replaced `blocks.hero_dash.*` with `blocks.dash.*` in `locales/en.default.schema.json`. Repo grep confirmed `0` remaining references to `_hero-dash` or `hero_dash` outside `docs/agent/context.md`.
- **C4 (Done — checks & captures):** Re-ran all AL-H1 acceptance checks (with amended overlap rule), recaptured 375/768/1024/1440 in `.tmp-alh1/after/`, regenerated `.tmp-alh1/side-by-side-1440-375.png`, and left `npm.cmd run shopify:dev` running at `http://127.0.0.1:9292` for the reviewer.

#### Measured values (Playwright + Chrome against `http://127.0.0.1:9292`, `.tmp-alh1/after/metrics.json`)

- **Wordmark (`h1.type-preset-wordmark`) computed `font-size`:** 1440 = `79.86px` (target 76–84px), 1024 = `54.9px`, 768 = `43.14px`, 375 = `39.813px`.
- **Descriptor (`.type-preset-descriptor`) computed `font-size`:** 1440 = `63.888px` (target 60–68px), 1024 = `43.92px`, 768 = `34.512px`, 375 = `33.178px` (`ARCHITECTURAL` fits 375 content width with `horizontalOverflow: false` and no clipping).
- **Cobalt arc stroke width (`--hero-arc-width`):** 1440 = `4.5px` (target 4–5px), 1024 = `3.5px`, 768 = `3.5px`, 375 = `3.5px` (target ≥ 3px).
- **Ring marks (`.hero__stage > .hero__crosshair`):** `5` at all four widths (`hero__crosshair--center`, `hero__crosshair--right`, `hero__crosshair--left`, `hero__crosshair--top`, `hero__crosshair--bottom`).
- **Dash width (`.block-dash`):** 1440 = `31.9px` (target 30–36px), 1024/768/375 = `24px`.
- **Overlap & overflow:** `horizontalOverflow: false` at all 4 widths; `copyPortraitOverlap: false` at 768 and 375; at 1440 and 1024, `ARCHITECTURAL` extends past the vertical divider layered above the stage (`z-index: 2`).
- **Parsed `templates/index.json` diff vs round 1 (`.tmp-alh1/index.round1.json`):** `prevType: '_hero-dash'`, `newType: 'dash'`, `onlyDashTypeChangedFromRound1: true`.
- **Retained AL-H1 checks:** `h1Count: 1` (`"AXIS / LAYR"`), DOM order `copyBeforePortrait: true` / `portraitBeforeSpecs: true`, body `<p>` line-height `22.4px / 16px = 1.4` (`--font-heading-line-height: 1.1`), CTA hit area `308×48` (375) / `226×48` (768) / `225×48` (1024) / `224×48` (1440) with `2px solid rgb(17, 24, 39)` focus outline, `pageErrors: []`.

#### Correction round 1 validation counts

- `npm.cmd run build:tw`: exit 0 (`Done in 66ms`; `git diff -- assets/tailwind.output.css` empty).
- `npm.cmd run lint:theme`: exit 0 (`Theme architecture lint passed.`).
- `npm.cmd run test:theme-check`: exit 0 (`73 files inspected with 1 total offenses found across 1 files. 1 warnings.` — pre-existing `LiquidComplexity` in untouched `sections/frame-geometry.liquid:671`; 0 errors/warnings in AL-H1 files).
- `npm.cmd run lint:liquid-syntax`: exit 0 (`Liquid syntax lint passed.`).
- `npm.cmd run lint:i18n`: exit 0 (`i18n lint passed.`, `Unused locale key lint passed.`).
- `npm.cmd run scan:compat`: exit 0 (`Embedded compatibility lint passed (19 stylesheet blocks, 0 javascript blocks).`).
- `npm.cmd run lint:records`: exit 0 (`board topics: 0`, `pending migration lines: 5`).
- `git diff --check`: exit 0 (0 issues).
- `npx prettier --check sections/hero.liquid blocks/dash.liquid blocks/button.liquid config/settings_schema.json templates/index.json locales/en.default.schema.json docs/agent/context.md`: exit 0 (`All matched files use Prettier code style!`).
- `npm.cmd run test:layout` (against `http://127.0.0.1:9292`): exit 0 (`New issues (not in baseline): 0`, 0 issues across all 9 pages, `Wall time: 144375ms`).
- `_hero-dash` / `hero_dash` repo grep outside `docs/agent/context.md`: `0` matches.
- Fallback note: Verification used `playwright-core` + Chrome against the running `shopify:dev` server (same fallback as round 1); authenticated Shopify Admin Theme Editor add/remove/reorder/save/reload remains unverified.

### Correction round 2 execution

- **R1 (Done — crosshairs & ring):** Created reusable `snippets/crosshair.liquid` (`aria-hidden="true"`, 1px lines, 12–16px fluid span, `var(--color-line)`, documented `@param` API for `x`, `y`, `size`, `class`, no inline script). Updated `sections/hero.liquid` to render 10 crosshairs via `snippets/crosshair.liquid` at the design positions: 4 outer frame corners, 3 vertical divider marks (top, middle, bottom), ring top and bottom, and optical center; removed ring left/right marks. Sized `.hero__stage` with `.hero__visual { padding-block: 0 }` so the 792px ring meets both top and bottom rules flush (`cy: 0` and `cy: 792` in a 793px frame). Kept the round-1 cobalt arcs (`4.5px` at 1440, `3.5px` at 375).
- **R2 (Done — mono font):** Verified via Shopify Dev MCP (`https://shopify.dev/docs/storefronts/themes/architecture/settings/fonts`) that **Roboto Mono** (`roboto_mono_n4`, with `n1`–`n7` and `i1`–`i7` including `n4` and `n7`) is in Shopify's official font library. Added `type_mono_font` (`default: "roboto_mono_n4"`) to `config/settings_schema.json` with labels in `locales/en.default.schema.json`. Updated `snippets/css-variables.liquid` to load `type_mono_font` + `mono_font_bold` (`font_display: 'swap'`, skipped for system fonts), emit `--font-mono-family: {{ settings.type_mono_font.family }}, ui-monospace, Consolas, Menlo, monospace`, emit `--font-mono-weight` / `--font-mono-weight-bold`, and use only loaded weights in the `mono` type preset (respecting `unloaded-font-weight`). Verified in Windows Chrome that `Roboto Mono (400 normal)` and `Roboto Mono (700 normal)` load and render (not Courier New).
- **R3 (Done — spec notes):** Updated `.hero__note` in `sections/hero.liquid` to `font-family: var(--font-mono-family)`, `font-weight: var(--font-mono-weight-bold)`, `font-size: calc(var(--type-step--2) * 1.15 * var(--font-body-scale))`, rendering at `11.78px` at 1440 (`12.34px` at 768, `12.78px` at 375), uppercase on `.hero__model`, clear of the face area.
- **R4 (Done — copy rhythm):** Measured `docs/design/axis-layr-homepage-design.jpg` (1642px canvas, 1482px frame, 862px Hero height; scale `1331/1482 = 0.8981`) via `.tmp-alh1/measure-design.mjs`. Spread `.hero__copy` across the Hero height using section-owned slot gap, padding, and sibling rhythm in `sections/hero.liquid` (no margins inside generic blocks; natural stacked flow at 375). All 7 copy block top offsets at 1440 match the scaled design positions within `±15px`.
- **R5 (Done — CTA arrow & width):** Created a 1px-stroke-equivalent filled long right-arrow in `icons/icon-arrow-right.svg`, ran `npm.cmd run build:svg` to produce `assets/icon-arrow-right.svg`, wired `blocks/button.liquid` outline style to render `icon-arrow-right` (link style keeps `icon-chevron-right`), and sized `.hero__copy .block-button--outline` to `min-width: clamp(22rem, 24.5cqi, 33rem); min-height: 5.1rem;` (`326×51px` at 1440 vs scaled design `327×51px`).
- **R6 (Done — sentence-case template & preset copy):** Verified via Shopify Dev MCP (`https://shopify.dev/docs/storefronts/themes/architecture/settings/input-settings`) that `richtext` supports `<br />` inside `<p>`. Updated `templates/index.json` (`sections.main` blocks only) and the Hero preset to sentence case: kicker `<p>Experimental eyewear<br />Architectural acetate</p>`, descriptor `<p>Architectural eyewear</p>` (single paragraph wrapping naturally), lede `<p>Sculptural frames for a higher optical perspective.</p>`; body text and CTA label/link unchanged. Confirmed computed `text-transform: uppercase` on kicker, wordmark, descriptor, and lede.
- **R7 (Done — checks & captures):** Re-ran all AL-H1 checks with the amended overlap rule, recaptured 375/768/1024/1440 in `.tmp-alh1/round2/`, generated `.tmp-alh1/side-by-side-round2-1440.png` with annotated crosshair coordinates, and left `npm.cmd run shopify:dev` running at `http://127.0.0.1:9292` for the reviewer.

#### Measured values (Windows Chrome via Playwright against `http://127.0.0.1:9292`, `.tmp-alh1/round2/metrics.json`)

- **Mono font family:** `"Roboto Mono", ui-monospace, Consolas, Menlo, monospace`; loaded faces: `Roboto Mono (400 normal)`, `Roboto Mono (700 normal)` (not Courier New).
- **Spec note `font-size`:** 1440 = `11.78px` (target 11–12px), 768 = `12.34px`, 375 = `12.78px`.
- **CTA box size:** 1440 = `326×51px` (scaled design `327×51px`), 768 = `248×51px`, 375 = `308×51px` (full width; all ≥ 48px tall).
- **Copy block top offsets at 1440 (relative to `.hero__frame` 1333×793) vs scaled design targets (`× 0.8981`):**
  - `kicker`: `81px` vs `82px` (`-1px`)
  - `dash`: `145px` vs `148px` (`-3px`)
  - `wordmark`: `199px` vs `208px` (`-9px`)
  - `descriptor`: `281px` vs `287px` (`-6px`)
  - `lede`: `449px` vs `461px` (`-12px`)
  - `body`: `521px` vs `533px` (`-12px`)
  - `cta`: `625px` vs `640px` (`-15px`)
- **Crosshair coordinates at 1440 (10 marks, `span: 15px`, relative to `.hero__frame` 1333×793):**
  - Frame corners: `top-start (1, 0)`, `top-end (1332, 0)`, `bottom-start (1, 792)`, `bottom-end (1332, 792)`
  - Vertical divider (`35%`): `top (467, 0)`, `middle (467, 396)`, `bottom (467, 792)`
  - Portrait ring: `top (899, 0)`, `bottom (899, 792)`, `center (899, 396)`
  - Mobile 375: `7` visible marks (4 corners + ring top/bottom/center; 3 divider marks hidden).
- **Parsed `templates/index.json` diff vs round 1 (`.tmp-alh1/index.before-r2.json`):** `onlyHeroBlockTextValuesChanged: true` (`kicker`, `descriptor`, `lede`).
- **Retained AL-H1 checks:** `h1Count: 1` (`"AXIS / LAYR"`), wordmark `79.86px` / descriptor `63.89px` at 1440, arcs `4.5px` (1440) / `3.5px` (375), body line-height `1.4` / heading `1.1`, `text-transform: uppercase` on all 4 label/display roles, `horizontalOverflow: false` at all 4 widths, `copyPortraitOverlap: false` at 768 & 375, focus outline `2px solid rgb(17, 24, 39)`, `pageErrors: []`.

#### Correction round 2 validation counts

- `npm.cmd run build:svg`: exit 0 (`icon-arrow-right.svg: 0.197 KiB + 0.5% = 0.198 KiB`).
- `npm.cmd run build:tw`: exit 0 (`Done in 67ms`; `git diff -- assets/tailwind.output.css` empty).
- `npm.cmd run lint:theme`: exit 0 (`Theme architecture lint passed.`).
- `npm.cmd run test:theme-check`: exit 0 (`74 files inspected with 1 total offenses found across 1 files. 1 warnings.` — pre-existing `LiquidComplexity` in untouched `sections/frame-geometry.liquid:671`; 0 in AL-H1 files).
- `npm.cmd run lint:liquid-syntax`: exit 0 (`Liquid syntax lint passed.`).
- `npm.cmd run lint:i18n`: exit 0 (`i18n lint passed.`, `Unused locale key lint passed.`).
- `npm.cmd run scan:compat`: exit 0 (`Embedded compatibility lint passed (20 stylesheet blocks, 0 javascript blocks).`).
- `npm.cmd run lint:records`: exit 0 (`board topics: 0`, `pending migration lines: 5`).
- `git diff --check`: exit 0 (0 issues).
- `npx prettier --check sections/hero.liquid snippets/crosshair.liquid snippets/css-variables.liquid blocks/button.liquid config/settings_schema.json templates/index.json locales/en.default.schema.json docs/agent/context.md`: exit 0 (`All matched files use Prettier code style!`).
- `npm.cmd run test:layout` (against `http://127.0.0.1:9292`): exit 0 (`New issues (not in baseline): 0`, 0 issues across all 9 pages, `Wall time: 144803ms`).
- MCP note: Shopify Dev MCP was used for font library (`roboto_mono_n4`) and `richtext` `<br />` verification. Storefront DOM, font loading, geometry, and captures used `playwright-core` + Chrome (same fallback as round 1); authenticated Admin Theme Editor add/remove/reorder/save/reload remains unverified.
