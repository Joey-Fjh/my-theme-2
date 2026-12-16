# Work Board

The board is where work is discussed, researched and planned before it becomes a plan. Each topic carries its evidence, options and current leaning, and a status line (`discussing` or `awaiting user`, with the dates it was opened and last updated). When the user decides, the topic leaves the board in that change: into a plan in `docs/agent/context.md`, one line in `docs/agent/backlog.md`, a line under Pending migration, or deletion. Recording a plan does not authorize implementation. Project identity, scope, and overall status belong in `docs/project.md`; completed execution history belongs in Git.

Last updated: 2026-12-16.

## Topics

### Harness parity with my-theme-1: checks the mother template dropped or weakened

Status: awaiting user · Opened: 2026-12-16 · Updated: 2026-12-16

Step 1 of the direction the user accepted on 2026-12-16: this theme is `my-theme-1`'s tuned harness (rules, checks and tooling outside the theme folders, which the user considers close to complete) plus a design step plus Horizon-style block organization. Steps 2–4 wait on the backlog. The current project comes first; the mother template gets the same fixes later through its sync line. `my-theme-1` is a reference for theme content only, but its harness (rules, checks, tooling outside the theme folders) is the source the mother template (`my-skeleton-theme`) was extracted from, and this theme inherits the mother. The question is which checks were lost on the way and why.

Evidence (read-only diff of `.agents/`, `docs/references/`, lint configs, `package.json` scripts and workflows, 2026-12-16):

1. **`stylesheet-font-size` dropped.** `my-theme-1` rejects `{% stylesheet %}` font sizes not built from `--type-step-*`, `em` or `%` (ratchet baseline, `stylesheet-ownership-lint.js`; rule text "Stylesheet font sizes" in its `css-architecture.md`). Mother BP-3 (`781acb8`, 2026-10-14) listed it under "Checks left out" with the reason "Ratchet baseline", and the rule text went with it. Here: 477 declarations, 262 distinct.
2. **`stylesheet-spacing` weakened.** `my-theme-1` allows only `0`, `auto`, `var(--spacing-*)`, page or frame tokens, `em`, `%` and calc of those; `rem`, `px` and viewport units count. Mother `4dedcc6` (2026-11-10) re-implemented it in `css-method-lint.js` rejecting only absolute units (`px`, `cm`, `mm`, `q`, `in`, `pc`, `pt`), so `rem` passes. Here: 71 distinct `rem` spacing literals.
3. **`js-custom-event` and `js-section-mutation` dropped** (`new CustomEvent` only in `events.js`; `innerHTML`, `outerHTML`, `replaceWith` only in `https.js`). No recorded reason. This theme obeys both today.
4. **`raw-spacing` dropped** with `migration-lint` ("Legacy patterns and a ratchet"): numeric Tailwind spacing utilities in markup. Its siblings `legacy-type-tier` and `legacy-breakpoint` guard old names this theme never had, so leaving them out is right; `raw-spacing` is generic. Here: 3 `gap-2`.
5. **What the mother added.** Of `my-theme-1`'s 43 checks, 32 are here unchanged (colour, settings chain, Tailwind organization, typography tiers, JS outlets, modules, i18n and the rest); the eight config-driven ones from BP-3 (`raw-colour`, `colour-role-sync`, `colour-setting`, `page-token-scope`, `screen-height-literal`, `stylesheet-media-query`, `unloaded-font-weight`, `dead-setting`) are `my-theme-1` checks made generic. Only three are new, from the mother's CSS method batch (`4dedcc6` and `95dd22a`, 2026-11-10): `cqi-font-floor`, `content-outer-margin` and `forbidden-viewport-unit`; that batch also rewrote `mixed-element` and `stylesheet-spacing`, and the spacing rewrite is where the weakening came from. It is the one mother batch that re-derived `my-theme-1` rules instead of copying them, so it is the one to compare line by line.
6. **Rightly left out:** `section-placement` and `frame-full-allowlist` (data names `my-theme-1`'s sections). `mixed-element` was left out in BP-3 and came back in `4dedcc6`.
7. **No loss found:** stylelint and eslint configs identical; same skills plus `design-fidelity`; same scripts plus the fidelity ones; same workflows; `docs/references/` gained three files and lost none. `.agents/tools/harness/core.mjs` and `routes.json` differ in `my-theme-1` data and a refactor (not reviewed line by line). Letter spacing: `my-theme-1`'s settings-chain contract covers it; whether it reaches stylesheet blocks there is not yet verified.

Why: BP-3 judged each check by whether it carried `my-theme-1`'s data or baseline and left the whole check out, instead of keeping the generic rule with an empty baseline; `4dedcc6` later rewrote spacing from the CSS method text, where "relative units" was read to include `rem`, without comparing against `my-theme-1`. The fidelity loop then filled the gap with per-section literals.

Options:

- **Restore as ratchets** (recommended): bring back `stylesheet-font-size` and its rule text, `stylesheet-spacing` at `my-theme-1` strength, `js-custom-event`, `js-section-mutation` and `raw-spacing`, each with a failing-fixture test and a per-file baseline of today's counts, so nothing new passes and the style topic below lowers the counts to zero. Settle the letter-spacing question first. Validator wiring, Ask tier, about 0.5–1 day. The same fixes go to the mother template through the backlog sync line; the mother passes them with no baseline (its stylesheet blocks hold 4 font sizes, all type steps, and no `rem`, `px` or viewport spacing), so the backport adds generic rules and tests only and leaves this theme's baselines and data here.
- **Restore strict**: no baseline; the checks fail until the style work is done. Blocks every other commit until then.

## Pending migration

None. The seven lines approved on 2026-12-03 moved to their targets in HM1.

## Deferred ideas

- Shopify's `{% partial %}` tag (Liquid July '26 developer preview, 2026-07-21) for the search and collection grid, count and filter regions, once it leaves preview: today it needs a preview development store and adds `@shopify/partial-rendering`; the project's section refresh does the same job. A low-risk trial per `javascript-runtime.md`. Source: board topic "Search page", 2026-12-08.
- Figma or Stitch as the design-input relay: the spec names a source (a Figma file, frame and pinned version, or a Stitch export), and `fidelity` fetches and caches it. Build it only when a theme is actually designed on that platform. Figma API details must be verified from the official docs first. Estimate about 1 day. Source: board topic "Design input storage", 2026-12-01.
- Per-width design images: the spec's `design` accepts a map of width to image, so every width with a design is compared. Build it when the first multi-breakpoint design arrives. Estimate 2–3 h with tests. Source: same topic.
