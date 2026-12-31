---
version: alpha
name: AXIS / LAYR
description: Provisional v0 Shopify design language for AXIS / LAYR sculptural acetate eyewear, derived from the desktop homepage image.
omitted:
    - section: rounded
      reason: Rectangular controls and panels are square. The circular Hero crop, circular swatches, and softly rounded Endorsement panel are component shapes.
    - section: components
      reason: Component anatomy, theme-block composition, and default states are documented in prose under Components until Shopify mapping is approved.
colors:
    scheme-1-background: '#FCFCFC'
    scheme-1-text: '#111214'
    scheme-1-border: '#111214'
    scheme-1-accent-background: '#2320ED'
    scheme-1-accent-foreground: '#FCFCFC'
    scheme-1-success-background: '#ECFDF5'
    scheme-1-success-foreground: '#065F46'
    scheme-1-error-background: '#FEF2F2'
    scheme-1-error-foreground: '#991B1B'
typography:
    heading-font:
        fontFamily: Inter
    heading-weight:
        fontWeight: 700
    heading-line-height:
        lineHeight: 1.1
    heading-letter-spacing:
        letterSpacing: -0.05em
    body-font:
        fontFamily: Arial
    body-size-mobile:
        fontSize: 14px
    body-size-desktop:
        fontSize: 16px
    body-line-height:
        lineHeight: 1.4
    body-letter-spacing:
        letterSpacing: 0em
spacing:
    page-width: 1400px
    page-margin: 16px
    section-padding-top: 32px
    section-padding-bottom: 32px
    spacing-base-narrow: 6px
    spacing-base-wide: 10px
---

# AXIS / LAYR

## Overview

AXIS / LAYR is an eyewear storefront for sculptural acetate frames, optical precision, and tailored fit. The homepage reads as an architectural specification sheet paired with editorial studio photography: fine structural hairlines, corner crosshairs, and a left millimeter ruler frame the page; oversized slanted display type anchors the Hero; small monospaced notes label models, dimensions, and materials; electric cobalt marks selected states, links, dimension callouts, and two arcs around the Hero portrait.

**DESIGN.md v0 (provisional)** for merchant-storefront delivery (Theme Store submission out of scope). Single visual source: desktop homepage image (`docs/design/inputs/home-desktop.png`, `1642px × 3832px`; provenance in `docs/design/inputs/README.md`); measurements from it are `approx.`. Narrow, tablet, and desktop-compact rules (`375px`, `768px`, `1024px`) and non-homepage guidance are `provisional, browser-judged` per the 2026-11-29 provisional design input decision. Unseen brand values are logged as explicit gaps, never invented.

## Colors

Page canvas inherits `scheme-1`. A second brand palette and dark/gradient scheme are deferred.

| Draft tokens | Settings and role | Application |
| --- | --- | --- |
| `scheme-1-background`, `scheme-1-text` | `background_color` (`#FCFCFC`), `text_color` (`#111214`). Paper/ink from image. | Paper on page/section surfaces; ink for primary text, outlines, icons. |
| `scheme-1-border` | `border_color` (`#111214`). Full-strength ink for primary CTA outlines and functional edges. | Reserve full-strength ink for primary boundaries (Hero CTA). Quiet rules, card outlines, and dividers derive via `--color-line` and `--color-line-strong`. |
| `scheme-1-accent-background`, `scheme-1-accent-foreground` | `accent_background_color` (`#2320ED`), `accent_foreground_color` (`#FCFCFC`). Cobalt/paper on filled accent states. | Selected fit fill, newsletter submit, cart badge, dimension callouts, section `/` slash, `VIEW DETAILS →` and `VIRTUAL TRY-ON` accents, active swatch ring, Hero arcs. |
| `scheme-1-success-background`, `scheme-1-success-foreground` | `success_background_color` (`#ECFDF5`), `success_foreground_color` (`#065F46`). Inherited pair. | Transactional/form success (e.g. newsletter confirmation). |
| `scheme-1-error-background`, `scheme-1-error-foreground` | `error_background_color` (`#FEF2F2`), `error_foreground_color` (`#991B1B`). Inherited pair. | Transactional/form error messages. |
| `page-canvas-scheme` | First scheme in `color_schemes` (`scheme-1`). | Canvas behind sections and overscroll. |

### Color gaps

- **Endorsement wash & frosted surface:** Pale frosted panel with soft bottom-right blue-violet wash and 4 metallic corner pins. No dedicated token; derive as section-scoped editorial treatment from `--color-surface-muted` and low-alpha `--color-accent-background`, or decide at mapping whether to simplify to flat hairlines.
- **Hero ring tint:** Circular hairline has pale blue-grey tint near the photo. Map to `--color-line` or low-alpha `--color-accent-background`; no raw hex literals in section CSS.
- **Muted grey rules:** Structural hairlines appear as light neutral grey (approx. 15–25% ink opacity on `#FCFCFC`); map to `--color-line` / `--color-line-strong`.

## Line system

**Hard rule: structural lines belong to section frames, never content blocks.** Content blocks (`heading`, `text`, `button`, private blocks) have no outer borders/frame rules; the enclosing section owns frame lines, grid tracks, crosshairs, and end markers so reordering cannot fracture the grid. Image-measured weights and spans on the `1642px` canvas are `approx.`; `page-width: 1400px` is exact.

