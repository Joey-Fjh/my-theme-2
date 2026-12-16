---
name: check-theme-architecture
description: Validate Shopify theme architecture and static browser compatibility rules. Use when Liquid, embedded stylesheet or javascript blocks, tab markup, or browser compatibility tooling change.
when_to_use: >
  Liquid runtime-name shadowing, tab accessibility, Liquid output syntax,
  settings chain, module registration, JS outlet rules, or CSS/JS compatibility checks changed.
---

# Check Theme Architecture

Use this skill for project-level architecture and static compatibility validation. Shopify Theme Check remains the platform authority for schema validity, parser-blocking scripts, and other built-in theme rules. This skill supplements Theme Check with project contracts enforced by `lint:theme`.

## Commands

Which command proves which change: `AGENTS.md` Validation. Skill-specific additions:

- `npm.cmd run test:theme-architecture` — fixture tests for `lint:theme`, `lint:liquid-syntax`, and `lint:compat:embedded`; run after changing those scripts.
- `npm.cmd run test:section-stylesheet-carry` — DOM tests for `SectionRefresher.carryInnerSectionStylesheet` in `assets/https.js`; run after changing it.
- `lint:compat:embedded` is part of `lint:compat`, not `lint:theme`.

## Exception comments

Place a `lint-allow` comment on the line **before** the flagged line:

- CSS: `/* lint-allow <check-id>: <reason> */`
- Liquid: `{% # lint-allow <check-id>: <reason> %}`

A comment without a reason fails `lint-allow-reason`. Document every accepted exception in `docs/references/style-system/css-architecture.md`.

## What `lint:theme` Covers

Liquid files under `layout/`, `sections/`, `snippets/`, `blocks/`, and `templates/`; first-party CSS in `tailwind/**/*.css`, `assets/base.css`, `assets/gift-card.css`, and Liquid `{% stylesheet %}` blocks; first-party `assets/*.js` except `vendor-*`, `*.min.js`, and `gift-card.js`. A Liquid file that fails to parse is reported.

| Check id | Rule |
| --- | --- |
| `protected-runtime-name` | Do not `assign` or `capture` over protected Shopify Liquid runtime names. |
| `tab-aria` | Static `role="tab"` elements must include `aria-selected` and `aria-controls` (`aria-*`, `:*`, or `x-bind:*` forms). |
| `bundled-asset-tag` | At most one `{% stylesheet %}` and one `{% javascript %}` per file; no Liquid inside them. |
| `invalid-rgb-alpha` | Scheme colors use `rgba(var(--color-*), alpha)`, never `rgb(var(--color-*) / alpha)`. |
| `alpine-expression` | Alpine attributes hold one simple JS expression; no Liquid, functions, or statements (`AGENTS.md`, `javascript-runtime.md`). |
| `settings-chain-liquid` | No default Tailwind typography/color utilities or arbitrary `text-[…]` / `bg-[…]` values in Liquid classes; use tier and scheme utilities. |
| `settings-chain-css-typography` | `font-family`, `font-size`, `font-weight`, `line-height` and `letter-spacing` in first-party CSS derive from `var(--font-*)` or the inherited value. In Liquid stylesheet blocks the chain shares the `stylesheet-font-size` evaluator for sizes. |
| `settings-chain-css-color` | Color properties use scheme tokens, not hex/rgb/hsl literals. |
| `typography-tier-heading` | `title-*` and `heading-h1`–`heading-h6` only on `h1`–`h6`. |
| `typography-tier-body-on-heading` | No `copy-*` or `body-*` tiers on headings. |
| `raw-colour` | No raw colour literal, opacity modifier, or unlisted shadow where a role belongs. |
| `colour-role-sync` | Scheme-dependent colour roles match between `tailwind/tailwind.input.css` and the scheme loop in `snippets/css-variables.liquid`. |
| `colour-setting` | No `color` or `color_background` setting outside the scheme group and the config allowlist. |
| `page-token-scope` | Sections, snippets, blocks, and component CSS do not read `--page-width` or `--page-margin` outside the files the config allows. |
| `screen-height-literal` | No literal `100vh`, `100svh`, `100lvh`, or `100dvh` in Liquid. |
| `forbidden-viewport-unit` | No vh/lvh dimensions in first-party CSS, static Liquid styles or compiled Tailwind class/apply candidates; every magnitude fails, including zero. |
| `stylesheet-media-query` | `{% stylesheet %}` media queries use only the tokenized widths, the hover pair, and reduced motion. |
| `stylesheet-layer` | No `@layer` inside `{% stylesheet %}`. |
| `stylesheet-font-size` | In Liquid stylesheet blocks, use the configured `--type-step-*` scale or local detail. Display headings follow `title-*` with a `--font-heading-floor-*` floor. Code-owned `--font-*-floor` tokens (note, input) are controlled floors for `max()`. |
| `stylesheet-spacing` | For margin, padding and gaps in first-party CSS, use the configured `--spacing-*`, `--page-*` or `--section-padding-*` scales, local detail, `auto` or zero with any unit. |
| `raw-spacing` | Use named spacing utilities in Liquid markup. Numeric and bracketed margin, padding, gap and space utilities count, except the zero step. This check ignores `lint-allow`. |
| `mixed-element` | A per-element class sink owned by its file's stylesheet cannot also carry core Tailwind utilities; project `@utility` vocabulary is allowed. |
| `content-outer-margin` | Reusable block/snippet roots have no nonzero margin from known utility classes, inline styles or matching stylesheet subjects. |
| `cqi-font-floor` | Every statically reachable cqi font-size path has a containing clamp with a proven rem floor, including scoped aliases and fallback branches. |
| `unloaded-font-weight` | No font-weight utility or numeric weight the theme does not load. |
| `dead-setting` | Every section and global setting id has a reader, including a dynamic `settings[id]` the lint can trace to a quoted list. |
| `stylesheet-directive` | No `@apply`, `@utility`, or `@variant` inside `{% stylesheet %}`. |
| `liquid-style-tag` | No ad-hoc `<style>` in Liquid. |
| `executable-inline-script` | No executable inline `<script>` (`importmap` and `application/ld+json` allowed). |
| `raw-svg` | No raw `<svg>` outside `snippets/icons.liquid`. |
| `bare-img` | No bare `<img>` outside `snippets/image.liquid` (`templates/gift_card.liquid` excepted). |
| `x-transition` | No `x-transition*` in Liquid; use CSS motion recipes. |
| `js-alpine-outlet`, `js-fetch-outlet`, `js-cart-route-outlet`, `js-document-outlet` | One outlet per side effect (Alpine, HTTP, cart routes, global listeners); owners in `javascript-runtime.md` "One outlet per side effect". |
| `js-custom-event` | Construct `CustomEvent` only in `assets/events.js` through `ThemeEvents`. |
| `js-section-mutation` | Only `assets/https.js` may assign `innerHTML` or `outerHTML` or call `replaceWith()`. |
| `js-user-visible-copy` | No user-visible string literals in `textContent` / `innerText` / `innerHTML`, `setAttribute` for `aria-label` / `title` / `placeholder` / `alt`, or `alert(`. |
| `module-data-module-id`, `module-import-map`, `module-import-map-unused` | Module registration and import-map mapping; contract in `javascript-runtime.md` "Module graph contracts". |
| `section-color-scheme` | Sections with a `color_scheme` setting apply `color-{{ section.settings.color_scheme }}` on the frame. |
| `vendor-notices` | Every `assets/vendor-*` file has a `THIRD_PARTY_NOTICES.md` entry. |
| `lint-allow-reason` | `lint-allow` comments must include a check id and reason. |

