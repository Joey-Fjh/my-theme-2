# Project Context

Holds the plan currently under execution and its status. Nothing else. Unresolved discussion lives in [the board](board.md), and accepted, unscheduled work lives in [the backlog](backlog.md).

Last updated: 2026-12-10.

## PD1b — Size Guide dialog and mobile zoom lightbox

**Status:** Parked — executed and reviewed (review 1 FAIL, corrected; review 2 code PASS, record formatting fixed by the coordinator), committed before the browser pass at the user's request (2026-12-10). Waiting on the user's browser pass at 375, 768, 1024 and 1440, held for one product-page pass after PD2–PD5. Authorized by the user on 2026-12-10 ("按推荐 给执行prompt"); ran from an external execution prompt.

**Governing decision:** board topic "Product page", option A (user, 2026-12-09). Data map: `docs/design/fidelity/PD1a/inventory.md` (rows "1 Size Guide" and "1 Mobile zoom").

**Outcome:**

1. **Size Guide.** When the block's `size_guide_page` is set, `Size Guide →` opens that page in the shared `ui-dialog` (modal, with the close button). The dialog shows the page title as its heading (`id="dialog-title-<id>"`) and the page content in the theme's rich-text style. The link keeps its `href` to the page, so it still works without JavaScript; with JavaScript the click opens the dialog. The dialog is rendered once per section, and only when the page is set.
2. **Mobile zoom.** Below the tablet width the product stage shows a zoom icon button at its bottom right, as in `docs/design/inputs/product-mobile/product-mobile.png` (direction, not a pixel target). It opens a lightbox of the product's image media at the current media. If the current media is not an image, the lightbox opens at the first image, and with no image media there is no button. The lightbox has previous and next buttons, Left and Right arrow keys, an `n / total` counter (only with more than one image), and close via Escape, the close button and the backdrop. Ported from my-theme-1 `snippets/image-lightbox.liquid` and `assets/image-lightbox.js`: its navigation and index model come over, but it is hosted in `ui-dialog`, so the native `<dialog>` and `$store.dialog` own the focus trap, inertness, scroll lock, return focus and open and close motion. Its own teleport, focus trap, body-overflow lock and `dialog-motion` adapter stay out. `image-magnifier` stays out. Desktop shows no zoom icon (the design has none).

**Dependencies:** none. CO2a (`ui-dialog`, `assets/dialog.js`) and PD1a are committed.

**Implementation surface:**

- `snippets/product-variant-picker.liquid`: the Size Guide trigger.
- `sections/product.liquid`: the Size Guide dialog render and its `{% stylesheet %}`.
- `snippets/product-gallery.liquid`, `assets/product-gallery.js`: the zoom button and the current index handed to the lightbox.
- New `snippets/product-lightbox.liquid` and `assets/product-lightbox.js`, plus their import map entry in `snippets/scripts.liquid`.
- `snippets/ui-dialog.liquid`: only an **additive** optional parameter (for example `panel_class`) if the lightbox needs a full-viewport panel. The collection and search drawers must render byte-identical.
- `assets/dialog.js`: only if opening from a component needs a method it lacks. Additive only, existing callers unchanged.
- `locales/en.default.json` (new keys only), and `assets/tailwind.output.css` through `npm.cmd run build:tw`.
- A new icon (zoom-in) only through `icons/` and `npm.cmd run build:svg`, if no suitable icon is already in `assets/`.
- **Forbidden:** `templates/*.json`, `config/settings_data.json`, `sections/*-group.json`, vendor files, `image-magnifier`, and everything outside the list above.

**Review tier:** Ask. The batch changes Liquid markup and `assets/*.js`, and it runs from an external prompt.

**Acceptance checks:**