| Line kind | Weight | Color role | Anchor | Ownership |
| --- | --- | --- | --- | --- |
| **Page frame** | `1px` | `--color-line` (from `scheme-1-border`) | Left (`x ≈ 135px`) & right (`x ≈ 1617px`) vertical rails framing `1482px` band (mapped to `page-width: 1400px`). | Shared homepage convention; each section renders outer vertical rails to align continuously. |
| **Left ruler** | `1px` spine/ticks | `--color-line` spine/ticks; `--color-subtle` labels | Outer left gutter (`x ≈ 14px` spine, `6–14px` ticks, labels `0 mm`, `10`, `20`… stacked along the vertical axis). | Shared decorative chrome (`aria-hidden="true"`); shown only when gutter allows, hidden narrow. |
| **Section rules** | `1px` | `--color-line` | Full-width horizontal rules between Header, Hero, 02 diagram, 02 fit bar, 03, 04, Service strip, 05, Footer main, Footer legal; internal dividers (Hero vertical split `x ≈ 656px`, 02 fit-bar vertical divider, Service strip vertical dividers, 04 card outlines). | Section-owned top/bottom and internal grid rules. |
| **Crosshairs (`+`)** | `1px`, `12–16px` span (Hero: whole even-pixel spans, `40px` at 1440) | `--color-line` / `--color-line-strong`; along a rule the arm reads darker than the rule (Hero: strong, small optical centre on `--color-line`) | Frame/rule intersections, Hero split, 02 top/bottom midpoints; Hero: vertical ticks through the rules at the circle top/bottom, horizontal marks on the ring left/right edges (+ small optical centre). | Section-owned on section/media frame, never inside text blocks. |
| **End markers** | `1px`, `6–10px` overhangs; `24–32px` dashes | `--color-line` overhangs; `scheme-1-text` (`rgb(var(--color-foreground))`) dashes | Overhangs past intersections (Header/Hero, 02 diagram, 04 cards, Service strip). Short dashes sit between kicker and display heading (Hero), below intro copy (03), below model specs (Hero), and below footer tagline. | Overhangs section-owned; dashes are section-frame/dedicated dividers, not text margins. |
| **Cobalt dimension lines** | `1.5–2px` + `8–12px` perpendicular end caps; `1px` dashed vertical centerline | `scheme-1-accent-background` (`#2320ED`) | Section 02 front/side eyewear stage (Frame Width, Lens Height, Lens Width, Bridge Width, Temple Length, bridge centerline). | Section-owned by Frame Geometry & Fit (`02 /`). |
| **Hero arcs** | `5–6px` 2 cobalt arcs; `1px` ring with perimeter ticks/dashes | `scheme-1-accent-background` (`#2320ED`) arcs (upper-left, lower-right); `--color-line` (or low-alpha accent tint, gap) ring | Photo circle = Hero height; outer ring `≈890px`, centred at `≈66%` of the frame, overshoots both rules by `≈15px` (visible through the transparent header and above the next section); dotted arcs upper-right and lower-left; tick ladder lower-right. | Section-owned by Hero. |

## Typography

| Draft tokens | Settings and visual role | Application |
| --- | --- | --- |
| `heading-font`, `heading-weight`, `heading-line-height`, `heading-letter-spacing` | `type_header_font` (`Inter`), `heading_weight` (`700`), `heading_line_height` (`1.1`), `heading_letter_spacing` (`-0.05em`). | Shared heading stack (`heading-base`) and fluid `title-*` tiers. |
| `heading-text-transform` | `heading_text_transform` (`none`). | Author wordmark and uppercase English display headings in intended case so localized copy wraps and keeps language-appropriate casing. |
| `body-font`, `body-line-height`, `body-letter-spacing`, `body-text-transform` | `type_body_font` (`Arial`), `body_line_height` (`1.4`), `body_letter_spacing` (`0em`), `body_text_transform` (`none`). | Default body, nav, and control stacks (`body-base`, `copy-*`). |
| `body-size-mobile`, `body-size-desktop`, `heading-scale` | `body_font_size_mobile` (`14px` at `375px`), `body_font_size` (`16px` at `1280px`), `heading_scale` (`100%`). | Shared fluid type-step endpoints. |
| `type-ratio-narrow`, `type-ratio-wide` | Code-owned `1.2` (`375px`) and `1.25` (`1280px`). | Computed `--type-step--2` through `--type-step-8`; container-capped display tiers (`cqi` with `rem` floor). |

### Typography roles

**Role variants (D1).** The role sets size, family and letter-spacing. Where the design's weight or case differs from the role, the section stylesheet sets only `font-weight` from the font setting variables (`var(--font-*-weight*)`) and `text-transform` on that element; core weight and case utilities are not used.

**Wordmark tracking.** Header and footer: `--font-wordmark-letter-spacing`; narrow widths and the gift card: `--font-wordmark-letter-spacing-narrow`.

**Display paragraph.** `copy-display` uses step 5 for a listing hero line at title size, such as the search results subtitle.
**Display type above the step scale.** Use `display-m` for a hero subtitle line and `display-l` for an error numeral. Both scale with the container width between a floor and a cap, and set their own tight line-height as a factor of the heading line-height.

Shopify font-library availability (and real italic/light/monospace faces via `font_modify`) is **deferred to mapping**. Observed treatments below are `approx.` on the `1642px` canvas.

| Role | Where seen | Observed treatment | Tier mapping | Block/style gap |
| --- | --- | --- | --- | --- |
| **Wordmark** | Header, Hero primary, Footer (`AXIS / LAYR`) | Hero: bold italic sans, tight tracking (`76–84px`). Header/Footer: regular/medium upright sans, open tracking (`20–24px`). | Hero uses `title-4xl title-wordmark`. Header and footer use `title-s` or the logo primitive. | `heading` locks to `title-m` (no `tier` or italic/wordmark selector). |
| **Descriptor** | Hero secondary (`ARCHITECTURAL / EYEWEAR`), Endorsement quote (`“A RARE BALANCE OF FORM, FIT, AND OPTICAL PRECISION.”`) | Light italic uppercase sans, tight tracking (`34–40px` Endorsement; Hero `≈74px` at 1440 with near-normal tracking, crosses the divider). | Use `title-descriptor` with `title-3xl` for Hero and `title-l` for Endorsement. | Needs light (`300`) italic face and heading `tier`/`style` extension; `snippets/css-variables.liquid` and `lint:theme` (`unloaded-font-weight`) allow only `400` and `700`. |
| **Lede** | Hero sub-statement (`SCULPTURAL FRAMES FOR A HIGHER OPTICAL PERSPECTIVE.`), Material & Detail intro (`A CLOSER LOOK AT...`) | Uppercase mono/technical sans, moderate tracking (`15–16px`, line-height `1.4`; Hero lede bold, `16px` at 1440). | `note-l` (step 0). | `text` locks to `copy-m` rich text (no `style` for uppercase technical lede). |
| **Body** | Hero/Endorsement body, card subtitle, Service descriptions, Footer nav & newsletter copy | Upright sans, normal weight (`14–16px` body; `12–14px` subtitles/service). | `copy-m` (step 0) for body and `copy-s` (step −1) for secondary text. | `text` needs a `style` selector if authors choose between `copy-m` and `copy-s`. |
| **Mono technical note** | Hero kicker (`EXPERIMENTAL EYEWEAR / ARCHITECTURAL ACETATE`), `[ FOCUS ]`, `MODEL AL-03`, `Ø 142.0 mm`, 02 right note/labels/`FRAME SIZE (mm)`, 03 `01`–`04` list & captions, 04 `TRY ON VIRTUALLY` note, `05 / OPTICIAN ENDORSEMENT` & attribution, Footer tagline & legal | Monospace uppercase, crisp tracking (`11–13px`, bold labels/values, regular captions; Hero kicker `15px` and specs `14px` at 1440, bold). | `note-s` (−2), `note-m` (−1) or `note-l` (0) for technical copy. | No `--font-mono-family` setting or `text` `mono` style yet; `--type-step--2` lacks a `copy-*` utility. |
| **Section number (`02 /`)** | `02 / FRAME GEOMETRY & FIT`, `03 / MATERIAL & DETAIL`, `04 / VIRTUAL TRY-ON READY`, `05 / OPTICIAN ENDORSEMENT` | Two-digit numeral + cobalt `/` + uppercase heading (`24–28px` 02–04; `12–13px` mono 05). | The number and slash inherit the heading tier (`title-m` for 02–04). Use `note-m` for the 05 kicker. | Paired numeral + cobalt slash + heading needs `tier`/`style` extension or section-frame header snippet. |
| **Control label** | Header nav (`SHOP`, `COLLECTIONS`…), Hero CTA (`SHOP THE COLLECTION →`), 02 fit pills (`NARROW 48-20-140`, `STANDARD 51-21-145`, `WIDE 54-22-150`), 04 `VIRTUAL TRY-ON` & `VIEW DETAILS →`, Footer email/submit | Uppercase sans/mono, bold (`12–14px`; Hero CTA `16px` at 1440). | `label-s` (−1) or `label-m` (0), with `label-mono` for mono controls. | `button` needs `style` extension (square ink outline CTA, solid cobalt accent, bare cobalt link with arrow). |

