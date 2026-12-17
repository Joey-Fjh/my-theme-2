# Project Context

Holds the plan currently under execution and its status. Nothing else. Unresolved discussion lives in [the board](board.md), and accepted, unscheduled work lives in [the backlog](backlog.md).

Last updated: 2026-12-17.

## ST4 — listing and search group onto the typography roles

**Status:** Parked — correction review PASS (2026-12-17, R2); awaiting the user's browser pass at 375, 768, 1024 and 1440, then the squash of ST1–ST4 with the correction commits before push.

**Outcome:** Step 3 of the 2026-12-16 direction (`docs/project.md` Status), fourth font batch. The collection, collections, search, predictive search and search drawer views, with their shared listing snippets and pagination, set every font size through the ST1 roles (`title-*`, `copy-*`, `note-s/m/l`, `label-s/m`, `label-mono`, `price-m/l/xl`, `title-wordmark`, `title-descriptor`) in `tailwind/tailwind.typography.css`. `stylesheet-font-size` findings for the surface go from 106 to 0 (theme-wide 213 to 107, per `npm.cmd run lint:theme`), and their baseline entries are removed. Letter-spacing and `rem` spacing are not in this batch.

**Dependencies:** none open. ST1–ST3 are committed locally (`42b73b0`, `fd90ff4`, `d700548`); this batch is another local commit, squashed with the other font batches at the end (user decision).

**Implementation surface:**

- `sections/collection.liquid`, `sections/collections.liquid`, `sections/search.liquid`, `sections/predictive-search.liquid`
- `snippets/listing-grid.liquid`, `snippets/listing-hero.liquid`, `snippets/listing-filters.liquid`, `snippets/listing-sort.liquid`, `snippets/listing-tabs.liquid`, `snippets/pagination.liquid`, `snippets/search-drawer.liquid`
- `.agents/skills/check-theme-architecture/scripts/theme-architecture-baseline.json`: remove or lower only the `stylesheet-font-size` entries of the files above (never raise any entry, never touch other checks)
- `assets/tailwind.output.css` through `npm.cmd run build:tw` only
- `docs/design/fidelity/{CL1,CO1,CO2b,SR1,OV2,BL1}/` reports re-run as the regression record (spec files unchanged)
- `DESIGN.md` "Typography roles": one note recording Decision D1 (role modifiers), nothing else
- Record files

Forbidden: `tailwind/tailwind.typography.css` and `snippets/css-variables.liquid` (no new role, token or modifier without a user decision: stop and report the case with measured sizes), `config/settings_data.json`, `templates/*.json`, `sections/*-group.json`, any other section or snippet, vendor and generated files except the Tailwind build. `listing-hero` and `pagination` also render in `sections/page.liquid`, `sections/blog.liquid` and `sections/article.liquid`; those files stay untouched, and their rendering is checked through BL1 and the browser pass.

**Method and guardrails (lessons from ST2 and ST3):**

1. Take the before-measurement before the first edit: `npm.cmd run lint:theme` output, and computed font size, weight, letter-spacing, line-height and text-transform of each changed text element at 375 and 1440 (Chrome DevTools MCP against `npm.cmd run shopify:dev`) for the views listed under Acceptance check 4.
2. Map each element by its role in `DESIGN.md` "Typography roles": technical uppercase mono to `note-*`, controls (filters, sort, tabs, pagination links, drawer actions, buttons) to `label-*`/`label-mono`, amounts to `price-*`, headings to `title-*`, running copy to `copy-*`. Pick the step nearest the current computed size; a role change that moves a size more than one step, or a weight, case or family change, is reported, not made silently.
3. Apply roles as utility classes in markup only (`stylesheet-directive` forbids `@apply` in Liquid stylesheet blocks). For markup outside the surface, such as `snippets/product-card.liquid` inside the listing grid, set the roles from the surface wrapper with descendant variants, as `sections/featured-frames.liquid` does (`[&_.product-card__title]:label-s`); keep the card's role choices consistent with Featured Frames unless measured sizes say otherwise. Confirm in computed styles that the role wins. ST3 review 1 found pill roles silently overridden by unlayered section CSS: delete the old `font-size`, `font-weight`, `letter-spacing` and `text-transform` declarations the role replaces, instead of leaving them below it.
4. Change nothing but type: no spacing, layout, colour or markup structure change beyond adding or removing classes. No locale, schema, setting or JavaScript change.
**Decision D1 (user, 2026-12-16), method revised by the coordinator the same day after the T3 trial:** keep the design's weight and case with the smallest change. The role class sets size, family and letter-spacing. Where the design's weight or case differs from the role, the surface file's own `{% stylesheet %}` keeps only `font-weight` (always `var(--font-body-weight)`, `var(--font-body-weight-bold)`, `var(--font-mono-weight)`, `var(--font-mono-weight-bold)` or a heading weight variable, never a literal) and `text-transform` on that element's class; unlayered section CSS wins over the layered role predictably. No core utility (`font-*`, `uppercase`, `normal-case`) goes on a stylesheet-owned element (`mixed-element`, `settings-chain-liquid`), and no other role property is overridden. Product card text in the grid takes its roles from the `listing-grid` wrapper's descendant variants (Featured Frames method, card title on `label-*` as there, which also avoids the heading check on the `ul`); its weight and case overrides live in the `listing-grid` stylesheet. Running copy that is not uppercase, such as pagination, maps to `copy-*` (pagination: `copy-xl` at 1440; current page keeps `font-weight: var(--font-body-weight-bold)` in the pagination stylesheet), not `label-*`. A kept weight or case is not a reported change.

**Decision D2 (user, 2026-12-17): grid rows grow with content.** The role line-heights make card text about 27 px taller than the 1:1 rebuild's tight lines. In `sections/collection.liquid`, the desktop filtered grid rule `grid-auto-rows: 29.5cqi` becomes `grid-auto-rows: minmax(29.5cqi, auto)`; the minimum stays, a row with more content grows. This one declaration is the only layout change allowed. No line-height override on any role (D1 still holds). If another fixed-height listing row clips content at any listed width, stop and report it.

**Decision D3 (user, 2026-12-17): a display paragraph role.** The search hero subtitle (`Results for 'shirt'`) is a paragraph at 46.67 px at 1440, beyond `copy-xl` (step 2), and `title-*` is reserved for headings (`typography-tier-heading`). Add one role, `copy-display`, to `tailwind/tailwind.typography.css` beside `copy-xl`: `@apply body-base` and `font-size: calc(var(--font-body-scale) * var(--type-step-5))`, nothing else (same pattern as the other `copy-*`). Record it in `DESIGN.md` "Typography roles" (Body row or one line under the D1 note: display paragraph, step 5, for a listing hero line that reads at title size). Use it only for the search hero subtitle at the widths where its current size is nearest step 5, with the existing smaller `copy-*` variants below; keep `title-descriptor` as now. No other new role, token or modifier.

5. The 11 px floor (`--font-note-floor`) stands, and text measured below it today (mobile hero label 9.5 px, secondary annotation 10 px) rises to it through `note-s` as an accepted change; text inputs keep 16 px or more on mobile (`--font-input-floor`, iOS focus zoom) — the search input, filter inputs and price-range inputs included.

**Review tier:** Ask (Liquid markup changes outside `{% stylesheet %}`, and the batch runs from an external execution prompt). Verifier prompt from `.agents/roles/verifier.md` after the implementer reports.

**Estimate:** about 1 working day of implementation (ST3 moved 122 findings in a comparable batch), plus one review and one correction review.

**Checkpoint:** after the shared listing snippets (`listing-grid`, `listing-hero`, `listing-filters`, `listing-sort`, `listing-tabs`, `pagination`) and `sections/collection.liquid` are migrated, with the `lint:theme` count, the before/after computed-style table for `/collections/all` at 375 and 1440, and the CO2b re-run: report, then end the turn. `collections`, `search`, `predictive-search` and `search-drawer` follow in a second prompt after the user approves.

**Bar:** judged on the default settings and the development store's current content at 375, 768, 1024 and 1440 CSS px.

- Must fix: any remaining `stylesheet-font-size` finding in the surface; a changed text element whose role is overridden in computed styles; a computed size change of more than one type step without a reported reason; any weight, case, family or line-height change not reported; any text below 11 px or a text input below 16 px at 375; new horizontal overflow, clipped text or a word broken inside itself at any listed width; a change outside the surface; a lint, test or Prettier failure on changed files; a fidelity report on the list below worse than its committed value by more than +0.005 at 1440 without an explanation.
- Accepted residue: size differences within one type step that come from snapping to the role scale; the remaining 107 font-size findings outside the surface; letter-spacing and `rem` spacing findings (`stylesheet-spacing` counts may drop, never rise).