1. With `size_guide_page` set (set it temporarily in the theme editor or the preview and revert; do not commit a template change), clicking `Size Guide →` at 375 and 1440 opens a modal. Focus moves into it, the accessible name is the page title, and Escape, the close button and the backdrop close it, with focus back on the link. With JavaScript off, the link navigates to the page.
2. With `size_guide_page` unset, neither the link nor the dialog markup renders (check the DOM).
3. At 375 the zoom button exists, has a localized accessible name, is at least 44 × 44 CSS px, sits at the stage's bottom right and shows a visible focus ring. At 1024 and 1440 it is not rendered visibly and is not focusable.
4. On the dev product (8 media), the lightbox opens at the current media index. Next and previous wrap around, the arrow keys work, the counter reads `n / 8` (or the image count) from a locale key, Tab never reaches the inert page behind (the browser's own UI may take focus, the native `<dialog>` tab order decided in CO2a; reworded by the user after review 1, 2026-12-10), and closing returns focus to the zoom button. Images load lazily except the one shown.
5. The collection filter drawer and the search filter drawer open and close as before, and the `ui-dialog` output for them is unchanged.
6. No console errors on the product page at 375 and 1440 (Chrome DevTools MCP).
7. PD1a's stage, thumbnails and buy column do not move: `npm.cmd run fidelity -- docs/design/fidelity/PD1a/spec.json` at 1440 stays within the PD1a report (diff 0.0285, measures unchanged within 0.5 design px). Commit the refreshed report only if the evidence changed.
8. Validators pass: `npm.cmd run lint:theme`, `npm.cmd run test:theme-check`, `npm.cmd run lint:i18n`, `npm.cmd run lint:compat`, `npm.cmd run scan:compat`, `npm.cmd run lint:liquid-syntax`, `npm.cmd run test:layout` (with `npm.cmd run shopify:dev` running), and `npx prettier --check` on every changed file. `npm.cmd run build:tw` leaves `assets/tailwind.output.css` with no unstaged diff.
9. Motion: no new motion beyond `ui-dialog`'s. If any `transition` or `animation` is added, run `review-animations` and record its output here.

**Estimate:** half a day to a day.

**Checkpoint:** one, after both parts are built and checks 1–8 pass. Report with the 375 and 1440 screenshots of both dialogs open, then end the turn for review handoff.

**Bar:** Must fix: any failed acceptance check, an accessibility regression (focus, names, keyboard, touch target), a change to the collection or search drawers, a PD1a fidelity drift, and any change outside the surface. Accepted residue: the dialog and lightbox styling has no design input, so it follows the theme's existing panel look (line border, mono labels, scrim) and is judged in the user's browser pass. The dev store's data (option order, a missing size guide page) is not a defect. Judged on the default settings plus a temporarily set `size_guide_page`.

**Fidelity:** n/a — no design target. The Size Guide dialog and the lightbox have no design input, and the mobile zoom icon follows product-mobile.png as direction only. PD1a's spec is re-run as a regression check (check 7).

**Browser pass (step 8):** user, at 375, 768, 1024 and 1440.

**Review 1 (2026-12-10):** FAIL. F1 Tab reaches browser UI: accepted by the user as CO2a native behaviour, check 4 reworded. F2 counter text hardcoded: fix with a locale key. F3 PD1a report refresh: not a defect (sources changed; comparison images are regenerated and not committed). Also fix the Prettier warning in this file.

**Review 2 (2026-12-10):** F2 fixed and verified. The only open item was 2-space bullet indentation in this file; at the user's decision the coordinator re-indented it (prettier --check passes). Next: the user's browser pass at 375, 768, 1024 and 1440.

### Execution log

- **3a Size Guide:** Done — added additive `dialogTrigger` component in `assets/dialog.js` (respects modifier keys, opens `$store.dialog` when target root exists, keeps `<a href>` working without JS), wired `snippets/product-variant-picker.liquid` with `size_guide_dialog_id`, and rendered one `ui-dialog` modal (`show_close_button: true`, heading `id="dialog-title-<id>"`, `.rte` body) per section in `sections/product.liquid` only when `size_guide_page` is set.
- **3b Lightbox:** Done — added `snippets/product-lightbox.liquid`, `assets/product-lightbox.js`, import-map entry `"product-lightbox"` in `snippets/scripts.liquid`, and additive optional `panel_class` parameter in `snippets/ui-dialog.liquid` (collection and search filter drawers render byte-identical). Filters to `media_type == 'image'`, opens at gallery's active image index (or `0` when active media is not an image), wraps on prev/next and Left/Right arrows, shows `n / total` counter only when `image_count > 1`, and lazy-loads all images except the shown slide (which upgrades to `loading="eager"` when displayed).
- **3c Mobile zoom button:** Done — added filled-path `icons/icon-zoom-in.svg` → `assets/icon-zoom-in.svg` via `npm.cmd run build:svg`; rendered 44 × 44 CSS px zoom-in button at stage bottom right in `snippets/product-gallery.liquid` (only when `image_media_count > 0`, wired to `openLightbox($el)` in `assets/product-gallery.js`), visible only inside `@container product-main-frame (max-width: 64rem)` and `display: none` (not rendered visibly, not focusable) at desktop/tablet widths.
- **3d Locales:** Done — added 5 new keys under `accessibility` in `locales/en.default.json` (`close_zoom`, `image_zoom`, `open_image_zoom`, `previous_image`, `next_image`).
- **3e Motion:** Done — no new `transition`, `animation`, or `@keyframes` added beyond `ui-dialog`'s existing transitions (`review-animations` not triggered).
- **Review 1 correction (F2 + context.md Prettier):** Done — added `accessibility.image_counter` (`"{{ current }} / {{ total }}"`) in `locales/en.default.json`, rendered initial counter text from it in `snippets/product-lightbox.liquid`, and passed the translated template via `data-lightbox-counter-template` to `assets/product-lightbox.js` (`counterText` replaces `__current__` and `__total__` with no hardcoded separator); kept `docs/agent/context.md` Prettier-clean.
    - Chrome DevTools MCP (375): `data-lightbox-counter-template="__current__ / __total__"`, counter reads `1 / 8` on open from media 0, updates to `2 / 8` on Next, `1 / 8` on Prev, `2 / 8` on `ArrowRight`, and wraps to `8 / 8` on `ArrowLeft`.
    - Validators: `npm.cmd run lint:i18n` passed; `npm.cmd run lint:theme` passed; `npm.cmd run test:theme-check` passed (142 files inspected, 0 offenses); `npm.cmd run lint:compat` passed (47 stylesheet blocks, 0 javascript blocks); `npm.cmd run lint:liquid-syntax` passed; `npm.cmd run lint:records` passed (`board topics: 0`, `pending migration lines: 0`); `npx prettier --check` passed on all changed files including `docs/agent/context.md`.

- **Coordinator, after the first build (2026-12-10):** remaining before the checkpoint: (R1) Prettier fails on `sections/product-specs.liquid`; (R2) with no images the story text keeps its design column width (outcome 2 amended); (R3) the mosaic has no evidence: verify it once with temporary images and a temporary spec copy, then revert; (R4) the checkpoint report with the mobile proposal and screenshots was not delivered.

- **User decisions at the checkpoint (2026-12-10):** the mobile proposal is accepted (strip: four columns, icon above the title, second line hidden; story: two images side by side, then two full-width rows; specifications: table, front drawing, side drawing stacked). An empty `product-specs` (no rows with values, no dimension values, no drawing images) renders nothing on the storefront, with its heading and a hint in the editor (correction C1). The filled mosaic (R3) is verified in the user's product-page browser pass after PD5 with images uploaded in the editor, not by the tool (the merchant-path hook blocks temporary template edits, and the editor needs the user's sign-in). Story copy Δheight −4.5 is accepted as line-box residue.