## Layout

| Draft tokens | Settings / code input | Application |
| --- | --- | --- |
| `page-width`, `page-margin` | `page_width` (`1400px`), `page_margin` (`16px`). | Shared page frame (`--page-grid-columns`, `--page-inset`). On `1642px` image: `1482px` band, `135px` left ruler gutter, `25px` right margin (`approx.`); `1400px` keeps the framed look with symmetric gutters (ruler in left gutter when width allows). |
| `section-padding-top`, `section-padding-bottom` | Section-owned `padding_top`, `padding_bottom` (`32px` default). | Vertical rhythm stays on section settings, not `--spacing-section`. Hero and Service strip tune padding at mapping. |
| `spacing-base-narrow`, `spacing-base-wide` | Code-owned `6px` (`375px`), `10px` (`1280px`). | Drives `--spacing-step-*` and aliases (`tight`, `related`, `group`, `section`). |

### Page structure

Eight-part vertical sequence inside one architectural frame: **Header → Hero → 02 / Frame Geometry & Fit → 03 / Material & Detail → 04 / Virtual Try-On Ready (Featured Frames) → Service Strip → 05 / Optician Endorsement → Footer**. Numbered headers (`02 /`–`05 /`) and horizontal hairlines pace scroll. All sections are content-driven (no forced `100svh` lock).

## Elevation & Depth

Flat design language: hierarchy comes from `1px` hairlines, whitespace, type scale, and studio photography, not drop shadows (the optional `shadow-sm`, `shadow-md`, and `shadow-lg` inputs are omitted from front matter).

**Single editorial exception:** Section 05 Optician Endorsement uses subtle frosted-glass elevation, soft shadow, and bottom-right blue-violet ambient light; does not propagate to cards, buttons, or dialogs.

## Shapes

Controls, inputs, cards, and technical panels are **square (`0px` radius)**. Circles (`9999px`) are strictly for the Hero portrait crop/ring, color swatches, Header cart badge, and Section 02 info icon. The softly rounded Endorsement panel (`16–20px` `approx.`) is an isolated editorial exception.

## Components

Homepage sections follow the 2026-11-29 **Theme-block model**: each section owns color scheme, vertical padding, width mode, line system (rules, crosshairs, end markers, dimension lines, Hero arcs), and defining grid. Slots accept `@theme` blocks (free content) or static/private `_` blocks (fixed structure), nesting at most section → slot or `group` → content block. Shared defaults: dimensions measured on the `1642px` canvas are `approx.`; images use `snippets/image.liquid`, icons `snippets/icons.liquid`; unconfigured sections show neutral example content, on the storefront as in the editor (user, 2026-12-27, after `my-theme-1`), unless a component defines its own fallback below, and never merchant setup copy. Five questions: **Q1 (Dynamic)** add, remove, reorder, or repeat? Yes: dynamic block; no: section setting or static block. **Q2 (Reuse)** same meaning in 2+ sections? Yes: public `@theme` block; no: private `_block`. **Q3 (Granularity)** always a fixed group? Yes: one block with settings. **Q4 (Behavior/Data)** interactive behavior or structured domain data? Yes: section-owned or dedicated block. **Q5 (Layout safety)** arbitrary insertion breaks layout? Yes: restrict the block types the section/slot accepts.

### 1. Header

- **Anatomy & grid:** `91px`-tall 3-zone bar (`auto | 1fr (centered nav) | auto`) inside page frame (`x ≈ 135px`–`x ≈ 1617px`), `1px` bottom rule with frame intersections. Left: `AXIS / LAYR`. Center: 5 single-line uppercase links (`SHOP`, `COLLECTIONS`, `TECHNOLOGY`, `FIT & RX`, `ABOUT`). Right: search, account, bag with cobalt circular count badge (`0`).
- **Media:** Optional logo `mode: 'natural'`, `aspect_ratio: 'adapt'`, `fit: 'contain'`.
- **States:** Nav links: ink default, cobalt/underline hover, focus ring, active/current indicator. Utilities: 48×48 CSS px targets, hover color shift, focus ring. Mobile menu drawer/disclosure: Alpine open/closed.
- **Blocks (Q1–Q5 → Result):** Q1 Shopify `link_list` + fixed utilities; Q2 header-unique; Q3 wordmark/menu/utilities are fixed groups; Q4 menu, search, account (`shop.customer_accounts_enabled`, unverified in this session without Shopify Dev MCP), live cart count → section-owned; Q5 no arbitrary `@theme` blocks. **Result:** Section settings (`logo`, `menu`, `color_scheme`), header/icon snippets, section-owned bottom rule/intersections.
- **No-data:** No logo → `shop.name` text wordmark; no menu → omit center nav; accounts disabled → hide account icon; cart badge shows `0` or hides when empty (commerce decision).

### 2. Hero