**Fidelity:** n/a — style unification onto the role scale, not a build against a design target (same user decision as ST2 and ST3). Regression record: re-run `npm.cmd run fidelity -- docs/design/fidelity/<id>/spec.json` for CL1, CO1, CO2b, SR1, OV2 and BL1 on the final tree, and list each 1440 diff against the committed report.

**Acceptance checks:**

1. `npm.cmd run lint:theme` passes; its output shows `[stylesheet-font-size]` 107 before baseline, and the baseline file holds no `stylesheet-font-size` entry for any surface file; no other check's count rises.
2. `npm.cmd run lint:compat`, `npm.cmd run scan:compat`, `npm.cmd run lint:liquid-syntax`, `npm.cmd run test:theme-check` and `npm.cmd run lint:records` pass; `npx prettier --check` passes on every changed file.
3. `npm.cmd run build:tw` leaves `git diff -- assets/tailwind.output.css` with nothing unstaged.
4. A before/after computed-style table (size, weight, letter-spacing, line-height, transform, and the role applied) for each changed text element at 375 and 1440 on `/collections`, `/collections/all` (filters and sort open), `/search?q=shirt&type=product` (tabs, results, pagination where present), the header search drawer open with predictive results, and `/blogs/news` (pagination) — recorded in this file, with every change beyond one step or in weight/case/family flagged.
5. `npm.cmd run test:layout` passes with `npm.cmd run shopify:dev` running.
6. Fidelity re-runs as listed under **Fidelity:**, each within the bar.
7. The `review-animations` skill is not triggered (no motion change); if any `transition` or `animation` line changes, stop and report.

**Execution log:**

- T1 — Captured before any edit. The existing development theme was reachable on port 9292. Lint counts and Chrome DevTools MCP measurements are below.
- D1 — 2026-12-16, user: role modifiers allowed (see Decision D1); product card roles set from the listing-grid wrapper by the Featured Frames method; pagination on `copy-*`. Part 1 resumes at T2.
- D1 revised — 2026-12-16, coordinator: core modifiers do not exist here (`--font-weight-*: initial`) and break `mixed-element` and `settings-chain-liquid`; weight and case now stay in the surface stylesheets through `var(--font-*)` (see Decision D1). Same intent, no surface change. Part 1 resumes at T2.
- T2 — Migrated the six listing snippets and `sections/collection.liquid` to role classes, with descendant variants on the grid and pagination and only D1 weight and case exceptions in the stylesheets.
- T3 — The revised D1 method resolved the previous weight and case conflicts. No new utility, token, lint allowance or rule change.
- T4 — Removed only the checkpoint files' `stylesheet-font-size` entries. `npm.cmd run build:tw` passed. The generated output is unstaged.
- T5 — All requested automated checks passed after a network-enabled layout retry. Commands and results below.
- T6 — Stopped on a 1440 layout regression. Card 06 loses its View details link beneath the next row. A fix requires a method outside the type-only scope. Measurements below.
- D2 — 2026-12-17, user: the desktop filtered grid rows grow with content (`minmax(29.5cqi, auto)`); part 1 resumes at T6.
- T6 re-check — D2 resolved the overlap on card 06. All nine cards fit at 375, 768, 1024 and 1440. Measurements and the T5 re-run follow.
- D3 — 2026-12-17, user: add `copy-display` (step 5 paragraph) for the search hero subtitle; `tailwind/tailwind.typography.css` and `DESIGN.md` join the part 2 surface for that alone.
- C1 — 2026-12-17, coordinator: correct the `/collections` hero by role choice only (title role at the widths where it wraps, in the `listing-hero` title role set used for the collections list), within one step of the pre-ST4 size computed from `HEAD`; no position, line-height or layout change; if no role fits, stop and report.
- T7 — Re-ran CO2b and inspected the side-by-side, overlay and diff. At 1440 the diff fell from 0.0684 to 0.0648 (−0.0036). Part 1 stopped at the checkpoint.
- T8 — 2026-12-17. Captured part 2 lint counts and computed styles before edits, including the shared pagination on the blog.
- T9 — D3 resolved the subtitle size blocker. Added only `copy-display` and its design note. Migrated the four part 2 files with D1 weights and case and the mobile search input floor. The existing listing grid supplies the card roles. No D2 extension was needed.
- T10 — Removed the four part 2 font-size entries. Rebuilt the CSS and staged only that asset for the clean rebuild check after C1.
- T11 — All requested validators passed after C1. Final command results follow the browser measurements.
- T12 — C1 resolved the collections list overlap. Rechecked text ranges on all three heroes at four widths, blog pagination, role matches and drawer controls.
- T13 — Inspected all six report comparisons. OV2 alone exceeded +0.005. The role line-height shifts are measured below.
- R1 — 2026-12-17, Verifier review 1 (separate session, commit `f1fbae3`): **FAIL** on three findings, below. Checks 1, 5 and 7 pass; 3 unproven (read-only, CSS hashes match); OV2 +0.0282 explanation confirmed accurate and typography-only. Correction waits on the user's choice for F2.

### Review 1 findings (2026-12-17)

- **F1 (high), evidence:** `npm.cmd run lint:fidelity -- --range d700548..f1fbae3` exits 1. `docs/design/fidelity/CO1/report.json` and `CO2b/report.json` carry source hashes from before C1 (and D3), so `sections/collection.liquid`, `snippets/listing-filters.liquid`, `listing-grid.liquid`, `listing-sort.liquid` and `listing-tabs.liquid` have no valid evidence. Fresh runs reproduce the same ratios (CO1 0.0631, CO2b 0.0648). Fix: re-run all six reports on the final corrected tree, then `lint:fidelity` over the range.
- **F2 (high), unreported two-step size change:** the `/collections` hero subtitle (`snippets/listing-hero.liquid`, `listing-hero__subtitle`, breadcrumb form) went from 41.79 px (step 4, line-height 51.945, letter-spacing 0.4179) to 25 px (`copy-xl`, step 2, line-height 35, normal) at 1440, −40.2%; T12 omits it. Needs a user decision (role choice), not covered by D3.
- **F3 (medium), role overridden:** `sections/search.liquid` mobile block keeps an unlayered `.search-page__input { font-size: max(var(--font-input-floor), …) }` that beats the role (16 px either way at 375). Contrary to D1 and `css-architecture.md` ("Search uses the shared field floor, without an unlayered size override").
- Verifier did not run `scan:compat` because its script invokes `build:tw` (write); not a defect.

**Decision D4 (user, 2026-12-17): option A for F2, correction authorized for F1–F3.** The `/collections` hero subtitle takes `copy-display` where its pre-ST4 size is nearest step 5 or 4, with smaller `copy-*` below, each width within one step of the pre-ST4 size; scoped to `sections/collections.liquid` (descendant variants on its wrapper, as `sections/search.liquid` does), so the collection page and the page banner keep their current roles. No new role. F3: delete the unlayered mobile `font-size` on `.search-page__input` and give the input a mobile role at or above 16 px. F1: re-run all six reports on the final tree, then `npm.cmd run lint:fidelity -- --range d700548..HEAD`. Stop and report on any text collision or a size more than one step from pre-ST4.