## Spacing and font-size sources

The `namespaces` lists in `scripts/theme-checks.config.json` define each check's scale. Font size also reads `multipliers` and `cqiMultipliers`. Choose units freely when defining the scale. At a use site, `em`, `%` and `inherit` are allowed. Combine controlled lengths and numbers with `calc()`, `min()` and `max()`. A `clamp()` needs controlled bounds. Its preference can combine controlled values and scaled `cqi` terms in `min()` or `max()`. Use `--font-heading-cap-*` only as a multiplier of `1cqi`. The independent `cqi-font-floor` check still applies.

Follow every local definition in the same file or stylesheet block, including responsive overrides. Check every shorthand and fallback component. A missing, cyclic or uncontrolled definition or an uncontrolled fallback counts at the use site. For approved signature component exceptions, `lint-allow` applies only to `stylesheet-spacing` and `stylesheet-font-size`.

## Reporting

`npm.cmd run lint:theme` prints the counts before applying `scripts/theme-architecture-baseline.json` for `stylesheet-font-size`, `stylesheet-spacing`, `raw-spacing`, `js-custom-event` and `js-section-mutation`. Each check has a separate allowance per file, with zero for missing entries. Increases fail. Decreases print the file, check and lower count. The lint leaves the baseline untouched. `runThemeLint` exposes the per-file counts on `counts` and the drop messages on `notes`.

The five CSS-method checks use `@csstools/css-tokenizer` and the existing Liquid AST. Their scope and static limits are documented in `docs/references/style-system/css-architecture.md` under CSS method checker coverage. B4 adds isolated style-block and style-attribute projections for `forbidden-viewport-unit`; the B3 checks retain their previous input scope. Core utility recognition uses the installed Tailwind package's internal design-system candidate compiler with its bundled theme; B4 also supplies actual first-party theme, utility and custom-variant definitions and inspects full candidates. Fixture tests protect this version-coupled integration. B3 declares the project's Node floor as `>=22.12`; tokenizer 4.0.0 itself declares `>=20.19`. `runThemeLint` returns measurement counts on its failure array's `metrics` property; the normal command remains `npm.cmd run lint:theme`.

Report failures by file, line, check id, and command family. If a finding is pre-existing, say so and classify it as a warning or follow-up according to `AGENTS.md`.