- **Anatomy & grid:** `862px`-tall split (`37%` copy / `63%` media) inside frame and top/bottom rules, separated by the section-owned vertical divider at `x ≈ 684px` with `+` crosshairs. Left slot (vertical stack, `related`/`group` gaps): mono kicker (`EXPERIMENTAL EYEWEAR / ARCHITECTURAL ACETATE`), short ink dash, bold italic wordmark (`AXIS / LAYR`), light italic descriptor (`ARCHITECTURAL / EYEWEAR`), uppercase lede (`SCULPTURAL FRAMES FOR A HIGHER OPTICAL PERSPECTIVE.`), body, square ink-outlined CTA (`SHOP THE COLLECTION →`). Right stage: circular portrait (`860px` photo in `890px` ring centred at `x ≈ 1116px`), 2 thick cobalt arcs (upper-left, lower-right), ring ticks and marks (see Line system), 3 mono callouts (`MODEL AL-03 / FRAME CLEAR / LENS GREY` + dash top-right; `[ FOCUS ] / f 50.0 mm / A f/2.8 / ISO 100` lower-left; `Ø 142.0 mm` lower-right).
- **Media:** Portrait `mode: 'frame'`, `aspect_ratio: 'square'` (`1:1`), `fit: 'cover'`, circular clip; eager LCP (`loading: 'eager'`, `fetchpriority: 'high'`).
- **States:** CTA: `1px` ink outline default, solid ink/paper hover (`can-hover`), focus (`>= 3:1`), pressed active without shift, disabled/unconfigured omitted. Ring, arcs, crosshairs, and technical notes are static and non-interactive.
- **Blocks (Q1–Q5 → Result):** Q1 copy stack items (kicker, wordmark/descriptor, lede, body, CTA) may be edited, hidden, or reordered inside the left slot → left copy slot accepts dynamic blocks; right media stage + specs are static or section-owned; Q2 copy uses `@theme` (`heading`, `text`, `button` with style/tier extensions for wordmark, descriptor, lede, mono kicker, outline CTA) in `group`/left slot, stage Hero-specific; Q3 portrait + ring + 3 specs = one unit; Q4 no complex JS, native `<a>` CTA; Q5 restrict stage, keep `@theme` blocks in left slot (`max_blocks`/slot bounds). **Result:** Section frame owns grid, rules, crosshairs, ring, cobalt arcs; left slot hosts `@theme` blocks; right stage is section settings or one static private `_hero-stage`.
- **No-data:** No portrait → neutral framed circular/square placeholder (`snippets/image.liquid` placeholder surface) in Editor; storefront shows neutral architectural ring without merchant text or collapses cleanly to a balanced text-led Hero layout. Omit blank specs; omit CTA if `label` or `link` is blank.

### 3. Frame Geometry & Fit (`02 /`)

- **Anatomy & grid:** `673px`-tall 3-row module. Row 1 (`1fr | auto`): `02 / FRAME GEOMETRY & FIT` left, `PRECISION MEASUREMENTS FOR A TAILORED FIT.` mono note right. Row 2 (`390px` tall, `52%` front / `48%` side, horizontal rules + corner/midpoint crosshairs): front orthographic view with cobalt callouts (`FRAME WIDTH 144.0 mm`, `LENS HEIGHT 36.0 mm`, `LENS WIDTH 51.0 mm`, `BRIDGE WIDTH 21.0 mm`, dashed vertical bridge centerline) and side profile (`TEMPLE LENGTH 145.0 mm`). Row 3 (`159px` tall, `1fr` controls | `auto` vertical rule + `FRAME SIZE` readout): `SELECT FIT` + 3 toggles (`NARROW 48-20-140`, `STANDARD 51-21-145` selected cobalt/paper, `WIDE 54-22-150`), `FRAME SIZE (mm)` 4-col readout (`F 144.0`, `L 51.0`, `B 21.0`, `T 145.0`), cobalt circular `(i)` icon.
- **Media:** Front/side views `mode: 'natural'` (or `mode: 'frame'`, `aspect_ratio: 'adapt'`, `fit: 'contain'`) so frame/temples stay uncropped and aligned.
- **States:** Single-select fit toggles (`aria-pressed` or `role="radiogroup"` / `aria-checked`): `--color-line` default, `--color-line-strong` hover, `#2320ED`/`#FCFCFC` selected, focus ring; Alpine updates measurements (and optional media). `(i)` toggles a simple accessible explanation popover/disclosure if configured (optional scope).
- **Blocks (Q1–Q5 → Result):** Q1 merchants add, remove, or reorder fit presets (Narrow, Standard, Wide, or custom fits) → dynamic blocks; Q2 section-specific views + F/L/B/T/H mm; Q3 label, code, 5 measurements, optional views = one block with settings per fit; Q4 section-owned Alpine component reads block data; Q5 `_fit-option` only. **Result:** Section settings own the section number/heading/right note, color scheme, padding, frame rules, crosshairs, and cobalt dimension-line overlay; dynamic private `_fit-option` blocks supply each fit's data.
- **No-data:** Zero fit blocks → hide section live. Missing front/side image → omit image slot while keeping `FRAME SIZE (mm)` and switcher functional.

### 4. Material & Detail (`03 /`)

- **Anatomy & grid:** `716px`-tall 2-col showcase (`minmax(0, 1fr) minmax(0, 2.8fr)`, `26%` / `74%`), top/bottom rules, corner crosshairs. Left: stacked `03 / MATERIAL & DETAIL`, lede (`A CLOSER LOOK AT THE LAYERS, MATERIALS, AND PRECISION THAT DEFINE AXIS / LAYR.`), short ink dash, 4-row index (`01 ACETATE LAYERING`, `02 PRECISION HINGE`, `03 SCULPTURAL PROFILE`, `04 OPTICAL CLARITY`) with tiny numeral underlines. Right: 2×2 photo mosaic, paper gutters, asymmetric rows (`58% / 42%` top, `55% / 45%` bottom), 2-line mono corner captions (`01 / LAYERED ACETATE (CRYSTAL CLEAR)` top-left, `02 / PRECISION HINGE (TITANIUM CORE)` top-left, `03 / SCULPTURAL PROFILE (AL-03)` bottom-left, `04 / MATERIAL DEPTH (COBALT TRANSLUCENT)` bottom-right).
- **Media:** Tiles `mode: 'frame'`, `fit: 'cover'`: `wide` (`16:9`) wider tiles, `landscape` (`4:3`) narrower tiles (or all `landscape` on narrow/tablet for legibility).
- **States:** Static default. Optional enhancement (deferred unless scoped): clicking/focusing an index row (`01`–`04`) highlights its tile with a cobalt outline without hiding others; no hover-only info.
- **Blocks (Q1–Q5 → Result):** Q1 dynamic items (typically 4); Q2 section-specific tile + index + caption; Q3 number, label, photo, caption title/subtitle/corner = one block; Q4 paired data rendered to index + mosaic; Q5 `_material-item` only (max 4, or clean 2-col continuation). **Result:** Section owns header, lede, scheme, padding, rules, crosshairs; dynamic private `_material-item` blocks supply paired items.
- **No-data:** No items → four tiles with this design's captions. Missing image → neutral placeholder art, caption intact.

### 5. Featured / Virtual Try-On Ready (`04 /`)