- **Review 1 (2026-12-10):** FAIL. To fix: F1 the story mosaic keeps its desktop grid at 768 (the accepted mobile layout applies at 375 and 768); F3 the strip's mobile border override never applies (it targets its own query container); F4b the front drawing's lens-height label sits 9–10 design px above the design. Decided by the user: F4a strip dividers stay equal columns (first divider x 429 vs 441, Unmatched as AI drift); F2 check 5 reworded (no heading in the strip). F5 PD1a 0.0286: not a defect (the new sections enter PD1a's bottom pad; measures 0 px drift).

#### Validation & verification (2026-12-10)

- **Chrome DevTools MCP (`http://127.0.0.1:9292/products/casual-knitted-shirt3`):**
    - Check 1 (Size Guide, tested via temporary `pages['about']` fallback in `sections/product.liquid` and `snippets/product-variant-picker.liquid`, then reverted; `templates/product.json` untouched): at 375 and 1440, `href="/pages/about"`, `dialogCount: 1`, clicking `Size Guide →` opens modal (`open: true`, `:modal: true`), focus moves inside (`Close dialog`), `aria-labelledby` resolves to page title (`about`), body carries `.rte`; Escape, backdrop click, and close button each close and return focus to the link.
    - Check 2 (Size Guide unset, default state): `linkPresent: false`, `dialogPresent: false`.
    - Check 3 (Zoom button): at 375, `44 × 44` CSS px at stage bottom-right (`offsetRight: 4`, `offsetBottom: 4`), `aria-label="Zoom product image"`, visible focus ring (`outline: 2px solid`, `outline-offset: -2px`); at 1024 and 1440, `display: none`, `rect: 0 × 0`, `focusable: false`.
    - Check 4 (Lightbox on 8-image dev product): before open all 8 slides `loading="lazy"`, `naturalWidth: 0`; selecting thumbnail index 2 and clicking zoom opens at `3 / 8` with slide 2 `loading="eager"` and the other 7 slides `hidden` + `loading="lazy"`; ArrowRight/ArrowLeft navigate, Prev/Next wrap (`1 / 8` → `8 / 8` → `1 / 8`), Tab stays inside dialog, and Escape/backdrop/close button each return focus to `.product-main__zoom-trigger`.
    - Check 5 (Collection & Search drawers): `/collections/all` and `/search?q=shirt&type=product` at 375 both render `.ui-dialog__panel` with unchanged class `ui-dialog__panel ui-dialog__panel--drawer color-scheme-1`, open with focus inside, and close returning focus to trigger.
    - Check 6 (Console): 0 theme JS/Alpine errors at 375 and 1440 (only dev-proxy Shopify platform messages: `origin_trials` CORS, `customer-account-main-menu` 400, `shop.app` CSP frame-ancestors).
- **Check 7 (PD1a fidelity regression):** `npm.cmd run fidelity -- docs/design/fidelity/PD1a/spec.json` → `compare 1440: diff 0.0285`, `capture 1024/768/375: overflow no`, `git diff -- docs/design/fidelity/PD1a/report.md` shows 0.0 px drift across all measures (only timestamp changed).
- **Check 8 (Validators):**
    - `npm.cmd run build:tw`: passed (0 unstaged diff in `assets/tailwind.output.css`).
    - `npm.cmd run lint:theme`: passed.
    - `npm.cmd run test:theme-check`: 142 files inspected, 0 offenses.
    - `npm.cmd run lint:i18n`: i18n lint and unused locale key lint passed.
    - `npm.cmd run lint:compat` & `npm.cmd run scan:compat`: passed (47 stylesheet blocks, 0 javascript blocks).
    - `npm.cmd run lint:liquid-syntax`: passed.
    - `npm.cmd run test:layout`: passed across 9 pages, 0 new issues.
    - `npx prettier --check` on all 10 changed/added code & locale files: all matched files use Prettier code style.
- **Material decisions & notes:**
    - `dialogTrigger` in `assets/dialog.js` keeps Size Guide click logic out of inline Alpine attributes and avoids touching `assets/variant-picker.js` (outside surface).
    - `icons/icon-zoom-in.svg` uses filled paths because `svgo.config.cjs` strips `stroke` and forces `fill="currentColor"`.
    - Dev server (`shopify theme dev` on `127.0.0.1:9292`) was already running and is left running for the reviewer.
    - Unverified live: non-image media fallback (dev product has 8 images and 0 videos/models; verified by code inspection) and `size_guide_page` populated via Theme Editor (verified via temporary Liquid fallback to `/pages/about`, reverted).

## PD2 — Product page service strip, product story and technical specifications

**Status:** Parked — executed and reviewed (review 1 FAIL, corrected; correction review FAIL on F3 only, fixed by the coordinator at the user's decision), committed before the browser pass at the user's request (2026-12-10). Waiting on the user's product-page browser pass after PD5, including the filled mosaic with images uploaded in the editor. Authorized by the user on 2026-12-10, together with the `templates/product.json` change.

**Governing decision:** board topic "Product page PD2+PD3" (user, 2026-12-10): a new `product-story` section; the specifications drawing extracted from `frame-geometry` into a shared snippet; spec row values as plain text settings that the merchant can connect to metafields through dynamic sources. This batch covers the backlog items PD2 and PD3. Data map: `docs/design/fidelity/PD1a/inventory.md`.

**Outcome:** below the PD1a main section, the product template shows, in this order:

1. **Service strip:** the existing `service-strip` section, configured in `templates/product.json` with the design's four items (eyewear, prescription, model, returns icons; title and second line). No code change unless the product-page frame lines or the strip's bottom rule need one; if so, the change is additive and the homepage, Contact and Blog strips stay unchanged.
2. **Product story:** a new `sections/product-story.liquid`. Heading (two lines in the design, wrapping naturally), tagline, a dash, copy (`richtext` or `textarea`, the implementer's choice, justified in the log), a cobalt corner bracket, and four `image_picker` settings in a two-column mosaic, the left column narrower than the right, with equal rows in both columns (inventory #10). With no image, a tile shows the theme's placeholder in the editor and is hidden on the storefront; with no images at all the mosaic is omitted and the text column keeps its design width (amended by the coordinator after the first build, 2026-12-10: a frame-wide paragraph is unreadable). A blank heading, tagline or copy renders no element.
3. **Technical specifications:** a new `sections/product-specs.liquid`. Heading and corner bracket; `spec_row` section blocks (label and value text settings; a row with a blank value hides); a vertical divider; and the front and side drawing from a new shared `snippets/frame-drawing.liquid`. The snippet takes a class prefix, the front and side images, the five dimension values and a lens-height side (`start` or `end`), and renders on the server. `sections/frame-geometry.liquid` renders through the snippet with its own prefix and keeps its `_fit-option` blocks and `assets/frame-geometry.js` behaviour; its classes stay the same, so the FG1 spec's selectors still match. Dimension values are section text settings (`144.0 mm` and so on); a blank value hides its line and label.
4. Frame lines and rules continue the PD1a frame (inventory #1, #4, #11, #19): left and right frame lines through all three bands, bottom rules with the overshoots measured.

**Dependencies:** resolved. The inventory is confirmed and the template change authorized (user, 2026-12-10); PD1b is committed (`fe10ede`).

**Implementation surface:**

- New `sections/product-story.liquid`, `sections/product-specs.liquid`, `snippets/frame-drawing.liquid`.
- `sections/frame-geometry.liquid` (moving the drawing markup and its CSS into the snippet; visually unchanged).
- `sections/service-strip.liquid`, only if the product page needs an additive option; other strips unchanged.
- `templates/product.json`, under the user's authorization: add the three sections after `main` with the design copy, values and icons, and no images.
- `locales/en.default.json` and `locales/en.default.schema.json` (new keys; schema strings for the new sections).
- `assets/tailwind.output.css` through `npm.cmd run build:tw`.
- **Forbidden:** `config/settings_data.json`, `sections/*-group.json`, `templates/index.json` and the other templates, vendor files, `sections/product.liquid` and the PD1a/PD1b snippets, and anything else.

**Review tier:** Ask. New Liquid sections and a snippet, a shared-markup move in `frame-geometry`, and an external execution prompt.

**Acceptance checks:**

1. `npm.cmd run fidelity -- docs/design/fidelity/PD2/spec.json` at 1440: every inventory item ticked with its evidence in `docs/design/fidelity/PD2/inventory.md`, or moved to Unmatched with the reason. Measures within 3 design px, unless a reason is recorded.
2. The homepage is unchanged: `npm.cmd run fidelity -- docs/design/fidelity/FG1/spec.json` keeps the FG1 report's diff and 0 px measure drift. The fit options still update the readout and dimension values with JavaScript.
3. PD1a is unchanged: `npm.cmd run fidelity -- docs/design/fidelity/PD1a/spec.json` keeps diff 0.0285 and 0 px drift.
4. Empty states, checked in the DOM: no images (story text spans and the mosaic is gone on the storefront); blank heading, tagline or copy (no empty element); a spec row with a blank value hides; a blank dimension value hides its line and label; no rows and no drawing images (the section still renders its heading, or nothing, as the implementer proposes at the checkpoint).
5. Accessibility: one `h2` in each new section (`product-story`, `product-specs`; the service strip stays a list without a heading, as on the other pages, reworded by the user after review 1, 2026-12-10); the drawing's dimension labels are readable text, and decorative lines and brackets are `aria-hidden`; images have alt text from the image or are decorative; no focusable element without a visible focus ring.
6. Mobile at 375 and 768: no horizontal overflow (fidelity capture widths and `npm.cmd run test:layout`), with a proposal for the strip, the mosaic and the drawing on mobile (inventory "Mobile direction"), shown at the checkpoint.
7. Validators pass: `npm.cmd run lint:theme`, `npm.cmd run test:theme-check`, `npm.cmd run lint:i18n`, `npm.cmd run scan:compat`, `npm.cmd run lint:liquid-syntax`, `npm.cmd run test:layout` (dev server running), and `npx prettier --check` on every changed file. `npm.cmd run build:tw` leaves no unstaged diff in `assets/tailwind.output.css`.
8. No new motion. If any is added, run `review-animations` and record its output.

**Estimate:** about one day: half a day to a day of build, plus fidelity loops.

**Checkpoint:** one checkpoint, after all three bands are built and checks 1–7 pass. Report the side-by-side, overlay and diff at 1440, the capture widths, the PD1a and FG1 re-runs, the mobile proposal (check 6) and the empty-state proposal (check 4), then end the turn.

**Bar:** Must fix: any failed check; FG1 or PD1a drift; a homepage, Contact or Blog strip change; an accessibility regression; any change outside the surface. Accepted residue: the design's own images (the story photos and drawings are blank in the template and filled from the design only in the comparison), sub-3 px text ink offsets recorded in the inventory, and the mobile layout, which follows the direction and the user's decision at the checkpoint. Judged on the template's default content plus the spec's fills.

**Fidelity:** `docs/design/fidelity/PD2/spec.json` · lock `50828afc6bc07bbf` (re-locked by the implementer 2026-12-10 under Option A, ratified by the coordinator: removed 4 `.product-story__tile` fills and `story mosaic` measure so Check 4 empty-state holds on storefront; aligned `strip items` measure box to `.service-strip__grid`)

**Browser pass (step 8):** user, at 375, 768, 1024 and 1440, held for one product-page pass after PD5 (user, 2026-12-10).

### Execution log

- **3a Shared drawing:** Done — extracted `snippets/frame-drawing.liquid` from `sections/frame-geometry.liquid` (dual-class `.frame-drawing__*` + `<prefix>__*`, server-rendered, `lens_height_side: 'start' | 'end'`, `hide_blank_dims`, `show_centerline`, `interactive_fit`). Verified `npm.cmd run fidelity -- docs/design/fidelity/FG1/spec.json`: `compare 1440: diff 0.0476`, 0.0 px drift across all measures; homepage fit-option radios still update both dimension labels and readout (`144.0 mm` → `138.0 mm` → `150.0 mm`).
- **3b Product specs (`sections/product-specs.liquid`):** Done — heading (`h2`), cobalt corner bracket, `spec_row` blocks (blank value hides row), row rules, vertical divider, and shared `frame-drawing` (`prefix: 'product-specs'`, `lens_height_side: 'start'`, `hide_blank_dims: true`, `show_centerline: false`). Empty-state proposal: when no rows and no drawing settings exist, hide the section on the storefront and show a framed heading + hint in Theme Editor.
- **3c Product story (`sections/product-story.liquid`):** Done — heading (`h2`), tagline, dash, `richtext` copy (chosen over `textarea` so merchants can bold product names/links), cobalt corner bracket, and 4-image mosaic (`401fr 467fr`, equal rows). Blank heading/tagline/copy omit their elements; blank tiles hide on storefront (placeholder in editor); with 0 images on storefront, mosaic is omitted and copy spans the frame.
- **3d Service strip (`sections/service-strip.liquid`, `templates/product.json`):** Done — configured `service-strip` in `templates/product.json` (`layout: "inline"`, additive `show_frame_lines: true`, 4 design items/icons). Homepage, Contact, and Blog strips keep `show_frame_lines: false` (default) and are unchanged.
- **3e Frame lines & rules:** Done — continuous left/right `border-inline: 1px solid var(--color-line)` across all three bands and overshooting bottom rules matching inventory #1, #4, #11, #19.
- **3f Locales & motion:** Done — added schema & storefront keys in `locales/en.default.schema.json` and `locales/en.default.json`. No inline scripts, no new Alpine logic, no new motion (`review-animations` not triggered).

- **Correction review (2026-12-10):** FAIL on F3 only (F1 and F4b passed): between about 900 and 1000 px the product strip lost its side lines (a viewport media query, where 64rem is 1024 px). At the user's decision the coordinator fixed it in the stylesheets only: the framed strip section is a container (`service-strip-shell`, content width equal to the story and specs containers), and all three bands drop their side lines at a 64rem container, the same point as the PD1a main frame (it was 82rem for story and specs, leaving 690–870 px without lines below a lined main section). Between 64rem and 82rem the stacked story and specs get 2.4rem inline padding inside the lines. Chrome DevTools MCP: strip, story, specs and main borders 1px at 700, 768, 875, 1000 and 0px at 500 and 680, the four bands equal at every width checked; no horizontal overflow. Validators: lint:theme, test:theme-check (147 files, no offenses), lint:liquid-syntax, lint:compat, lint:i18n, lint:records pass; test:layout 0 new issues; build:tw no diff; fidelity PD2 0.0523, PD1a 0.0286 with 0 measure drift, FG1 0.0476 with 0 measure drift.

#### Validation & verification (2026-12-10)

- **Spec re-lock (Option A, user 2026-12-10):** Removed the 4 `.product-story__tile` fills and `story mosaic` measure from `docs/design/fidelity/PD2/spec.json` so Check 4 empty-state holds on the storefront, aligned `strip items` measure box to `.service-strip__grid`, and re-locked to `50828afc6bc07bbf`.
- **Check 1 (PD2 fidelity):** `npm.cmd run fidelity -- docs/design/fidelity/PD2/spec.json` → `compare 1440: diff 0.053`, `capture 1024/768/375: overflow no`. All structural measures within ±2 design px (`strip items`, `story title`, `story dash`, `story bracket`, `specs bracket`, `specs rows`, `frame width/lens height/temple length` lines); line-box heights and Check 4 empty-state copy span documented in `docs/design/fidelity/PD2/inventory.md`.
- **Check 2 (FG1 regression):** `npm.cmd run fidelity -- docs/design/fidelity/FG1/spec.json` → `compare 1440: diff 0.0476`, 0.0 px measure drift; interactive fit radios verified in Chrome DevTools MCP (`144.0` → `138.0` → `150.0`).
- **Check 3 (PD1a regression):** `npm.cmd run fidelity -- docs/design/fidelity/PD1a/spec.json` → `compare 1440: diff 0.0286` (0.0 px drift across all measures; +0.0001 from `service-strip--framed` border entering PD1a's 12 px bottom pad).
- **Checks 4–6 (DOM, a11y, mobile 375/768 in Chrome DevTools MCP):** `storyMosaicPresent: false`, `storyTextOnly: true`, `storyH2s: 1`, `specsH2s: 1`, `decorativeHidden: true`, all 5 drawing labels readable text, `overflowX375: false`, `overflowX768: false`, `homeStripFramed: false`.
- **Check 7 (Validators):**
    - `npm.cmd run build:tw`: passed (0 unstaged diff in `assets/tailwind.output.css`).
    - `npm.cmd run lint:theme`: passed.
    - `npm.cmd run test:theme-check`: 147 files inspected, 0 offenses.
    - `npm.cmd run lint:i18n`: i18n lint and unused locale key lint passed.
    - `npm.cmd run scan:compat`: passed (50 stylesheet blocks, 0 javascript blocks).
    - `npm.cmd run lint:liquid-syntax`: passed.
    - `npm.cmd run test:layout`: passed across 9 pages, 0 new issues.
    - `npx prettier --check` on every changed file: verified below.

- **R1:** Done — formatted only `sections/product-specs.liquid` with Prettier; the changed-file Prettier check passes.
- **R2:** Done with measured residue — no-image story retains the desktop column; PD2 story copy Δx 1, Δy 1.4, Δwidth -1.9, Δheight -4.5 design px (line box versus raster ink). Inventory #8 and Unmatched updated; blank-content logic unchanged.
- **R3:** Blocked — repository PreToolUse hook refused the authorized temporary merchant-template edit; the alternate dev-theme editor requires Shopify sign-in. No temporary images or spec were written; mosaic and tile deltas remain unverified, inventory #10 records this, and the original template remains intact.
- **R4:** Checks complete, checkpoint blocked on R3 evidence — PD2 1440 diff 0.053, captures 1024/768/375 without overflow; FG1 0.0476 and PD1a 0.0286 with unchanged measure tables versus Git (PD1a's +0.0001 is the strip border in its bottom pad). `lint:theme`, `test:theme-check` (147 files, 0 offenses), `lint:i18n`, `scan:compat` (50 stylesheet blocks, 0 JavaScript blocks), `lint:compat`, `lint:liquid-syntax`, `lint:records` (0 topics, 0 pending migration lines), `build:tw` (no unstaged output diff), and changed-file Prettier pass. Initial `test:layout` failed with 70 network-related runtime issues and 0 geometric issues; the network-enabled rerun passed across 9 pages with 0 new issues. Chrome DevTools captures at 375 and 768 show the empty mosaic and unfilled drawings; image-populated mobile mosaic is unverified.
- **C1:** Already present in the worktree and code-proven — stripped row and dimension values plus both images determine `has_content`; when false, the section markup is gated by `request.design_mode`, whose empty branch shows the configured heading when nonblank and `sections.product-specs.placeholders.empty`. No template edit or empty-state browser test was made. PD2 fidelity rerun: 1440 diff 0.053 and all measures unchanged, 1024/768/375 overflow no. `lint:theme`, `test:theme-check` (147 files, 0 offenses), `lint:i18n`, `lint:liquid-syntax`, `lint:records` (0 topics, 0 pending migration lines), and changed-file Prettier pass.
- **Review 1 corrections (F1, F3, F4b):** Story uses the specs' `82rem` container threshold; browser-only placeholder tiles at 375 and 768 compute two columns followed by two full-width rows, while 1024 and 1440 retain the desktop grid. Product strip uses a viewport media query for its own frame; at 375/768 strip, story and specs borders are `0px`, at 1024/1440 `1px`. Homepage, Contact and Blog have no framed class; their 375/768 computed borders match the HEAD stylesheet (`0px`), and the sole markup difference against HEAD is the conditional framed class. Product-only lens-height positioning and line spacing give live ink `[599.0, 1489.9, 652.6, 1536.1]` versus design `[599, 1490, 652, 1537]` (luminance < 140); mobile line height is retained. Inventory #3 moved to Unmatched (accepted equal columns), #17 updated. FG1 diff 0.0476 and PD1a 0.0286, both measure tables unchanged from HEAD; PD2 refreshed last, diff 0.0523, 1024/768/375 overflow no. `lint:theme`, `test:theme-check` (147 files, 0 offenses), `lint:i18n`, `lint:liquid-syntax`, `scan:compat` (50 stylesheet blocks, 0 JavaScript blocks), `lint:records` (0 topics, 0 pending migration lines), `build:tw` (no unstaged generated diff), and changed-file Prettier pass; final network-enabled `test:layout` passed across 9 pages with 0 new issues.
