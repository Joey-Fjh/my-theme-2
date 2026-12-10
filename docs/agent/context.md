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