- **Anatomy & grid:** Header (`130px` tall, `1fr | auto`: `04 / VIRTUAL TRY-ON READY` left; cobalt face-scan bracket icon + `TRY ON VIRTUALLY / SEE THE FIT IN REAL TIME.` right) above 3-col grid (`repeat(3, minmax(0, 1fr))`, `469px` tall, `group`/`related` gap). Square cards with `1px` `--color-line` borders and corner overhangs: top = cobalt `VIRTUAL TRY-ON` cube/label left, heart right; middle = centered front packshot on paper; lower = bold uppercase title (`AL-01 VECTOR`), italic/regular finish subtitle (`Crystal Clear`), 5-star rating + count left, bold price (`$420`) right; bottom = 4 circular swatches (cobalt/ink active ring) left, `VIEW DETAILS →` cobalt link right.
- **Media:** Product cards look the same on every page; where a page's design image draws them differently, the shared card wins (user, 2026-12-30). Packshots `mode: 'frame'`, global `product_card_image_ratio` = `landscape` (4:3) by default, `fit: 'contain'` on the plain paper surface, no grey ground, so full frame silhouettes never clip. Nothing covers the image. The line above it, as in the collection and homepage designs, holds the Sale, Sold out or Virtual Try-On badge, or `01 / FRAME` when there is none, at the start, and the quick view icon at the end, where the design draws the heart.
- **States:** Card links (`VIEW DETAILS →`, title/image): cobalt default, underline/shift hover (`can-hover`), focus outline. Under `can-hover`, hovering a full product card fades in its second product image by opacity (`--motion-duration-fast`, `--motion-ease-enter`; no transition under reduced motion; only once the image has loaded, so it needs JavaScript; suppressed after a swatch choice). Colour swatches link to their variant URL (or another product when `product_url` differs), switch image/colour/price/links on click without reloading (up to four swatches plus a `+N` product link), mark sold-out dots with a diagonal contrast line plus text in the accessible name, and expose at least a 24 × 24 CSS px target. Heart and Virtual Try-On badge are **flagged commerce capabilities** (see Commerce capabilities); omit when unbuilt/unscoped rather than rendering dead buttons.
- **Blocks (Q1–Q5 → Result):** Q1 `product_list` / `collection` setting, or dynamic blocks if hand-curated with per-card overrides; Q2 reused across Featured/Collection/Search → shared `snippets/product-card.liquid` (or private `_featured-product` delegating to it); Q3 fixed product group (image, title, subtitle, price, link); Q4 backed by Shopify `product` objects, pricing, URLs, and future variant/swatch behavior → section + product-card snippet; Q5 product items only. **Result:** Section owns header, optional right note, `product_list` / `collection` (or `_featured-product` blocks), rules, crosshairs; cards render via `snippets/product-card.liquid`.
- **No-data:** Empty selection → three example cards (`Example product 1`, finish, placeholder art, price, swatches, details label), not clickable, without rating or try-on badge. One or two products → only those.

### 6. Service strip

- **Anatomy & grid:** `120px`-tall 4-col bar (`repeat(4, minmax(0, 1fr))`) between Featured and Endorsement, `1px` bottom rule with end crosshairs, short vertical `1px` dividers: (1) eyewear icon + `VIRTUAL TRY-ON` / `Preview the fit on your face.`, (2) `Rx` + `PRESCRIPTION READY` / `Rx lenses available.`, (3) cube + `GLOBAL SHIPPING` / `Fast, secure, and tracked.`, (4) circular arrow + `EASY RETURNS` / `30-day returns, no hassle.`.
- **Media:** Monochrome outline icons (`24–28px`, no raster ratios).
- **States:** Static default; if an item is given an optional link in a future batch, it uses native link hover/focus states with a 48×48 CSS px touch target.
- **Blocks (Q1–Q5 → Result):** Q1 dynamic promises (3–4); Q2 strip-specific (unless PDP-reused later); Q3 icon + title + subtitle = one block (`icon`, `title`, `description`); Q4 presentational copy/icon; Q5 `_service-item` only (recommended max 4). **Result:** Section owns grid, vertical dividers between items, bottom rule, end crosshairs; dynamic private `_service-item` blocks supply items.
- **No-data:** No filled item → `Fit`, `Lenses`, `Shipping`, `Returns`; omit blank descriptions. Omit `VIRTUAL TRY-ON` in default preset unless try-on is live (see Commerce capabilities).

### 7. Optician Endorsement (`05 /`)

- **Anatomy & grid:** `485px`-tall rounded (`16–20px`) frosted white panel inset in frame: `1px` border, soft elevation, 4 decorative metallic corner pins, bottom-right blue-violet wash; 2-col split (`minmax(22rem, 32%) minmax(0, 1fr)`, `32%` / `68%`) with generous text padding. Left: B&W optician portrait in clear frames, crown meeting/overflowing top edge. Right: `05 / OPTICIAN ENDORSEMENT` mono kicker, italic uppercase pull quote (`“A RARE BALANCE OF / FORM, FIT, AND OPTICAL PRECISION.”`), body, mono attribution (`— DR. ELEANOR PARK, O.D.` / `OPTOMETRIST & EYEWEAR SPECIALIST`).
- **Media:** Portrait `mode: 'frame'`, `aspect_ratio: 'portrait'` (`4:5`), `fit: 'cover'` (or bottom-anchored `contain` for top-breaking cut-out).
- **States:** Static editorial quote; no interactive controls.
- **Blocks (Q1–Q5 → Result):** Q1 single curated quote, body, attribution, and portrait → Section settings (or fixed static blocks); Q2 unique frosted card → no `@theme` blocks; Q3 fixed unit; Q4 `<figure>`, `<blockquote>`, `<figcaption>` → section-owned; Q5 no `@theme` blocks. **Result:** Section settings own all fields (`section_number`, `kicker`, `quote`, `body`, `author_name`, `author_role`, `portrait`, `panel_height`, `color_scheme`, `padding_top`, `padding_bottom`) plus the frosted panel frame and editorial wash.
- **No-data:** Blank `quote` → obvious placeholder text (`Endorsement quote text.`, `Author name`), never a realistic name or title. Blank `portrait` with valid quote/author → text-only collapse (`--text-only`).

### 8. Footer

