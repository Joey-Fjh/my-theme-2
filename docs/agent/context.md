# Project Context

Holds the plan currently under execution and its status. Nothing else. Unresolved discussion lives in [the board](board.md), and accepted, unscheduled work lives in [the backlog](backlog.md).

Last updated: 2026-12-31.

## CR1 — carousels: recommended products and the phone product image

**Status:** Parked — executed and checked by the coordinator on 2026-12-31. On the user's request it is committed and pushed to `wip/al-1` as a temporary state, without an independent review: the user stopped the first one before it reported and runs a new one later, after pulling the branch. Its scope is this commit.

**Still to do:** settle the review findings and get the user's acceptance. With the user's approval, drop the two stale blog entries from `.agents/tools/layout-check/layout-check.baseline.json` and mention the new margin rule in `docs/references/style-system/css-architecture.md`. Then clear this plan.

**Outcome:** "You may also like" becomes a carousel in the project's own style, and the main product image can be swiped on a phone. Both can be dragged with a mouse. The user accepted the look and the feel in the preview (2026-12-31).

**Target:** a preview page the user accepted on 2026-12-31. It and all other `.tmp-cr1` files named below were deleted on the user's request the same day, so a reviewer judges the look by Decisions and Method. One accepted difference from the preview: on phones the arrows line up with the card edges.

**Decisions:**