- K1 — 2026-12-17. F3 done: the unlayered mobile `font-size` on `.search-page__input` is gone; the input takes `@max-[48rem]/search-page:copy-l` (step 1, at least 16.8 px at the 14 px minimum mobile body setting, so the iOS floor holds without an override). At default settings, 375 goes from 16 (ST4) to 19.2 px, the same as the drawer input; 14 px before ST4, so more than one step for a reported reason (input floor). F2 measured pre-ST4 against the role steps (`/collections`, hero container width): 1440 (1393 px) 41.79 vs step 4 39.06 / step 5 48.83, current 25 (two steps, the finding); 1024 (977) 29.31 vs current `copy-xl` 24.41 (one step); 768 (721) 21.63 vs current `copy-l` 19.53 (one step); 500, the smallest Chrome window, 17 vs 16. So only the widest range needs `copy-display`, from a 128.7rem hero (where the old 3cqi size reaches step 4). Added `@min-[128.7rem]/listing-hero:` descendant variants on `.collections-page`; `build:tw`, `lint:theme` (107/986/3/0/0), `lint:liquid-syntax`, `lint:compat` and Prettier pass.
- K2 — **Stop (D4 condition): text collision.** At 1440 the subtitle renders 48.83 px, 300, italic, uppercase, line-height 68.36, three lines (`Explore the AXIS / LAYR eyewear universe.` in its 534.9 px max-width), box Y 316.4–521.5; the absolutely positioned CTA starts at Y 473.4, so they overlap by 48 px. Before ST4 the same three lines took about 156 px (line-height 51.9), just inside the 157 px gap. With the role line-height (1.4), any size above step 2 needs more than 157 px for three lines unless the line count or the CTA position changes. Waiting on the user; the F2 edit in `sections/collections.liquid` stays uncommitted until then.
- D5 — 2026-12-17, user: option 1 (plan B). F2 is resolved by recording the reduction: the `/collections` hero subtitle stays `copy-xl` at 1440 (25 px against 41.79 px before ST4, two steps down, −40.2%) as a deliberate change, because every larger role collides with the CTA at the role line-height and D1 forbids a line-height override. 1024, 768 and 375 stay within one step (K1). The K1 F2 edit is reverted and `build:tw` rerun; revisiting the hero display type goes to the backlog.
- K3 — 2026-12-17, correction validation on the final tree. F3 in Chrome DevTools MCP at 375 (mobile emulation), `/search?q=shirt&type=product`: input 19.2005 px / 400 / line-height 26.88 / Inter, size from the layered `copy-l` variant, no unlayered `font-size` rule matches the input, input 253 × 46, no horizontal overflow. F1: re-ran all six specs on the final tree, 1440 diffs CL1 0.0384, CO1 0.0631, CO2b 0.0648, SR1 0.0509, OV2 0.0596, BL1 0.0876 (equal to the Verifier's fresh runs; OV2 explained in T13 and confirmed in R1). `npm.cmd run build:tw`, `lint:theme` (107/986/3/0/0), `lint:liquid-syntax`, `lint:compat`, `scan:compat`, `test:theme-check` (167 files, no offenses), `lint:records`, `test:layout` (0 new issues) and Prettier on changed files pass. `npm.cmd run lint:fidelity -- --range d700548..HEAD` checks commits only, so it runs after the correction is committed (user to authorize the commit).
- K4 — 2026-12-17, after commits `e229ed1` (correction) and `1101f25` (backlog date): `lint:fidelity --range f1fbae3..HEAD` passes; `d700548..HEAD` fails only on `f1fbae3` itself (stale CO1/CO2b evidence in that commit); a dangling squash probe (`git commit-tree HEAD^{tree} -p d700548`) passes, so the planned squash clears it.
- R2 — 2026-12-17, Verifier correction review (separate session, `f1fbae3..1101f25`): **PASS**, no remaining defects. F1: six re-runs match the committed reports (74 measures, all hashes); SR1 reproduced 0.0479 twice against the committed 0.0509, first pixel difference at Y 767 below the search field (Y 642.4), field identical. F2: D5 recorded, `sections/collections.liquid` and `snippets/listing-hero.liquid` unchanged, backlog line well formed. F3: 375 19.2005 px from the layered `copy-l` variant, 768 and 1024 16 px, 1440 25 px, no overflow or clipping; step 1 at the 14 px minimum setting resolves to 16.8 px. All named validators pass. Unproven: Tailwind rebuild reproducibility (read-only; working CSS matches the committed asset), the squash, and the user's browser pass.

### T8 measurements before part 2 (2026-12-17)

`npm.cmd run lint:theme` passed with `[stylesheet-font-size] 152 before baseline`, `[stylesheet-spacing] 986 before baseline`, `[raw-spacing] 3 before baseline`, `[js-custom-event] 0 before baseline` and `[js-section-mutation] 0 before baseline`. A read-only `node -e` call to `runThemeLint(process.cwd())` read `counts['stylesheet-font-size']` and compared each entry with the baseline. All matched.

| File | Before |
| --- | ---: |
| `sections/collections.liquid` | 7 |
| `sections/search.liquid` | 19 |
| `sections/predictive-search.liquid` | 6 |
| `snippets/search-drawer.liquid` | 13 |
| Total | 45 |

Chrome DevTools MCP read computed styles after fonts loaded at 375 and 1440 CSS px on the development theme. The captures cover `/collections`, `/search?q=shirt&type=product`, the header drawer on `/` with three predictive results for “shirt”, and pagination on `/blogs/news`. The search page showed 18 results and 12 cards on page one. At 1440 all four filter groups were expanded while the native sort matched `:open`. At 375 the open sort and the modal with all groups expanded were captured separately.

Each width lists size / weight / letter-spacing / line-height in CSS px where applicable. Inter means `Inter, sans-serif` and Mono means `"Roboto Mono", ui-monospace, Consolas, Menlo, monospace`. The search hero title is upright at 375 and italic at 1440. Its slash, subtitle and emphasized query are italic at both widths.

| Element | 375 before | 1440 before | Transform | Family |
| --- | --- | --- | --- | --- |
| Collection tile index | 14 / 700 / 0.28 / 14.014 | 28.1386 / 700 / 0.562772 / 28.1667 | none | Inter |
| Collection tile title | 14 / 700 / normal / 14.014 | 28.1386 / 700 / normal / 28.1667 | uppercase | Inter |
| Collection tile Explore | 11.5 / 400 / 0.2875 / 11.592 | 20.6164 / 400 / 0.51541 / 20.7813 | uppercase | Inter |
| Search hero label and lines | 10 / 400 / 0.4 / 11.48 | 17.5 / 400 / 0.7 / 24.5 | uppercase | Mono |
| Search hero title and slash | 24 / 700 / -0.6 / 24.288 | 65.1924 / 700 / -1.62981 / 55.9351 | uppercase | Inter |
| Search hero subtitle | 19 / 300 / normal / 21.945 | 46.6655 / 300 / normal / 47.2255 | uppercase | Inter |
| Search hero emphasized query | 19 / 700 / normal / 21.945 | 46.6655 / 700 / normal / 47.2255 | uppercase | Inter |
| Search hero metadata | 13 / 400 / normal / 18.2 | 22.9845 / 400 / normal / 30.5694 | none | Inter |
| Search page input | 14 / 400 / normal / 19.6 | 22.9845 / 400 / normal / 32.1783 | none | Inter |
| Search page placeholder | 14 / 400 / normal / normal | 22.9845 / 400 / normal / normal | none | Inter |
| Filter heading (hidden at 375) | 12.5 / 400 / 0.75 / 13.75 | 18 / 400 / 1.08 / 19.8 | uppercase | Mono |
| Filter trigger (hidden at 1440) | 11.5 / 400 / 0.69 / 12.65 | 11.5 / 400 / 0.69 / 12.65 | uppercase | Mono |
| No-script filter summary (hidden) | 11.5 / 400 / 0.69 / 12.65 | 11.5 / 400 / 0.69 / 12.65 | uppercase | Mono |
| Filter drawer title (hidden at 1440) | 13.5 / 400 / 0.81 / 14.85 | 13.5 / 400 / 0.81 / 14.85 | uppercase | Mono |
| Search results summary | 11.5 / 400 / 0.46 / 12.65 | 18.8055 / 400 / 0.75222 / 20.6861 | uppercase | Mono |
| Sort prefix, sizers, select and options | 13.333 / 400 / 0.53332 / 18.6662 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono |
| Filter groups, Apply and Clear all | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono |
| Filter option text and count | 13.333 / 400 / normal / 18.6662 | 12.8 / 400 / normal / 17.92 | none | Inter |
| Result eyebrow (hidden at 375) | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono |
| Result title and title link | 13.333 / 700 / 0.53332 / 18.6662 | 16 / 700 / 0.64 / 22.4 | uppercase | Inter |
| Result subtitle | 13.333 / 400 / normal / 18.6662 | 12.8 / 400 / normal / 17.92 | none | Inter |
| Result price | 16 / 700 / normal / 22.4 | 20 / 700 / normal / 28 | none | Inter |
| Result View details | 13.333 / 700 / 0.53332 / 18.6662 | 12.8 / 700 / 0.512 / 17.92 | uppercase | Mono |
| Search drawer title | 26 / 700 / normal / 25.454 | 35 / 700 / normal / 34.265 | uppercase | Inter |
| Drawer kicker and popular label | 13 / 400 / normal / 18.2 | 15.5 / 400 / normal / 10.85 | uppercase | Mono |
| Drawer heading | 19 / 400 / normal / 20.9 | 23.3 / 400 / normal / 17.6847 | uppercase | Inter |
| Drawer input | 18 / 300 / normal / 25.2 | 24 / 300 / normal / 33.6 | none | Inter |
| Drawer placeholder | 18 / 300 / normal / normal | 24 / 300 / normal / normal | none | Inter |
| Popular search term | 18 / 300 / normal / 25.2 | 20.6 / 300 / normal / 23.072 | none | Inter |
| Suggested products label | 13 / 400 / normal / 18.2 | 16.6 / 400 / normal / 11.62 | uppercase | Mono |
| View all | 13 / 400 / normal / 18.2 | 14.5 / 400 / normal / 20.3 | uppercase | Inter |
| Predictive product title | 16 / 400 / normal / 17.6 | 23 / 400 / normal / 26.312 | uppercase | Inter |
| Predictive details and price | 16 / 400 / normal / 22.4 | 22 / 400 / normal / 30.8 | none | Inter |
| Tips label | 13 / 400 / 0.52 / 18.2 | 15.5 / 400 / 0.62 / 21.7 | uppercase | Mono |
| Tips body | 14 / 300 / normal / 19.6 | 18 / 300 / normal / 25.2 | none | Inter |
| Current page on collections, search and blog | 19.2 / 700 / normal / 26.88 | 25 / 700 / normal / 35 | none | Inter |
| Pagination links, arrow and accessible text on all three | 19.2 / 400 / normal / 26.88 | 25 / 400 / normal / 35 | none | Inter |

**Baseline flags.** At 375 the search hero label is 10 px and the page input is 14 px. They still need the 11 px and 16 px floors respectively. The drawer input is 18 px. The listing had no collection descriptions, product-type tabs, price-range fields, mixed results, empty states or predictive product types. The hidden no-script summary was measured with JavaScript enabled. No-script behavior remains unverified. The existing origin-trials CORS, Shop framing, HTTP 400 and account-menu fallback console messages remain outside scope.

### T12 after the part 2 migration (2026-12-17)

Same columns, units, routes and font stacks as T8. Role pairs read 375 → 1440. The search title slash keeps `title-wordmark`. The emphasized query inherits size and line-height and keeps the heading bold weight. The T9 findings below describe the pre-D3 blocker.

| Element | 375 after | 1440 after | Transform | Family | Role |
| --- | --- | --- | --- | --- | --- |
| Collection tile index | 13.333 / 700 / normal / 18.6662 | 25 / 700 / normal / 35 | none | Inter | `copy-s` → `copy-xl` |
| Collection tile title | 13.333 / 700 / 0.53332 / 18.6662 | 25 / 700 / -0.275 / 26.95 | uppercase | Inter | `label-s` → `title-m` |
| Collection tile Explore | 13.333 / 400 / 0.53332 / 18.6662 | 16 / 400 / 0.64 / 22.4 | uppercase | Inter | `label-s` → `label-m` |
| Search hero label and lines | 11.111 / 400 / 0.44444 / 15.5554 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `note-s` → `note-l` |
| Search hero title and slash | 20.0195 / 700 / -0.240234 / 21.1406 | 61.035 / 700 / -0.793455 / 63.1102 | uppercase | Inter | `title-l` → `title-2xl title-wordmark` |
| Search hero subtitle | 19.2 / 300 / normal / 26.88 | 48.828 / 300 / normal / 68.3592 | uppercase | Inter | `copy-l title-descriptor` → `copy-display title-descriptor` |
| Search hero emphasized query | 19.2 / 700 / normal / 26.88 | 48.828 / 700 / normal / 68.3592 | uppercase | Inter | inherit subtitle |
| Search hero metadata | 13.333 / 400 / normal / 18.6662 | 25 / 400 / normal / 35 | none | Inter | `copy-s` → `copy-xl` |
| Search page input | 16 / 400 / normal / 22.4 | 25 / 400 / normal / 35 | none | Inter | `copy-m` → `copy-xl` |
| Search page placeholder | 16 / 400 / normal / normal | 25 / 400 / normal / normal | none | Inter | inherit input |
| Filter heading (hidden at 375) | 16 / 400 / 0.64 / 22.4 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `label-m label-mono` |
| Filter trigger (hidden at 1440) | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono | `label-s label-mono` |
| No-script filter summary (hidden) | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono | `label-s label-mono` |
| Filter drawer title (hidden at 1440) | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono | `note-m` |
| Search results summary | 11.111 / 400 / 0.44444 / 15.5554 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `note-s` → `note-l` |
| Sort prefix, sizers, select and options | 13.333 / 400 / 0.53332 / 18.6662 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `label-s label-mono` → `label-m label-mono` |
| Filter groups, Apply and Clear all | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono | `label-s label-mono` |
| Filter option text and count | 13.333 / 400 / normal / 18.6662 | 12.8 / 400 / normal / 17.92 | none | Inter | `copy-s` |
| Result eyebrow (hidden at 375) | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono | `note-m` |
| Result title and title link | 13.333 / 700 / 0.53332 / 18.6662 | 16 / 700 / 0.64 / 22.4 | uppercase | Inter | `label-s` → `label-m` |
| Result subtitle | 13.333 / 400 / normal / 18.6662 | 12.8 / 400 / normal / 17.92 | none | Inter | `copy-s` |
| Result price | 16 / 700 / normal / 22.4 | 20 / 700 / normal / 28 | none | Inter | `price-m` → `price-l` |
| Result View details | 13.333 / 700 / 0.53332 / 18.6662 | 12.8 / 700 / 0.512 / 17.92 | uppercase | Mono | `label-s label-mono` |
| Search drawer title | 21.9726 / 700 / -0.263671 / 23.2031 | 39.063 / 700 / -0.468756 / 41.2505 | uppercase | Inter | `title-l` |
| Drawer kicker and popular label | 13.333 / 400 / 0.53332 / 18.6662 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `note-m` → `note-l` |
| Drawer heading | 16 / 400 / -0.168 / 17.424 | 25 / 400 / -0.275 / 26.95 | uppercase | Inter | `title-s` → `title-m` |
| Drawer input | 19.2 / 300 / normal / 26.88 | 25 / 300 / normal / 35 | none | Inter | `copy-l` → `copy-xl` |
| Drawer placeholder | 19.2 / 300 / normal / normal | 25 / 300 / normal / normal | none | Inter | inherit input |
| Popular search term | 19.2 / 300 / normal / 26.88 | 20 / 300 / normal / 28 | none | Inter | `copy-l` |
| Suggested products label | 13.333 / 400 / 0.53332 / 18.6662 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `note-m` → `note-l` |
| View all | 13.333 / 400 / 0.53332 / 18.6662 | 16 / 400 / 0.64 / 22.4 | uppercase | Inter | `label-s` → `label-m` |
| Predictive product title | 16 / 400 / normal / 22.4 | 25 / 400 / normal / 35 | uppercase | Inter | `copy-m` → `copy-xl` |
| Predictive price | 16 / 400 / normal / 22.4 | 20 / 400 / normal / 28 | none | Inter | `price-m` → `price-l` |
| Predictive details wrapper | 16 / 400 / normal / 22.4 | 16 / 400 / normal / 22.4 | none | Inter | Inherited, no direct text |
| Tips label | 13.333 / 400 / 0.53332 / 18.6662 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `note-m` → `note-l` |
| Tips body | 13.333 / 300 / normal / 18.6662 | 16 / 300 / normal / 22.4 | none | Inter | `copy-s` → `copy-m` |
| Current page on collections, search and blog | 19.2 / 700 / normal / 26.88 | 25 / 700 / normal / 35 | none | Inter | `copy-l` → `copy-xl` |
| Pagination links, arrow and accessible text on all three | 19.2 / 400 / normal / 26.88 | 25 / 400 / normal / 35 | none | Inter | `copy-l` → `copy-xl` |

**Flags.** Comparing the T8 and T12 endpoint measurements found no weight, case or family changes. No measured size moved by more than one step using the nearest computed scale points. Line-height changed on the collection tiles, search hero, page input, page filter heading, trigger, no-script summary, drawer title, results summary, search drawer copy and predictive product titles at both widths. The predictive price and its wrapper changed line-height at 1440 only. Placeholders, shared sort, filter groups and actions, result cards and pagination kept their T8 line-heights. Independent role probes for the collections tiles and predictive drawer remain pending.

On `/collections/all` at 375 and 1440, the label, title and grid row measurements matched the pre-D3 readings. No subtitle rendered on that route. The shared subtitle on `/collections` still measures 16 px and 25 px respectively. Pagination on `/blogs/news` matched search and collections at both widths and had no overflow, clipped text or broken words.

### T12 search and drawer results through the stop

Chrome DevTools MCP confirmed `copy-display` in the search hero at 1440. Its named container query starts at 131.181rem, the point where 3.35cqi reaches the midpoint of steps 4 and 5 at the default desktop scale. The subtitle keeps `title-descriptor` at every measured width. The metadata and subtitle variants are scoped to `.search-page__hero-region`. At 1024 the original size is closest to step 3, one step above the largest smaller paragraph role, `copy-xl`. The search page's 375 input uses the same `max()` with `--font-input-floor` and step 0 as the quantity input.

| Width | Search subtitle before | After | Role | Page input | Drawer input | Minimum space below result link |
| ---: | ---: | ---: | --- | ---: | ---: | ---: |
| 375 | 19 | 19.2 | `copy-l` | 16 | 19.2 | 14 |
| 768 | 24.1535 | 23.859 | `copy-xl` | 16 | 23.859 | 20 |
| 1024 | 32.7295 | 24.4135 | `copy-xl` | 16 | 24.4135 | 20 |
| 1440 | 46.6655 | 48.828 | `copy-display` | 25 | 25 | 23.453 |

Search page measurements used the open sort at all widths and the expanded filter groups in the sidebar or separate mobile drawer. The 375 label rose from 10 to 11.111 px through `note-s`. At 375 and 1440 the DevTools comparison of size, family, tracking and line-height against isolated roles (step 5 on the display probe) found 0 mismatches in 20 search checks at each width. The search results fit all four widths with no page overflow, broken words or overlapping rows. At 1440 all four rows were 448.297 px tall. Only crosshairs extended beyond the grid items at the two endpoint widths. The filter panel scrolled 225 px at 375 and brought the last option and both actions inside its bounds. Hit tests at their centers did not confirm the targets. The three predictive suggestions fit at all four widths. The absent T8 states remain unverified.

### C1 baseline before editing the title roles (2026-12-17)

`git show HEAD:snippets/listing-hero.liquid` sets the non-breadcrumb title to the heading scale times `clamp(2.4rem, 4.44cqi, 6.3rem)`. At up to 48rem it uses `clamp(1.9rem, 6cqi, 2.5rem)`. `git show HEAD:sections/collections.liquid` has no hero size override. Chrome DevTools MCP measured 1rem as 10 CSS px and the heading scale as 1. A temporary copy with the committed declarations in the same container confirmed the calculated sizes and fitted on one line at every width. The probes were removed immediately.

| Viewport | Hero width | HEAD calculation (px) | Nearest scale step | Pre-C1 size | Single-line width / available (px) | Lines |
| ---: | ---: | --- | ---: | ---: | ---: | ---: |
| 375 | 328 | 328 × 0.06 = 19.68 | 1 | 20.0195 | 179.53 / 178.23 | 2 |
| 768 | 721 | 721 × 0.0444 = 32.0124 | 3 | 35.6358 | 313.84 / 281.19 | 2 |
| 1024 | 977 | 977 × 0.0444 = 43.3788 | 5 | 46.1287 | 405.89 / 381.03 | 2 |
| 1440 | 1393 | 1393 × 0.0444 = 61.8492 | 6 | 61.035 | 536.66 / 543.27 | 1 |

The title needed more width than was available at both tablet widths, so it wrapped. The line-height then put it over the absolutely positioned subtitle. At 375 the title wrapped but normal flow kept the subtitle below it.

### C1 and T12 final browser checks (2026-12-17)

Only the `list-collections` title role selection in `snippets/listing-hero.liquid` changed. All four titles now fit on one line. The step comparison uses the nearest scale point for the HEAD calculation above. Values are CSS px. The gap is the first subtitle text range's top minus the last title text range's bottom.

| Viewport | Title role on the collections list | Step | Size / weight / tracking / line-height | Text gap | Step change from HEAD |
| ---: | --- | ---: | --- | ---: | ---: |
| 375 | `title-m` | 0 | 16 / 700 / −0.176 / 17.248 | 8.2343 | −1 |
| 768 | `title-m title-wordmark` | 2 | 23.859 / 700 / −0.262449 / 25.72 | 11.7813 | −1 |
| 1024 | `title-l title-wordmark` | 4 | 37.3005 / 700 / −0.447606 / 39.3894 | 11.1875 | −1 |
| 1440 | `title-2xl title-wordmark` | 6 | 61.035 / 700 / −0.793455 / 63.1102 | 7 | 0 |

The title kept uppercase Inter, upright at 375 and italic at the other widths. The roles supply tracking and line-height. No position, width, spacing or line-height override changed. C1 reduced the size at 375 as well because the previous title exceeded the available width by 1.30 px. The 24 and 30 px text overlaps at 768 and 1024 are gone. At the four container switches (370, 821, 1062 and 1377 px), the title also stayed on one line with respective gaps of 7.83, 3.02, 4.66 and 6.16 px.

Chrome DevTools MCP compared the visible text ranges of each hero block with the other blocks after fonts settled. At 375, 768, 1024 and 1440, all 12 combinations of width and route had one-line titles, zero intersections, no new clipping, broken words or horizontal overflow.

- `/collections/all` and `/search?q=shirt&type=product` kept their title roles and computed sizes of 20.0195, 35.6358, 46.1287 and 61.035 px. The collection has no subtitle. Search title-to-subtitle text gaps measured 8.125, 6.5469, 10.375 and 22.0782 px. The search subtitle still reaches `copy-display` only at the desktop end of these four measurements.
- At each endpoint, all three collection tile comparisons and 12 drawer and predictive comparisons matched the isolated roles for size, family, tracking and line-height. These complete the earlier 20 search comparisons per endpoint. No further weight, case, family or size flags. The 375 search page input rose from 14 to 16 px and the drawer input measures 19.2 px. The 375 search hero label rose from 10 to 11.111 px.
- At 375 the foreground filter panel scrolled 225 px. Repeat center hit tests reached Tank Tops (1), Apply filters and Clear all. At both endpoints all three predictive suggestions scrolled fully above the tips and hit tests reached each link. No search grid row clipped content, so D2 remains limited to the collection grid.
- `/blogs/news` pagination at 375 and 1440 retained `copy-l` and `copy-xl` respectively, at 19.2 / 26.88 and 25 / 35 px size / line-height. The current page measured 700 and the other links 400. Targets were at least 44 px with no text collision or clipping.

### Final validation after C1

- `npm.cmd run lint:theme` passed. The theme-wide `[stylesheet-font-size]` count before baseline went from 213 to 152 at the checkpoint and 107 at completion. `[stylesheet-spacing]` stayed at 986, `[raw-spacing]` at 3 and both JavaScript checks at 0. The read-only `node -e` call to `runThemeLint` found 0 remaining in each of the 11 files, down from 106 total. None of their font-size baseline entries remain.
- `npm.cmd run lint:compat` and `npm.cmd run scan:compat` passed with 58 stylesheet blocks and 0 JavaScript blocks. `npm.cmd run lint:liquid-syntax` passed. `npm.cmd run test:theme-check` inspected 167 files with no offenses. No motion declarations changed.
- `npm.cmd run build:tw` passed. Only the generated CSS was staged to check reproducibility. Rebuilding left `git diff --exit-code -- assets/tailwind.output.css` empty and `git hash-object assets/tailwind.output.css` returned `4c3f31f197f7c5d9cc764d2895473ca93d1d0c6c` across builds.
- `npm.cmd run test:layout` passed on nine pages with 0 new issues. `npm.cmd run shopify:dev` remains running on port 9292 for review.
- `npm.cmd run lint:records`, `git diff HEAD --check` and `npx prettier --check` passed with all 28 changed paths supplied to Prettier, subject to repository ignores.

### T13 final fidelity review

`npm.cmd run fidelity -- docs/design/fidelity/<id>/spec.json` reached the development store for CL1 after C1, then SR1, OV2 and BL1. CO1 and CO2b retain their earlier ST4 captures. Their source hashes predate C1, which changes only the collections list branch and its generated utilities. The four-width live check above confirmed the collection hero was unchanged. Inspected the side-by-side, overlay and diff for all six and the CL1 live views at the smaller widths. No horizontal overflow was reported. A `node -e` comparison to `git show HEAD:docs/design/fidelity/<id>/report.json` confirmed matching design and spec hashes.

| Report | HEAD 1440 | ST4 1440 | Delta | Visual findings |
| --- | ---: | ---: | ---: | --- |
| CL1 | 0.0366 | 0.0384 | +0.0018 | Subtitle, index and action typography differ. Card and pager positions hold. C1 clears the tablet subtitle. |
| CO1 | 0.0668 | 0.0631 | −0.0037 | D2 adds 43.75 px to the grid. The live catalog and tabs differ from the design. |
| CO2b | 0.0684 | 0.0648 | −0.0036 | The taller middle row keeps View details visible. The pager and strip move down about 43.7 px. |
| SR1 | 0.0464 | 0.0509 | +0.0045 | The hero frame, field, sort and rule hold. The grid moves down 1.7 px. Search terms, tabs and products differ from the design. |
| OV2 | 0.0314 | 0.0595 | +0.0281 | Taller role line-heights shift the field, popular searches and suggestions down. See measurements below. |
| BL1 | 0.0875 | 0.0875 | 0.0000 | Measured positions and sizes hold. Live thumbnails and journal copy differ from the design. |

**OV2 exceeds +0.005.** The overlay shows vertically offset field outlines and lower labels and links. The drawer stays 591 × 1000 px and the close control is unchanged. Compared with the committed live measures, the kicker grows from 10.8 to 22.4 px and the heading from 17.7 to 26.9 px. The extra 20.8 px moves the 81 px field from Y 236.5 to 257.3. The popular label adds another 11.6 px. View all and the first product image move down 32.3 px (image Y 628.9 to 661.2). Product and tips masks limit what the diff shows, so the live scroll and hit tests above checked access. D1 keeps the roles' line-heights.

**Remaining coverage and adjacent findings.** Current data did not expose price ranges (including the mobile input floor), product-type tabs, rating text, collection descriptions, mixed or empty results, predictive product types or the missing collection hero variants. No-script behavior remains unverified. At 375, collection tile titles 03, 04 and 05 still ellipsize as they did before T9. The existing origin-trials CORS, blocked Shop frame, HTTP 400 and account-menu fallback messages were left alone. No commit or acceptance.

The following interim findings preserve the earlier stops and their measurements. The C1, T12 and T13 results above supersede their pending checks.

### T12 blocker on the collections list (2026-12-17)

Chrome DevTools MCP text ranges on `/collections` and the CL1 capture show “COLLECTIONS” on top of “EXPLORE THE AXIS / LAYR”. The title breaks after “ALL”. Its second line and the subtitle's first line share the same space. Both lines stay within the page width, so the horizontal overflow and clipping checks missed the collision.

| Viewport (CSS px) | Hero width | Title role | Title size / line-height | Title bottom Y | Subtitle top Y | Box overlap | Text range overlap |
| ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 768 | 721 | `title-l` | 35.6358 / 37.6314 | 222.016 | 184.547 | 37.469 | 24 |
| 1024 | 977 | `title-xl` | 46.1287 / 48.2044 | 292.031 | 246.844 | 45.188 | 30 |

The shared `snippets/listing-hero.liquid` positions the title at 11.48cqi with a 39cqi maximum width and the subtitle at 16.72cqi. The space between their tops accommodates a single title line. The computed title and subtitle sizes at both widths match the pre-D3 readings. The D3 selector is limited to the search wrapper. No part 1 file was edited. The collection list hero clears at 375 and 1440. The three 375 tile titles already ellipsized before T9 remain the same three (03, 04 and 05).

D2 permits only the filtered product grid adjustment. The collections hero needs a separate decision before any change to the shared hero or its layout. The development server stays on port 9292 for review.

### Part 2 validation through the stop

- `npm.cmd run lint:theme` passed with `[stylesheet-font-size] 107 before baseline`, `[stylesheet-spacing] 986 before baseline`, `[raw-spacing] 3 before baseline`, `[js-custom-event] 0 before baseline` and `[js-section-mutation] 0 before baseline`. The T8 `node -e` call to `runThemeLint` now returns 0 for each of the four files, 0 total and no corresponding baseline entries. Only those four entries were removed in part 2.
- `npm.cmd run build:tw` passed. The rebuild in `npm.cmd run scan:compat` produced identical output. `git hash-object assets/tailwind.output.css` returned `587e6e5a646fef553cf0e45f40ee8a76345376d0` both times. The diff against the index still includes the unstaged ST4 utilities. Nothing was staged or committed.
- `npm.cmd run lint:compat` and `npm.cmd run scan:compat` passed with 58 stylesheet blocks and 0 JavaScript blocks. `npm.cmd run lint:liquid-syntax` passed. `npm.cmd run test:theme-check` inspected 167 files with no offenses. No motion declarations changed.
- `npm.cmd run test:layout` with network access and the development server running passed across nine pages with 0 new issues. The browser collision above blocks handoff.
- `npm.cmd run lint:records`, `git diff --check` and `npx prettier --check` on the changed paths passed after wrapping tags and sorting variants in the collections and search sections. Prettier ignores the documentation, baseline and generated CSS.

### Partial T13 captures

The two captures started while the four-width browser pass was running. `npm.cmd run fidelity -- docs/design/fidelity/CL1/spec.json` and `npm.cmd run fidelity -- docs/design/fidelity/CO1/spec.json` reached the development store. A `node -e` comparison with `git show HEAD:docs/design/fidelity/<id>/report.json` confirmed unchanged design and spec hashes. The 1440 ratios do not cover the tablet issue.

| Report | Committed 1440 | Current 1440 | Delta |
| --- | ---: | ---: | ---: |
| CL1 | 0.0366 | 0.0384 | +0.0018 |
| CO1 | 0.0668 | 0.0631 | −0.0037 |
| CO2b (part 1) | 0.0684 | 0.0648 | −0.0036 |
| SR1 | 0.0464 | Pending | — |
| OV2 | 0.0314 | Pending | — |
| BL1 | 0.0875 | Pending | — |

The CL1 live images at 768 and 1024 confirm the collision. The full side-by-side, overlay and diff review remains pending.

### T9 blocker on the search subtitle

The “Results for” line in `sections/search.liquid` renders through `snippets/listing-hero.liquid` as `p.listing-hero__subtitle` with an emphasized query inside. At 1440 both measure 46.6655 px, nearest step 5 (48.828 px). Chrome DevTools MCP measured temporary role probes in the same container and removed them. The largest paragraph size, `copy-xl`, is step 2 (25 px). Steps 3 and 4 are 31.25 and 39.063 px. Falling back to `copy-xl title-descriptor` loses 21.6655 px and changes line-height from 47.2255 to 35 px. The descriptor supplies light italic styling only. At 375 `copy-l` measures 19.2 px against 19 px.

The 48.828 px `title-xl` tier is restricted to h1–h6 by `typography-tier-heading`. A descendant variant on the search wrapper cannot make the paragraph a heading. D1 only permits keeping weight and case. A decision on the desktop size exception or a wider role contract is required. The part 1 files remain unchanged. No D2 extension was applied. The development server remains on port 9292.

### D2 re-check at the part 1 checkpoint (2026-12-17)

Only the filtered grid's `grid-auto-rows` changed in `sections/collection.liquid` under `@container collection-grid (min-width: 80.01rem)`. Chrome DevTools MCP on `/collections/all` measured `minmax(328.547px, auto)` at 1440. Rows 01–03 and 07–09 kept their minimum. Row 04–06 grew by 43.75 px. No role line-height changed under D2.

| Width (CSS px) | Row heights in order (px) | Space below card 06 link (px) | Page overflow (px) |
| ---: | --- | ---: | ---: |
| 375 | 123.86 × 2, 129.70 × 3, 179.36, 129.70 × 3 | 14 | 0 |
| 768 | 428.67 × 2, 485.02, 428.67 × 2 | 20 | 0 |
| 1024 | 439.73 × 2, 495.86, 439.73, 439.72 | 20 | 0 |
| 1440 | 328.55, 372.30, 328.55 | 17.81 | 0 |

At 1440 the View details link on card 06 ends 353.48 px from the top of its 371.30 px card. Its bottom moved from 25.94 px outside to 17.81 px inside. The screenshot shows the full link below the swatches, above card 09. All five points tested across the link hit card 06 at each width. Across all four widths, every link stayed inside its card, no rows overlapped and text ranges showed no clipping or broken words. Decorative crosshairs extend 7 px past the grid within the page margin.

**T5 re-run after D2**

- `npm.cmd run lint:theme` passed with `[stylesheet-font-size] 152 before baseline`, `[stylesheet-spacing] 986 before baseline`, `[raw-spacing] 3 before baseline`, `[js-custom-event] 0 before baseline` and `[js-section-mutation] 0 before baseline`. All counts match the revised D1 run.
- `npm.cmd run lint:liquid-syntax` and `npx prettier --check sections/collection.liquid` passed. `npm.cmd run test:theme-check` inspected 167 files with no offenses.
- `npm.cmd run build:tw` passed. Before and after the build, `git diff -- assets/tailwind.output.css | git hash-object --stdin` returned `9b76f04aae7abc5f9263652eb8407dcb193df192`. The generated file still hashes to `82f74b9fdf6016d4eb41462ab381dae098df3495`. The 508 added lines from the role migration remain unstaged. D2 added no generated changes.
- `npm.cmd run test:layout` with the development server running and network access passed across nine pages with 0 new issues.
- `npm.cmd run lint:records` passed with 0 board topics and 0 pending migration lines. `git diff --check` passed.

**T7 regression check**

`npm.cmd run fidelity -- docs/design/fidelity/CO2b/spec.json` reached the storefront and reported no horizontal overflow at all four widths. The [CO2b report](../design/fidelity/CO2b/report.md) shows 0.0648 at 1440, below the 0.0734 limit. The committed `HEAD:docs/design/fidelity/CO2b/report.json` has the same spec and design hashes and a 0.0684 diff.

The side-by-side and overlay show the full middle row of links and aligned column dividers. Compared with the committed report, the grid starts at the same height, the frame grew 43.75 px and pagination and the service strip moved down about 43.7 px. The diff still highlights hero copy, filter actions and the service strip. The live store has different products and filters and lacks the design's tabs and hero CTA. Much of the product area is masked in the diff, so the browser measurements above verify the links. The T1 absent states remain unverified. The server stays on port 9292 for review. No part 2 work or commit.

### T1 measurements before migration

`npm.cmd run lint:theme` passed and printed `[stylesheet-font-size] 213 before baseline`, `[stylesheet-spacing] 986 before baseline`, `[raw-spacing] 3 before baseline`, `[js-custom-event] 0 before baseline` and `[js-section-mutation] 0 before baseline`. A read-only `node -e` call to `runThemeLint(process.cwd())` in `.agents/skills/check-theme-architecture/scripts/lint-theme.js` read `counts['stylesheet-font-size']`. It returned 61 in this checkpoint and 152 elsewhere.

| Liquid file | Before |
| --- | ---: |
| `sections/collection.liquid` | 10 |
| `snippets/listing-grid.liquid` | 17 |
| `snippets/listing-hero.liquid` | 17 |
| `snippets/listing-filters.liquid` | 8 |
| `snippets/listing-sort.liquid` | 5 |
| `snippets/listing-tabs.liquid` | 2 |
| `snippets/pagination.liquid` | 2 |

Chrome DevTools MCP `evaluate_script` read `getComputedStyle` after `document.fonts.ready` on `http://127.0.0.1:9292/collections/all`. The 1440 capture had all sidebar groups expanded and the sort select matching `:open`. At 375 the native select and the modal drawer were opened separately. The table uses the open drawer for filters and the open select for the underlying page. With the drawer open the underlying hero title and slash measured 19 / 700 / -0.532 / 16.72.

Each width lists size / weight / letter-spacing / line-height. Lengths are CSS px. Transform and family were identical across widths. Inter means `Inter, sans-serif` and Mono means `"Roboto Mono", ui-monospace, Consolas, Menlo, monospace`. Repeated elements with identical computed values share a row.

| Element | 375 before | 1440 before | Transform | Family |
| --- | --- | --- | --- | --- |
| Hero label and lines | 9.5 / 400 / 0.38 / 10.906 | 17.8304 / 400 / 1.33728 / 17.973 | uppercase | Mono |
| Hero title and slash | 19.68 / 700 / -0.55104 / 17.3184 | 61.8492 / 700 / -1.73178 / 54.4273 | uppercase | Inter |
| Hero annotation terms and values | 9.5 / 400 / 0.19 / 10.374 (hidden) | 14.7658 / 400 / 0.295316 / 16.1243 | uppercase | Mono |
| Hero secondary annotation and lines | 10 / 400 / 0.4 / 12.32 | 14.5 / 400 / 0.58 / 17.864 | none | Mono |
| Filter sidebar heading | 12.5 / 400 / 0.75 / 13.75 (hidden) | 17 / 400 / 1.02 / 18.7 | uppercase | Mono |
| Filter drawer heading | 13.5 / 400 / 0.81 / 14.85 | 13.5 / 400 / 0.81 / 14.85 (hidden) | uppercase | Mono |
| Filter trigger | 11.5 / 400 / 0.69 / 12.65 | 11.5 / 400 / 0.69 / 12.65 (hidden) | uppercase | Mono |
| Product count | 11.5 / 400 / 0.46 / 12.65 | 16.4374 / 400 / 0.657496 / 18.0811 | uppercase | Mono |
| Sort prefix, sizers, select and options | 11.5 / 400 / 0.575 / 11.592 | 16.5 / 400 / 0.825 / 16.632 | uppercase | Mono |
| Filter group label | 12.5 / 400 / 0.625 / 13.75 | 12.5 / 400 / 0.625 / 13.75 | uppercase | Mono |
| Option text and count | 14 / 400 / normal / 19.6 | 14 / 400 / normal / 19.6 | none | Inter |
| Show more / less | 11 / 400 / 0.55 / 12.1 | 11 / 400 / 0.55 / 12.1 | uppercase | Mono |
| Apply filters and label | 12.5 / 400 / 0.75 / 13.75 | 12.5 / 400 / 0.75 / 13.75 | uppercase | Mono |
| Clear all | 11.5 / 400 / 0.69 / 12.65 | 11.5 / 400 / 0.69 / 12.65 | uppercase | Mono |
| Card eyebrow, number, slash and name | 12 / 400 / 0.6 / 13.2 (hidden) | 12.8078 / 400 / 0.640388 / 14.0885 | uppercase | Mono |
| Card title and link | 14.5 / 700 / 0.435 / 15.95 | 16.483 / 700 / 0.494491 / 16.3182 | uppercase | Inter |
| Card subtitle | 12 / 400 / normal / 16.8 | 13.1419 / 400 / normal / 15.6388 | none | Inter |
| Card price | 16 / 700 / normal / 17.6 | 18.3764 / 700 / normal / 18.3947 | none | Inter |
| Card action and label | 11.5 / 700 / 0.6325 / 12.65 | 13.5874 / 700 / 0.747305 / 12.2558 | uppercase | Mono |
| Pagination current | 18 / 700 / normal / 18.018 | 22 / 700 / normal / 22.022 | none | Inter |
| Pagination links, arrow and accessible text | 18 / 400 / normal / 18.018 | 22 / 400 / normal / 22.022 | none | Inter |

The current listing had no tabs, price-range fields, rating text, hero subtitle, CTA, breadcrumb, meta or empty state. The no-script controls were absent with JavaScript enabled. Their computed styles and the mobile price-input floor remain unverified. The visible 375 hero label (9.5 px) and secondary annotation (10 px) already fall below 11 px.

### T6 measurements after revised D1

Chrome DevTools MCP `evaluate_script` used the same listing, states and units as T1. A role pair is 375 → 1440. With the 375 drawer open the underlying hero title measured 19.104 / 700 / -0.229247 / 20.1738. The slash also carries `title-wordmark` to preserve its italic style.

| Element | 375 after | 1440 after | Transform | Family | Role |
| --- | --- | --- | --- | --- | --- |
| Hero label and lines | 11.111 / 400 / 0.44444 / 15.5554 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `note-s` → `note-l` |
| Hero title and slash | 20.0195 / 700 / -0.240234 / 21.1406 | 61.035 / 700 / -0.793455 / 63.1102 | uppercase | Inter | `title-l` → `title-2xl title-wordmark` |
| Hero annotation terms and values | 11.111 / 400 / 0.44444 / 15.5554 (hidden) | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `note-s` → `note-l` |
| Hero secondary annotation and lines | 11.111 / 400 / 0.44444 / 15.5554 | 16 / 400 / 0.64 / 22.4 | none | Mono | `note-s` → `note-l` |
| Filter sidebar heading | 13.333 / 400 / 0.53332 / 18.6662 (hidden) | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `label-s label-mono` → `label-m label-mono` |
| Filter drawer heading | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 (hidden) | uppercase | Mono | `label-s label-mono` |
| Filter trigger | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 (hidden) | uppercase | Mono | `label-s label-mono` |
| Product count | 11.111 / 400 / 0.44444 / 15.5554 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `note-s` → `note-l` |
| Sort prefix, sizers, select and options | 13.333 / 400 / 0.53332 / 18.6662 | 16 / 400 / 0.64 / 22.4 | uppercase | Mono | `label-s label-mono` → `label-m label-mono` |
| Filter group label | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono | `label-s label-mono` |
| Option text and count | 13.333 / 400 / normal / 18.6662 | 12.8 / 400 / normal / 17.92 | none | Inter | `copy-s` |
| Show more / less | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono | `label-s label-mono` |
| Apply filters and label | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono | `label-s label-mono` |
| Clear all | 13.333 / 400 / 0.53332 / 18.6662 | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono | `label-s label-mono` |
| Card eyebrow, number, slash and name | 13.333 / 400 / 0.53332 / 18.6662 (hidden) | 12.8 / 400 / 0.512 / 17.92 | uppercase | Mono | `note-m` |
| Card title and link | 13.333 / 700 / 0.53332 / 18.6662 | 16 / 700 / 0.64 / 22.4 | uppercase | Inter | `label-s` → `label-m` |
| Card subtitle | 13.333 / 400 / normal / 18.6662 | 12.8 / 400 / normal / 17.92 | none | Inter | `copy-s` |
| Card price | 16 / 700 / normal / 22.4 | 20 / 700 / normal / 28 | none | Inter | `price-m` → `price-l` |
| Card action and label | 13.333 / 700 / 0.53332 / 18.6662 | 12.8 / 700 / 0.512 / 17.92 | uppercase | Mono | `label-s label-mono` |
| Pagination current | 19.2 / 700 / normal / 26.88 | 25 / 700 / normal / 35 | none | Inter | `copy-l` → `copy-xl` |
| Pagination links, arrow and accessible text | 19.2 / 400 / normal / 26.88 | 25 / 400 / normal / 35 | none | Inter | `copy-l` → `copy-xl` |

**Flags.** Every row changed line-height at both widths (fourth value). Comparing the rendered elements against temporary role-only elements in their own containers found no size, family or tracking mismatches. Weights, case and families match T1, including regular mono controls, mixed-case camera units, card eyebrows at 400 and current pagination at 700. The 375 label and secondary annotation rose to 11.111 px. No measured role moved more than one scale step. The T1 absent states are still unverified, including the price range input. Its mobile classes use the mono control at step 0.

**Layout blocker.** Chrome DevTools MCP on `/collections/all` at 1440 showed the next row covering the View details link on card 06 (Casual Knitted Shirt3, Brown, with swatches). The full-page screenshot showed the link missing between the swatches and card 09. In the grid's 29.5cqi rows (`sections/collection.liquid`), card 06 is 327.546875 px high. Its link starts 335.578125 px below its top and is 17.90625 px high. The bottom extends 25.9375 px past the card.

A read-only `node -e` sum of the single-line heights for eyebrow, title, subtitle, price and link gives 76.696 px from T1 and 104.16 px now (+27.464 px). Even reducing the eyebrow to `note-s`, the title to `label-s` and the price to `price-m` would save only 12.6 px and leave about 13.34 px outside. The subtitle and action already use their smallest matching roles. No smaller roles were substituted. Fixing this needs a decision beyond type-only D1, for example allowing the desktop filtered row to grow with its contents while keeping the current minimum.

Chrome DevTools MCP range and box checks found no page-width overflow, broken words or clipped listing text at 375, 768 or 1024. At 375 the drawer panel scrolls and both Apply and Clear all were reachable after scrolling. The 1440 card overflow is vertical and was visible despite the automated layout checks returning no geometric findings.

### Part 1 validation after revised D1

- `npm.cmd run lint:theme` passed with `[stylesheet-font-size] 152 before baseline`, `[stylesheet-spacing] 986 before baseline`, `[raw-spacing] 3 before baseline`, `[js-custom-event] 0 before baseline` and `[js-section-mutation] 0 before baseline`. The same `node -e` call to `runThemeLint` as T1 found 0 for every listed file, sum 0, no matching baseline entries and 152 elsewhere. `git diff` of the baseline shows only the requested removals.
- `npm.cmd run build:tw` and the rebuild in `npm.cmd run scan:compat` produced the same `git hash-object assets/tailwind.output.css` result, `82f74b9fdf6016d4eb41462ab381dae098df3495`. The new selectors are unstaged. The clean unstaged-diff check is pending.
- `npm.cmd run lint:compat` and `npm.cmd run scan:compat` passed (58 stylesheet blocks, 0 JavaScript blocks). `npm.cmd run lint:liquid-syntax` passed. `npm.cmd run test:theme-check` inspected 167 files with no offenses.
- `npm.cmd run lint:records`, `git diff --check` and `npx prettier --check` on the changed paths passed. The repository ignores docs, DESIGN.md, .agents and the generated stylesheet for Prettier. No transition or animation lines changed.
- `npm.cmd run test:layout` initially reported 79 runtime findings. The collection report showed `net::ERR_NETWORK_ACCESS_DENIED` for Shopify resources in the sandbox. The same command with network access passed with 0 new issues. No validator configuration or layout baseline changed.
- The already running development server remains on port 9292. The coordinator's D1 note was left as found. No commit, acceptance or part 2 implementation.

### Earlier D1 trial at T3 (superseded)

Chrome DevTools MCP on `/collections/all` confirmed that the requested classes reached the DOM. These temporary results use the T1 column order and units. The T1 values above were reused. Transform and family stayed as recorded in T1. Every row changed line-height. The bold entries mark weight regressions.

| Element | 375 trial | 1440 trial | Role and modifiers tested |
| --- | --- | --- | --- |
| Card eyebrow | 13.333 / **700** / 0.53332 / 18.6662 (hidden) | 12.8 / **700** / 0.512 / 17.92 | `note-m font-normal` on the same descendant variant, expected 400 |
| Card title | 16 / 700 / -0.16 / 17.6 | 16 / 700 / -0.16 / 17.6 | `title-xs uppercase` on the same descendant variant |
| Card subtitle | 13.333 / 400 / normal / 18.6662 | 12.8 / 400 / normal / 17.92 | `copy-s` |
| Card price | 16 / 700 / normal / 22.4 | 20 / 700 / normal / 28 | `price-m` below 96rem, otherwise `price-l` |
| Card action | 13.333 / 700 / 0.53332 / 18.6662 | 12.8 / 700 / 0.512 / 17.92 | `label-s label-mono` |
| Pagination current | 19.2 / **400** / normal / 26.88 | 25 / **400** / normal / 35 | `copy-xl font-bold` and `max-tablet:copy-l max-tablet:font-bold`, expected 700 |
| Pagination links | 19.2 / 400 / normal / 26.88 | 25 / 400 / normal / 35 | `copy-xl max-tablet:copy-l` |

- `npm.cmd run build:tw` emitted the roles and case utilities. `rg -c 'font-normal|font-bold' assets/tailwind.output.css --include-zero` returned 0. `tailwind/tailwind.input.css` resets `--font-weight-*` to `initial`. The eyebrow retained the bold role weight. The current page lost its emphasis because `copy-xl` inherits weight.
- `npm.cmd run lint:theme` reported 194 font-size findings before baseline and 4 issues during the trial. The grid and pagination each dropped to 0 font-size findings. `mixed-element` rejected the core modifiers on both stylesheet-owned elements, including the grid descendant variants. `settings-chain-liquid` rejected `font-bold` on the current page. Separately, the heading check assessed my `title-xs` descendant variant against the grid's `ul`. A label role could address that last finding alone.
- After removal, `npm.cmd run lint:theme` passed with the same counts as T1 (213 / 986 / 3 / 0 / 0). `git diff --stat` showed only `DESIGN.md` and this record. A fresh DevTools reload confirmed that the grid and current page no longer carried the trial classes. The server remains running.
- Revised D1 resolved this blocker by keeping the differing weights and case in each surface stylesheet.

### Original T3 findings before D1

Chrome DevTools MCP sampled existing utility classes on temporary hidden elements in the same containers and removed them immediately. These are candidate values. No storefront role was applied.

- Sort, filter trigger, group labels, more, apply and clear use regular Mono (400). Both `label-s label-mono` and `label-m label-mono` compute to 700. The smaller size is 13.333 px at 375 and 12.8 px at 1440. The larger size is 16 px at both widths. Using a label for the mixed-case option text would also uppercase it.
- The secondary annotation preserves `f 50.0 mm` and `Δ f/2.8`. Every `note-*` uppercases them. The nearest mobile note is `note-s` (11.111 px, 400). At 1440 the nearest note is `note-l` (16 px, 700). The regular desktop hero label, primary annotation and product count also map nearest to bold `note-l`. The desktop card eyebrow maps to `note-m` (12.8 px, 700).
- `title-*` uses the current heading transform of `none`. The hero and card titles are uppercase. The 17 px sidebar heading and 13.5 px drawer heading are uppercase Mono 400. A `title-xs` heading uses Inter 700 with no transform at 16 px.
- Pagination links use Inter 400 and the current page uses 700, all with transform `none`. The largest label, `label-m`, uses 16 px, 700 and uppercase. At 1440 the change from 22 to 16 px exceeds the adjacent 20 to 16 px interval.
- The grid delegates its text markup to the out-of-scope `snippets/product-card.liquid`. The project's `stylesheet-directive` check forbids `@apply` in Liquid stylesheet blocks. Applying individual roles there needs a permitted method or a scope decision.

Adjacent console findings before edits included a blocked origin-trials script, HTTP 400 responses, an account-menu fallback and a blocked Shop frame. No adjacent changes were made. The development server remains running.