- **Anatomy & grid:** Two-band footer below `1px` rule (`y ≈ 3546px`). Upper (`minmax(0, 1.1fr) repeat(3, minmax(0, 0.85fr)) minmax(0, 1.5fr)`): (1) Brand (`AXIS / LAYR`, `ARCHITECTURAL EYEWEAR FOR A MODERN WORLD.`, short ink dash); (2–4) 3 link columns (`SHOP`, `ABOUT`, `SUPPORT`, each with bold uppercase heading + stacked links, collapsing to an independent accordion below the mobile threshold); (5) `STAY IN FOCUS` newsletter (heading, 2-line copy, square outlined email input + square solid cobalt submit with white `→`). Lower utility bar below `1px` rule (`y ≈ 3760px`, space-between `auto | auto`): copyright (`© 2025 AXIS / LAYR. ALL RIGHTS RESERVED.`) + optional country/language selectors left; legal links (`TERMS`, `PRIVACY`, `COOKIES`, `ACCESSIBILITY`) + short vertical hairline + social icons (Instagram and YouTube from theme settings; LinkedIn is not built) right.
- **Media:** Optional logo `mode: 'natural'`, `aspect_ratio: 'adapt'`, `fit: 'contain'`.
- **States:** Links: ink default, cobalt/underline hover, focus ring. Email: `1px` `--color-line` border on paper, cobalt/ink focus outline, `scheme-1-error-*` / `scheme-1-success-*` feedback. Submit: `#2320ED` with `#FCFCFC` arrow, darkened/ink hover (`can-hover`), focus outline, disabled/submitting state.
- **Blocks (Q1–Q5 → Result):** Q1 dynamic columns; Q2 footer-specific `_footer-brand`, `_footer-menu`, `_footer-newsletter` (or retained section blocks until migration); Q3 one block per column group (heading + `link_list`, or heading + description + customer form); Q4 `{% form 'customer' %}` (unverified in this session without Shopify Dev MCP) and `link_list`; Q5 footer column blocks only. **Result:** Section owns top/lower rules, 5-col grid, copyright, legal/policy links, social icons; dynamic private blocks supply brand, menus, newsletter.
- **No-data:** Column without a menu → this design's link names as plain text. Omit unassigned social links; newsletter renders only when enabled and scoped.

### 9. Carousel

Recommendations and the phone product image (user, 2026-12-31). Bare thin arrows (`48px` targets) beside the heading, on phones around the ruler. Tick ruler, cobalt segment = visible part, end numbers; the product image keeps thumbnails instead. No autoplay or loop; no controls when all cards fit.

## Responsive behavior

All width rules (`375px`, `768px`, `1024px`, `1440px` refinements) are **provisional, browser-judged** per the 2026-11-29 decision (only the `1642px` desktop image exists). Image-measured dimensions and split ratios below are `approx.`; settings values (the `16px` page margin/inset and `1400px` cap) are exact. `375px` is its own single-column technical sheet, not a scaled desktop.

| Section | `375px` | `768px` | `1024px` | `1440px` |
| --- | --- | --- | --- | --- |
| **Page frame & left ruler** | Hide ruler (`16px` margin); keep horizontal rules & subtle corner crosshairs. | Hide ruler; vertical rails at `16px` inset + horizontal rules. | Vertical rails; show ruler only if outer gutter exceeds `approx. 64px`. | `1400px` frame; ruler when gutter allows; aligned rails. |
| **Header** | 1-row: menu + wordmark left, search + bag/badge right; nav in accessible drawer/disclosure; 48×48 CSS px targets. | 1-row: condensed nav or drawer toggle if 5 links overflow; utilities right. | Full 3-zone: wordmark, 5 centered links, search/account/bag. | 3-zone aligned to `1400px` frame (`80–91px` tall). |
| **Hero** | Stacked: kicker → wordmark → descriptor → lede → body → full-width CTA above centered circular portrait (`approx. 88%` content width) with simplified ring/arcs; specs in 2-col strip below. | 2-col (`45% / 55%`) if text wraps cleanly without clipping, else stack; keep `[ FOCUS ]`/`MODEL` clear of face. | Split (`38% / 62%`), vertical hairline, ring, cobalt arcs, positioned specs. | Reference (`37% / 63%`), divider, frame/divider/ring crosshairs, 2 cobalt arcs, 3 specs. |
| **02 / Frame Geometry & Fit** | Stacked header (`02 /` above note); front/side views stack vertically with legible cobalt dimension callouts; fit buttons stack or form a 3-row full-width radio stack (min 48px height); `FRAME SIZE (mm)` 4-col below. | 2-col/wrapped header; tighter 2-col views; fit buttons in 1 row above `FRAME SIZE (mm)`. | 2-col diagram; fit buttons + `FRAME SIZE (mm)` in 1 bar with vertical divider. | Reference (`52% / 48%` diagram, 1-row fit bar + `F/L/B/T` + `(i)`). |
| **03 / Material & Detail** | Heading, intro, 2×2 or stacked `01`–`04` index above 1-col stack of 4 `landscape` (`4:3`) tiles; captions in bar or contrast-safe corner. | Full-width heading/intro above equal 2×2 `landscape` mosaic; `01`–`04` horizontal or 2×2 legend above. | Left intro/index (`28%`) beside 2×2 mosaic (`72%`). | Reference (`26% / 74%`), asymmetric 2×2 (`58/42` top, `55/45` bottom). |
| **04 / Featured Frames** | Stacked header (`04 /` above note); 1-col cards (`1fr`), 48px targets on actions/swatches. | 2-col header; 2-col grid (`repeat(2, 1fr)`), 3rd card on row 2. | 3-col grid (`repeat(3, 1fr)`), `1px` outlines, crosshairs. | 3-col aligned to `1400px` frame, balanced packshot padding, overhangs. |
| **Service strip** | 2×2 grid (or 1-col for long copy) with row dividers; no squeezed labels. | 2×2 grid with vertical/horizontal hairlines. | 4-col strip with 3 vertical hairlines. | 4-col aligned to frame with end crosshairs. |
| **05 / Optician Endorsement** | Stacked card: portrait (`portrait` `4:5`/upper-body) on top inside rounded panel, then kicker, scaled italic quote, body, attribution; ambient wash stays subtle behind text (`>= 4.5:1`). | Stacked or 2-col (`35% / 65%`) by `@container` threshold `approx. 50rem`. | 2-col frosted panel (`32% / 68%`), portrait left, quote right. | Reference frosted panel, top-meeting portrait, 4 pins, violet wash. |
| **Footer** | Brand left beside 3-row accordion (`SHOP`, `ABOUT`, `SUPPORT`; `48px` rows, chevron right, hairlines) → full-width `STAY IN FOCUS` → rule → centred copyright and selectors → legal links → socials (visual order follows DOM order). | 2-col upper (Brand + Newsletter paired; 3 open link cols in 3-col row) above wrapped utility bar. | 5-col upper above 1-row utility bar (selectors after copyright). | 5-col upper (`Brand | SHOP | ABOUT | SUPPORT | STAY IN FOCUS`) above 1-row utility bar (selectors after copyright; LinkedIn not built). |

## Imagery

The design language depends on disciplined studio art direction; generic lifestyle stock photography breaks the technical-sheet aesthetic.

### Required treatments