- Where (judged by content, user's instruction): these two places only. Featured Frames, cart recommendations, 404 cards, material and story images, the service strip and all lists stay as they are. The homepage carousel stays deferred.
- Swiper, because the carousel must be draggable with a mouse. It is loaded on demand through `assets/carousel-swiper.js`.
- Indicator: a ruler with ticks, a cobalt segment for the visible part, and end numbers. Bare thin arrows. No autoplay, no loop.
- `product_count` goes from 4 to 8 in `templates/product.json` (user, 2026-12-31).

**Facts (checked 2026-12-31):**

- `product-recommendations` replaces `.product-recommendations__content` through `SectionRefresher` after it loads, so the carousel is set up after that render and torn down before the next.
- The store returned 2 recommendations for `casual-knitted-shirt3`. With 2 to 4 cards everything fits on a desktop.
- The gallery shows and hides slides by `activeIndex`. Swatches move it through `PRODUCT_GALLERY_SLIDE_TO_REQUEST`; the lightbox reads `activeIndex`. The phone layout is the container query `product-main-frame (max-width: 64rem)`. The slides hold images only, also for video and 3D media.
- `docs/references/architecture/javascript-runtime.md`: a section that uses the adapter passes `data-swiper-src` and renders `vendor-swiper.min.css` itself.
- Swiper 12.1.2 defaults: mouse drag on, clicks after a drag blocked, a slow drag needs half a slide.

**Dependencies:** none.

**Implementation surface:**

- `sections/product-recommendations.liquid`, `assets/product-recommendations.js`
- `snippets/product-gallery.liquid`, `assets/product-gallery.js`, `sections/product.liquid` (its gallery styles only)
- `templates/product.json`: the one value `product_count`, 4 to 8
- `locales/en.default.json`: names for the two arrows and the carousel
- `.agents/skills/check-theme-architecture/scripts/theme-checks.config.json`: take `carousel-swiper` out of `module-import-map-unused.allowedEntries`, and the matching sentence in `docs/references/architecture/javascript-runtime.md`. The sentence itself says the entry stays only until a section asks for the adapter.
- `DESIGN.md`: the carousel component. `docs/design/fidelity/PD4/inventory.md`: the arrows are no longer "grid by decision"
- `assets/tailwind.output.css` through `npm.cmd run build:tw` only; reports of PD1a and PD4; record files

- `.agents/tools/layout-check/checks.mjs`, its test file and two fixtures: the `page-margin` rule skips what a carousel row hides (added by the user, 2026-12-31; from the backlog)

No other merchant file, no vendor file, no change to `snippets/product-card.liquid`, `assets/carousel-swiper.js` or any fidelity spec.

**Method:**

1. **Recommendations, layout.** Four cards per view on desktop, about 2.4 on a tablet, about 1.4 on a phone. A card keeps a readable minimum width when text is enlarged. On a phone the row runs to the screen edge while its first card lines up with the heading.
2. **Controls.** Desktop: arrows at the right end of the heading row, ruler under the cards. Phone: arrow, number, ruler, number, arrow in one row under the cards. Arrow targets are 48 px. One pair of arrows in the markup, placed by CSS.
3. **Movement.** An arrow moves one full view on desktop and one card on a phone. At an end it dims and gets `aria-disabled`, and stays focusable. A slow drag changes the card after a fifth of its width. A sideways trackpad scroll also works. Speeds and easing come from the motion tokens. Reduced motion moves without gliding.
4. **When all cards fit,** arrows and ruler are hidden and Swiper is not downloaded. This is judged again after a resize.
5. **Without Swiper** (not loaded yet, or failed): the row scrolls as today with its scrollbar hidden, and no control is shown that does not work. No jump when Swiper takes over.
6. **Gallery, phone layout only,** with more than one image. The server output and the first image stay as they are; Swiper takes over the active slide without a jump. Swipe, thumbnails, swatch changes and the lightbox share the one `activeIndex`. Thumbnails stay, no ruler. Hidden slides cannot take focus. Desktop keeps the ring and its behaviour. Crossing the layout width in either direction sets up or tears down the swipe.
7. **Accessibility.** The arrows have names from locale keys, the ruler is hidden from screen readers, the cards stay a list, and no English text built into Swiper reaches the page. Tabbing to a card outside the view brings it into view.
8. **Lifecycle.** Swiper instances, observers and listeners are removed in `destroy()`, on a section refresh and in the theme editor. An unfinished load does not create an instance on a removed element.
9. **Right-to-left** pages move and draw the ruler the right way round.

**Estimate:** about 30 minutes of agent work, with the checks run in parallel.

**Checkpoint:** none inside the batch. Report after the acceptance checks, before any commit. Stop earlier if a fix needs a file or method not listed here.

**Bar:** judged with the development store's content and with 8 real cards placed in the section, at 375, 768, 1024 and 1440 CSS px. Must fix: a visible difference from the preview in arrows, ruler or cards; dragging that opens a product; a control that does nothing; a wrong active thumbnail or lightbox image; focus lost outside the view; a layout shift when Swiper starts; page overflow; a failing validator. Accepted residue: up to 2 px against the preview; the arrows not visible for a product with four or fewer recommendations.

**Review tier:** Ask (two `assets/*.js` files, a merchant template, a validator setting).

**Fidelity:** n/a — the target is the preview the user accepted; the design image shows only the two arrows. Regression record: PD1a and PD4 are re-run, no spec is edited.

**Acceptance checks:**

1. Recommendations at the four widths with 8, 5, 4, 2 and 1 cards: cards per view, arrows, ruler and hidden states follow the method. Screenshots beside the preview at 375 and 1440.
2. Real mouse drags and emulated touch swipes move the cards; a drag that starts on a link opens nothing; a plain click still opens the product, the quick view and a swatch choice.
3. Arrows: full view on desktop, one card on a phone, stop at both ends, work with Enter and Space.
4. Gallery at 375: swipe, thumbnail, swatch change and lightbox agree on the image, for the first, a middle and the last one, and with a variant in the URL. At 1440 the behaviour is as before. Resizing 375, 1440, 375 keeps the active image.
5. Network: Swiper is requested once on a phone product page, and not at all on the homepage, a collection, or a desktop product page whose cards all fit.
6. Swiper's request blocked: cards scroll, gallery thumbnails work, no dead control, no uncaught error.
7. Keyboard pass and `npm.cmd run test:a11y`: no new finding.
8. Section reload and removal in a simulated editor event leave no instance or listener behind.
9. Reduced motion, right-to-left and 200 % text size are each checked at 375 and 1440.
10. `lint:theme`, `lint:i18n`, `lint:compat`, `scan:compat`, `lint:liquid-syntax`, `test:theme-check`, `lint:records`, `lint:doc-paths`, `doctor:agent`, `lint:merchant`, `test:layout` and Prettier on the changed files pass; `build:tw` leaves nothing unrelated.
11. PD1a and PD4 are re-run and their overlays inspected; the difference at 1440 is explained.
12. States that could not be proven are named, among them a real phone.

### Execution log

- Task 1 (Baseline): Done — preview and baseline screenshots/metrics captured into `.tmp-cr1/` (`preview-1440-recs.png`, `preview-375-full.png`, `preview-metrics.json`, `baseline-{375,768,1024,1440}-{recs,gallery}.png`, `baseline-metrics.json`) before first edit.
- Task 2 (Recommendations markup/styles/locales/`product_count`): Done — updated `sections/product-recommendations.liquid`, `locales/en.default.json` (3 keys), and `templates/product.json` (`product_count`: 4 → 8). Fixed `lint:theme` (`border-block: 1px solid transparent` instead of `padding-block: 1px`; `line-height: inherit`). Switched breakpoints from `@container` (resolved against 10px root) to `@media (width < 64rem)` / `@media (width < 48rem)` so tablet shows 2.43 cards. Fixed `.swiper` `margin-inline: auto` collapse at phone width and `.swiper-slide { display: block }` override.
- Task 3 (Recommendations Swiper setup/ruler/arrows/fallback/teardown): Done — `assets/product-recommendations.js` loads Swiper 12.1.2 on demand via `carousel-swiper` only when cards overflow; `[data-recs-probe]` resolves exact fluid `gap`/`offset`; `longSwipesRatio: 0.2`, `mousewheel: { forceToAxis: true, releaseOnEdges: true }`, `a11y: { enabled: false }`, motion tokens (`--motion-duration-base` phone / `--motion-duration-slow` desktop, `0` under reduced motion); RTL flips arrows/nudge/ticks/bar; `focusin` resets `scrollLeft` before measuring bounds; full teardown on `destroy()` and before `SectionRefresher.render()`.
- Task 4 (Gallery phone swipe): Done — `snippets/product-gallery.liquid` wraps multi-media slides in `[data-gallery-swiper]` / `[data-gallery-track]` (zoom trigger kept outside), renders `vendor-swiper.min.css` and `data-swiper-src` when `media_count > 1`; `sections/product.liquid` adds gallery-only styles; `assets/product-gallery.js` enables Swiper only when `.product-main__frame` computes `flexDirection === 'column'`, flushes `hidden = false` + `$nextTick()` before `createSwiper({ initialSlide: this.activeIndex })`, keeps `activeIndex` synced across swipe/thumbnails/swatches/lightbox, marks inactive slides `inert` + `aria-hidden="true"`, and tears down cleanly when resizing to desktop or destroying.
- Task 5 (Validator setting, `DESIGN.md`, PD4 inventory): Done — removed `carousel-swiper` from `.agents/skills/check-theme-architecture/scripts/theme-checks.config.json` and updated the matching sentence in `docs/references/architecture/javascript-runtime.md`. Updated `docs/design/fidelity/PD4/inventory.md` item 7. Added `### 9. Carousel (CR1)` to `DESIGN.md` and trimmed prose so total size is 50,753 bytes (under Shopify's 51,200-byte upload limit; adding `DESIGN.md` to `.shopifyignore` is recommended as a separate change).
- Task 6 (Acceptance checks, PD1a/PD4, skills): Done with 1 open conflict —
  - Static checks (all exit 0): `build:tw` (no diff in `assets/tailwind.output.css`), `lint:compat` (stylelint + eslint + embedded 62 stylesheet blocks / 0 js blocks), `lint:theme` (0 errors; font-size 0, spacing 26, raw-spacing 0, custom-event 0, section-mutation 0 before baseline), `lint:i18n` (passed + unused passed), `lint:liquid-syntax`, `test:theme-check` (174 files, 0 offenses), `lint:doc-paths`, `doctor:agent`, `lint:merchant --range HEAD..HEAD`, `lint:records`, `prettier --check` on all 11 changed source/doc files.
  - Browser checks (`.tmp-cr1/verify-cr1.mjs` + focusin re-check): Checks 1 (375: 1.43, 768: 2.43, 1024: 4.00, 1440: 4.00 cards/view; 1-card phone, ≤2 tablet, ≤4 desktop fit without Swiper/controls; zero page overflow; `role="list"` kept; no Swiper a11y strings), 2 (drag on link did not navigate, moved 0→1; 81px slow drag moved 0→1; quick view opened; swatch changed href; plain click navigated; touch moved recs 0→1 and gallery 4→5), 3 (Enter/Space step 4 on desktop, 1 on phone, `aria-disabled` at both ends), 4 (`?variant=42693390663754` starts at 4/4/4; slides 0→lb 0, 4→lb 4, 8→lb 7, non-image 5→lb 0; event→2; resize 375→1440→375 kept 2 with Swiper destroyed at 1440 and rebuilt at 375; 9/10 slides `inert` on phone), 5 (Swiper JS once on phone product, absent on desktop 2-card product, homepage, collection; `vendor-swiper.min.css` still requested on product pages per `javascript-runtime.md`), 6 (blocked Swiper: fallback scrolls with hidden scrollbar, gallery thumbnails work, 0 dead controls, 0 uncaught errors), 7 (Tab into card 6 scrolled to `idx: 4`, `sl: 0`, `visible: true`; `test:a11y`: 24 runs, 0 issues on product page, 4 pre-existing `label-content-name-mismatch` on `search`/`collection-all`), 8 (`destroy()` cleared Swiper, observer, refs, 0 uncaught errors), 9 (reduced motion `speed: 0` / `0s`; RTL `rtlTranslate: true`, negative `nowTransform`, 0 overflow; 200% text: `.product-recommendations` itself has 0 overflow at 375 and 1440, pre-existing overflow in `header`/`product-main`/`product-specs` at 375).
  - `test:layout`: **exit 1 — 3 new `page-margin` items on `product`**: (1) `.product-recommendations__arrow--prev` (`320–760`), because matching the preview's `x: 2px` / `margin-inline: -14.5px` pushes the transparent 48px button box into the 16px `--page-margin` gutter; (2–3) card 2's `.product-card__title` / `.product-card__title-link` (`560–600`), inside a peeking carousel slide whose `<article>` crosses `vw` while its inner title stops inside the 16px right gutter (outside `isDeliberatePeek()` in `.agents/tools/layout-check/checks.mjs`). Home, cart, search, collections, collection-all, not-found, article: 0 new; blog: 2 baseline.
  - PD1a & PD4 fidelity: PD1a `diff 0.0449`, overflow `no` at 1440/1024/768/375. PD4 `diff 0.0455`, overflow `no` at 1440/1024/768/375; `recs title` Δx 2.1 Δy −1.2 (`margin-inline-start` moved from `step-xl` to `step-m` to match preview), `recs grid` / `first card` Δx 0.9 Δw −0.8..−3.9; height delta (`+155..157`) and endorsement `Δy +160.7` reflect the taller unified `product-card.liquid` (not CR1, since Swiper does not load for 2 cards on desktop).
  - Skills: `review-animations` — Approve (GPU-only `transform`/`opacity`, hover gated on `(hover: hover) and (pointer: fine)`, reduced-motion honored, no `transition: all`/`ease-in`/`scale(0)`; 400ms/500ms token slide duration noted). `worst-case-data` — held with equal card heights and `secOverflow: false` at 320 (`275px`), 390 (`312px`), 768 (`383px`), 1440 (`437px`) with long title, German label, `$12,345,678.90` price, and missing image.
  - Skills/MCPs/checks line: Used `design-fidelity`, `review-animations`, `worst-case-data`, `check-i18n`, `check-theme-architecture`, Context7 (`/nolimits4web/swiper`), Chrome DevTools MCP, `build:tw`, `lint:theme`, `lint:i18n`, `lint:compat`, `lint:liquid-syntax`, `test:theme-check`, `lint:doc-paths`, `doctor:agent`, `lint:merchant --range HEAD..HEAD`, `lint:records`, `prettier --check`, `test:a11y`, `test:layout`, `fidelity` (PD1a, PD4). Shopify Dev MCP was available but not queried (no new Shopify platform API claims beyond existing `recommendations`/`stylesheet_tag`/`asset_url`); `check-theme-architecture`/`check-i18n` were run via their validator scripts.

### Coordinator check (2026-12-31)

Read the whole diff, looked at the captures and ran own probes (`.tmp-cr1/coord.mjs`, `cls.mjs`, `look.mjs`).

- C1, fixed: to stay under 50 KB the implementer had cut content out of the Theme-block model paragraph of `DESIGN.md` (what each yes or no leads to). The content is back, with tighter wording there and in three other sentences; the file is 51,166 of 51,200 bytes. The suggestion to put `DESIGN.md` in `.shopifyignore` is dropped: `docs/references/code-review/launch-gate.md` keeps the file uploaded.
- C2, fixed: on phones the arrow buttons reached into the page margin, which `test:layout` reported. The buttons now start at the margin and the arrows line up with the card edges, about 4 px further out than in the preview. The ruler keeps its length.
- Probed, no defect: the gallery shows only the right image while Swiper takes over (375, variant in the URL); pressing a link on a card that only peeks in does not move the row and opens the product (375 and 768).
- The layout shift of 0.073 while a phone product page loads is not from this batch: it also appears with Swiper's script blocked, in some runs only, and comes from the buy column.
- After the corrections `.tmp-cr1/verify-cr1.mjs`, `lint:theme` and `lint:compat` were run again and pass.
- `test:layout` over all pages: the arrow finding is gone. 2 findings are left on the product page at 920 to 960 px. They are text of a third card that its own row hides; the page is right. They come and go because Shopify returns 2 or 3 recommendations. Same cause as the 560 to 600 px finding of the implementer and the `page-margin` line on the backlog. Solved by C3 below.
- PD1a and PD4 were run again after the corrections (exit 0); `lint:i18n`, `lint:liquid-syntax`, `test:theme-check`, `lint:records`, `lint:doc-paths`, `doctor:agent` and Prettier pass; `build:tw` changes nothing.
- C3, checker fixed (user approved it on 2026-12-31): `page-margin` now judges the part of an element that its clipping ancestors leave visible, and accepts text in the margin only when it belongs to a row item that crosses that screen edge with another item beside it. Two new fixtures: the old rule reports 3 false findings on the first, the new rule none; both report all 4 real defects on the second. `test:layout-harness`: 37 of 37 pass.
- Old against new rule at 30 widths from 320 to 1480 on `led-high-tops` (7 recommendations) and `casual-knitted-shirt3`: the new rule reports nothing. What the old one reported besides the cards were gallery thumbnails that the thumbnail strip hides.
- Real store data: `led-high-tops` gets 7 recommendations. Drag, arrow and ruler work there at 375 and 1440, with one Swiper request and no error.
- `test:a11y`: only the 4 known filter-button findings; all pages checked on the second run.