1. **Hero portrait (`1:1` `square`, `cover`):** High-key pale studio portrait (`#F2F4F8`–`#FCFCFC` ground) wearing clear/sculptural acetate frames. Center eyes, bridge, and frame inside the circular crop while hair/collar meets the ring cleanly. Keep ring, cobalt arcs, crosshairs, and notes as HTML/CSS layers, never baked in.
2. **Orthographic eyewear cut-outs (Section 02 — `adapt`, `contain`):** Matched **front** and **side profile** packshots on `#FCFCFC`/transparent ground, straight-on with zero perspective distortion so cobalt callouts align to frame width, lens height, lens width, bridge width, and temple length.
3. **Product card packshots (4:3, `contain`):** Straight-on front cut-outs on paper/white ground with consistent soft contact reflection underneath, sharing identical horizontal scale and vertical baseline across adjacent cards.
4. **Material macro close-ups (Section 03 — `wide` / `landscape`, `cover`):** Four high-res detail photos (crystal acetate layering, titanium core hinge, sculptural front profile, cobalt translucent depth), each with a quiet low-detail corner matching its caption position (`top-start`, `bottom-start`, `bottom-end`) for `>= 4.5:1` contrast without heavy dark scrims.
5. **Optician portrait (Section 05 — `portrait` `4:5`, `cover`/`contain`):** High-contrast B&W studio portrait in clear frames on light/transparent ground so it blends into the frosted panel and can softly touch/break the top edge.

### Demo asset requirements

Before visual sign-off of rebuilt sections, demo assets must supply:

- 1 high-key Hero portrait (`>= 1600×1600px`), eyewear centered for circular crop.
- >= 1 matched front + side orthographic pair (ideally 3 if Narrow/Standard/Wide differ) on `#FCFCFC` or transparent PNG.
- 4 material macro close-ups (`>= 1200px` wide) with clean caption corners.
- >= 3 front eyewear packshots on `#FCFCFC`/transparent ground for Section 04 (matching real Shopify demo products).
- 1 monochrome optician cut-out or pale-ground portrait (`>= 900px` wide).
- Meaningful English `alt` text on informative images; decorative marks use `alt=""` or `aria-hidden="true"`.

## Commerce capabilities

The homepage image depicts interactive e-commerce features, none approved by the image alone; the user decided their direction on 2026-11-29. Each one is built in the batch that owns its component, and the user judges it in the browser there.

| Capability | Where | Decision (2026-11-29) |
| --- | --- | --- |
| **Product ratings & review counts** (`★★★★★ 4.8 (126)`) | Section 04 cards | **Build display.** Read standard metafields `product.metafields.reviews.rating` (`.value.rating`, `.value.scale_max`) and `reviews.rating_count` (Shopify standard definitions, checked via Shopify Dev MCP 2026-11-29). Only setting: section-level show-rating checkbox (no numeric rating setting; ratings are per-product). Render only when checkbox is on and rating exists; else render nothing in storefront and editor. Never hardcode sample ratings. Demo store populates metafields via Admin API (e.g. `metafieldsSet`, not admin-editable, as my-theme-1 does) or a review app. Stars never carry meaning alone: expose value/count as text and accessible label. |
| **Color swatches** (4 circular swatches + active ring) | Section 04 cards | **Built (clickable).** Up to four swatch links from the colour option (with a `+N` link to the product when more exist); clicking switches image, subtitle, price, and link `variant` parameters without JS formatting. Sold-out colours show a diagonal contrast line and accessible label. External `product_url` values link straight to that product. |
| **Favorites / wishlist** (heart icon, top-right) | Section 04 cards | **Omitted for now.** No native Shopify storefront wishlist (needs app or browser-local theme store). Revisit after rebuilt cards are seen. |
| **Virtual Try-On badge** (per-card cube icon + label) | Section 04 cards | **Data-driven badge.** Show only when product meets a data condition (e.g. 3D model media or merchant marker, chosen/verified in product-card batch), with the image's icon/styling. Never a dead trigger. |
| **Virtual Try-On copy** (`04 / VIRTUAL TRY-ON READY`, face-scan note, Service strip item) | Section 04 header, Service strip | Merchant-editable copy. Defaults/presets use neutral wording; image wording available to merchants offering try-on. |
| **Newsletter signup** (`STAY IN FOCUS` input + cobalt submit) | Footer | Recommended; built in Footer batch using native `{% form 'customer' %}` (Shopify performance guidance, checked 2026-11-29) with error/success feedback. |
| **Cart count badge** (cobalt circle on bag) | Header | Recommended; live count from existing cart state, hidden at zero. Decided in Header batch. |
| **Section 02 `(i)` info** | Frame Geometry & Fit | **Build** as keyboard/touch-operable accessible disclosure explaining F / L / B / T. |

Note: the **Header account icon** depends on Shopify customer accounts being enabled on the store.

## Fidelity

Design fidelity is the first visual goal: below launch constraints (stability, accessibility, SEO, maintainability, configurability, mobile reliability), above visual novelty.

- **Side-by-side acceptance:** Each rebuild batch compares a 1440 CSS px capture against the same region of the design image (structure, proportions, lines, type, spacing, media); differences are fixed or logged with reason (unapproved capability, missing data, platform limit, accessibility).
- **Design system, not pixels:** Rebuild intent, not AI-generated artifacts (e.g. irregular ruler numbers).
- **Scale:** Image pixels (`1642px` width) represent ~1440 CSS px; map by ratio (~0.88) onto tokens, never raw pixels.
- **Yielding:** Fidelity yields only to launch constraints, recorded in the batch log.

## Distinctiveness

### Identity-carrying systems

1. **Left millimeter ruler:** Optical-engineering blueprint edge on wide screens.
2. **Architectural hairline grid & crosshairs:** `1px` rails, section rules, and `+` marks frame the page as a drafting sheet.
3. **Monospaced technical notes & optical specs:** Concise uppercase metadata (`MODEL AL-03`, `[ FOCUS ]`, `Ø 142.0 mm`, `02 /`–`05 /`) grounds editorial photos in optical craft.
4. **Cobalt dimension callouts & Hero arcs:** `#2320ED` strictly for precision instrumentation (measurements, arcs, active selection, links), not broad decorative fills.
5. **Flat paper-and-ink discipline:** Square controls, `#FCFCFC` paper, `#111214` ink, crisp cut-outs, contrasted once by the frosted Endorsement panel.

### Carrying identity to Product, Collection, and Cart pages

No design images exist yet; these await their own design batches. When scoped, carry identity by principle without prescribing layouts:

- **Shared frame:** Inherit `scheme-1`, `1400px` frame, `1px` hairlines, square controls, fluid type/spacing scales.
- **Conversion clarity:** Mono notes for optical specs (frame dimensions, lens/bridge/temple, SKU/variant codes); cobalt strictly for selected states and primary links, keeping conversion controls uncluttered.
- **Restraint:** Omit left ruler or Hero-style arcs if they compete with filters, galleries, or cart density; hairlines, square geometry, and type carry the brand.

## States

| State | Design intent |
| --- | --- |
| **Default** | Square controls on `#FCFCFC`. Hero CTA: `1px` `#111214` outline; secondary/fit: `--color-line`; inline links (`VIEW DETAILS →`): `#2320ED`. |
| **Hover** | Under `can-hover` (`(hover: hover) and (pointer: fine)`) only. Hero CTA inverts to ink fill/paper text; outlined controls strengthen to `--color-line-strong`; cobalt links underline or shift without changing layout width. |
| **Focus** | Global `:focus-visible` outline (`>= 3:1` against paper/cobalt) with clear offset; never suppressed on mouse/keyboard transitions. |
| **Active** | Brief pressed feedback (surface/contrast shift) without moving text, borders, or layout. |
| **Selected** | Active fit: `#2320ED` fill + `#FCFCFC` text; active swatch: cobalt/ink outer ring; always backed by semantic state (`aria-pressed` / `aria-checked` / `aria-current`). |
| **Disabled** | Reduced visual contrast within readable bounds (never indistinguishable from default on interactive controls), `disabled` attribute or `aria-disabled="true"`, and non-interactive cursor. |
| **Unavailable** | Explicit copy (sold-out/unavailable), never color alone; unavailable swatches/fits clearly labeled. |
| **Loading** | Reserve image box via `aspect-ratio` (no CLS). Native links (Hero CTA, `VIEW DETAILS →`) have no interim spinner; async actions (newsletter, cart, future filters) use `.spinner` from `tailwind/tailwind.animates.css`. |
| **Error** | `scheme-1-error-background` (`#FEF2F2`) + `scheme-1-error-foreground` (`#991B1B`) with actionable copy adjacent to field/control. |
| **Success** | `scheme-1-success-background` (`#ECFDF5`) + `scheme-1-success-foreground` (`#065F46`) with concise confirmation adjacent to form/control. |
| **Empty** | Sections without content show example content; product-data sections hide when a real product has none. Never show merchant setup copy live. Omit blank optional fields with no gap. |

## Motion

Follows `docs/references/architecture/motion-architecture.md`:

- **First-viewport visibility:** Hero title, descriptor, body, CTA, and portrait render fully visible on initial HTML/CSS paint without waiting for JavaScript or animation completion.
- **Static chrome:** Left ruler, frame rails, section rules, crosshairs, Hero ring, cobalt arcs, dimension lines stay static.
- **Transitions:** Use CSS tokens (`--motion-duration-fast`, `--motion-duration-base`, `--motion-ease-enter`, `--motion-ease-exit`) in `tailwind/tailwind.animates.css` or scoped CSS for hover, focus, active, fit-switch, drawer open/close. Prefer `opacity`/`transform`; never animate layout properties.
- **GSAP boundary:** None specified in v0; scroll-driven/narrative motion requires explicit classification and approval.
- **Reduced motion:** Under `prefers-reduced-motion: reduce`, replace transitions with immediate changes while preserving interactive visibility and `x-show` states.

## Accessibility

- **Keyboard & reading order:** DOM matches visual order (`Header` → `Hero` copy before portrait → `02` → `03` → `04` → `Service strip` → `05` → `Footer`). Skip link precedes Header.
- **Touch targets:** `48×48` CSS px on primary controls (Header utilities, Hero CTA, fit toggles, card actions, newsletter submit), exceeding WCAG 2.2 SC 2.5.8 `24×24` CSS px floor (from `docs/references/style-system/design-to-delivery.md`, verified 2026-11-04).
- **Contrast:** Ordinary text (`< 24px` regular / `< 18.5px` bold) `>= 4.5:1`; large text (`>= 24px` regular / `>= 18.5px` bold), essential icons, control borders `>= 3:1` against actual surface (including Section 03 captions over macro photos and Section 05 text over wash).
- **Decorative isolation:** Left ruler, hairline grids, crosshairs, Hero arcs, dashes, Endorsement pins carry `aria-hidden="true"`, out of accessible names and tab order.
- **Non-hover & no-JS resilience:** No hover-only content/actions (`can-hover` visual enhancement only). Nav, Hero CTA, product links, and core content remain usable with JavaScript disabled, at `200%` text zoom, and with `prefers-reduced-motion: reduce`.

## Do's and Don'ts

- **Do** keep all structural lines (frame, rules, crosshairs, overhangs, dimension lines, Hero arcs) on enclosing section frames, never content blocks.
- **Do** keep `#2320ED` sparse and purposeful (selected states, dimension callouts, Hero arcs, section slashes, actionable links).
- **Do** keep copy, labels, and schema strings in locale keys, and live text live (never bake headings/specs/CTAs into images).
- **Do** show unconfigured sections with this design's layout and copy as example content, not clickable, without ratings, real names or service promises.
- **Don't** render merchant setup copy (`"OPTICIAN ENDORSEMENT PENDING."`, `"Add a verified ... in Theme Editor."`) on the public storefront.
- **Don't** invent brand hex values, font files, or commerce features beyond the decisions in Commerce capabilities, and never render sample ratings, realistic sample products, or try-on claims without real data.
- **Don't** round standard buttons, inputs, or product cards; keep square geometry outside circular Hero/swatch/badge shapes and the isolated Endorsement panel.
- **Don't** bypass the settings-to-token chain with raw hex values or literal type sizes in section CSS.

## Gaps and open decisions

Intentionally open for user decision and mapping:

1. **Typography / Shopify font library (mapping):** Confirm whether Shopify supplies `Inter` (including `300` light italic for Hero descriptor/Endorsement quote), bold italic wordmark, and clean monospace (`--font-mono-family`), and whether to extend `unloaded-font-weight` for light italic.
2. **Generic block style extensions (mapping / block batch):** Theme-local extensions on `blocks/heading.liquid` (`tier` / italic / numbered-header), `blocks/text.liquid` (`style`: `body`, `lede`, `mono`, `small`), `blocks/button.liquid` (`style`: `outline`, `accent`, `link-arrow`).
3. **Decided 2026-11-29 — Endorsement panel:** Keep frosted surface, soft blue-violet corner wash, 4 corner pins as the single soft editorial contrast; all CSS decoration (`aria-hidden`), never baked into image; text over wash `>= 4.5:1`.
4. **Decided 2026-11-29 — Numbering & capitals:** Keep `02 /`–`05 /` as section settings that hide when cleared (Hero has no `01 /`). Author copy in sentence case; CSS `text-transform` uppercase on short label roles only (kicker, mono notes, control labels, section titles, lede), never body paragraphs.
5. **Commerce capabilities:** Directions decided 2026-11-29 (see Commerce capabilities); swatches, newsletter, cart badge confirmed in their component batches after browser result.
6. **Non-homepage designs:** Product, Collection, Cart, Search, editorial layouts await design input.
7. **Live storefront baseline:** Each rebuild batch captures its section at 375, 768, 1024, 1440 before first edit as baseline.
