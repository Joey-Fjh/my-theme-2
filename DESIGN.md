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

AXIS / LAYR is an eyewear storefront focused on sculptural acetate frames, optical precision, and tailored fit. The homepage reads like an architectural specification sheet paired with editorial studio photography. Fine structural hairlines, corner crosshairs, and a left millimeter ruler frame the page; oversized slanted display typography anchors the Hero; small monospaced technical notes label models, dimensions, and materials; and electric cobalt marks selected states, actionable links, dimension callouts, and two arcs around the Hero portrait.

This document is **DESIGN.md v0 (provisional)** for merchant-storefront delivery. Theme Store submission is outside the current scope. Its single visual source is the desktop homepage image (`docs/design/axis-layr-homepage-design.jpg`, `1642px × 3832px`). Values measured from that image are marked `approx.`. Narrow, tablet, and desktop-compact rules (`375px`, `768px`, `1024px`) and non-homepage guidance are written as provisional text rules (`provisional, browser-judged`) under the 2026-11-29 provisional design input decision. Brand values not present in the image or existing draft are recorded as explicit gaps rather than invented.

## Colors

The page canvas inherits the first configured scheme (`scheme-1`). A second brand palette and a dedicated dark or gradient scheme are deferred.

| Draft tokens | Settings and visual role | Application |
| --- | --- | --- |
| `scheme-1-background`, `scheme-1-text` | `background_color` (`#FCFCFC`), `text_color` (`#111214`). Paper and ink from the image. | Paper on the page and section surfaces. Ink for primary text, outlines, and matching icons. |
| `scheme-1-border` | `border_color` (`#111214`). Full-strength ink for primary CTA outlines and functional control edges. | Reserve full-strength ink for primary action boundaries (such as the Hero CTA). Quiet structural rules, card outlines, and dividers derive from the scheme via `--color-line` and `--color-line-strong`. |
| `scheme-1-accent-background`, `scheme-1-accent-foreground` | `accent_background_color` (`#2320ED`), `accent_foreground_color` (`#FCFCFC`). Cobalt with paper on filled accent states. | Selected fit option fill, newsletter submit fill, cart count badge fill, dimension callout lines, section-number `/` slash, `VIEW DETAILS →` and `VIRTUAL TRY-ON` accents, active swatch ring, and the two Hero arcs. |
| `scheme-1-success-background`, `scheme-1-success-foreground` | `success_background_color` (`#ECFDF5`), `success_foreground_color` (`#065F46`). Inherited feedback pair. | Transactional and form success messages (such as newsletter confirmation). |
| `scheme-1-error-background`, `scheme-1-error-foreground` | `error_background_color` (`#FEF2F2`), `error_foreground_color` (`#991B1B`). Inherited feedback pair. | Transactional and form error messages. |
| `page-canvas-scheme` | First configured scheme in `color_schemes` (`scheme-1`). | Page canvas behind sections and during overscroll. |

### Color gaps

- **Endorsement ambient wash and frosted glass surface:** The image shows a pale frosted panel with a soft blue-violet corner wash (bottom-right) and four metallic corner pins. No dedicated token exists; treat as a section-scoped editorial treatment derived from `--color-surface-muted` and `--color-accent-background` at low alpha, or decide during mapping whether to simplify to the flat hairline system.
- **Hero ring tint:** The full circular hairline around the Hero portrait carries a pale blue-grey tint adjacent to the photography. Map to `--color-line` or a low-alpha tint of `--color-accent-background` during mapping; do not introduce raw hex literals in section CSS.
- **Muted grey card/panel rules:** Structural hairlines in the image appear as light neutral grey (approx. 15–25% ink opacity on `#FCFCFC`). Map to existing `--color-line` / `--color-line-strong` roles.

## Line system

Structural lines are a first-class architectural system. **Hard rule: lines belong to section frames, never to content blocks.** Content blocks (`heading`, `text`, `button`, private content blocks) render without outer borders or frame rules; the enclosing section owns its frame lines, grid tracks, crosshairs, and end markers so arbitrary block reordering cannot fracture the grid.

| Line kind | Weight (approx.) | Color role | Anchor | Ownership |
| --- | --- | --- | --- | --- |
| **Page frame** | `1px` approx. | `--color-line` (derived from `scheme-1-border`) | Left vertical rule at `x ≈ 135px` and right vertical rule at `x ≈ 1617px` on the `1642px` canvas (framing the `1482px` approx. content band, mapped to `page-width: 1400px`). | Shared homepage frame convention; each homepage section renders its vertical frame rails on its outer section frame so sections align continuously. |
| **Left ruler** | `1px` approx. spine and ticks | `--color-line` for spine/ticks; `--color-subtle` for numeric labels | Outer left gutter (`x ≈ 14px` spine, ticks `approx. 6–14px` wide, labels `0 mm`, `10`, `20`… stacked along the vertical axis). | Shared homepage decorative chrome (rendered only when viewport gutter width supports it; hidden on narrow viewports). Purely decorative (`aria-hidden="true"`). |
| **Section rules** | `1px` approx. | `--color-line` | Full-content-width horizontal rules separating Header, Hero, 02 diagram, 02 fit bar, 03, 04, Service strip, 05, Footer main, and Footer legal bar; plus internal section grid dividers (Hero vertical split at `x ≈ 656px`, 02 fit-bar vertical divider, Service strip vertical dividers, 04 card outer outlines). | Section-owned. Each section draws its own top/bottom and internal grid rules on its section frame. |
| **Crosshairs (`+`)** | `1px` approx., `12–16px` approx. span | `--color-line` / `--color-line-strong` | Intersections of the page frame with section horizontal rules, the Hero vertical split, Section 02 top/bottom midpoints, and the four cardinal points of the Hero circular ring (plus a subtle optical crosshair on the portrait plane). | Section-owned. Positioned on the section frame or media-stage frame, never inside text blocks. |
| **End markers** | `1px` approx., `6–10px` approx. overhangs; `24–32px` approx. editorial dashes | `--color-line` for frame overhangs; `scheme-1-text` (`rgb(var(--color-foreground))`) for short horizontal editorial dashes | Overhangs extend slightly past rule intersections (Header/Hero, 02 diagram corners, 04 card corners, Service strip ends). Short horizontal dashes sit between kicker and display heading (Hero), below intro copy (03), below model specs (Hero), and below footer tagline. | Frame overhangs are section-owned. Editorial short dashes are section-frame or dedicated divider elements, not inline margins on text blocks. |
| **Cobalt dimension lines** | `1.5–2px` approx. with `8–12px` approx. perpendicular end caps; `1px` dashed vertical centerline | `scheme-1-accent-background` (`#2320ED`) | Anchored to the Section 02 front and side orthographic eyewear diagram stage (Frame Width, Lens Height, Lens Width, Bridge Width, Temple Length, and bridge centerline). | Section-owned by Frame Geometry & Fit (`02 /`). |
| **Hero arcs** | `4–5px` approx. for the two cobalt arcs; `1px` approx. for the full circular hairline ring with fine perimeter tick/dash marks | `scheme-1-accent-background` (`#2320ED`) for the two arcs (upper-left and lower-right quadrants); `--color-line` (or low-alpha accent tint, gap) for the full ring | Anchored to the Hero media stage (`approx. 860–900px` diameter on the `1642px` canvas), slightly intersecting the Hero top and bottom horizontal rules. | Section-owned by Hero. |

## Typography

| Draft tokens | Settings and visual role | Application |
| --- | --- | --- |
| `heading-font`, `heading-weight`, `heading-line-height`, `heading-letter-spacing` | `type_header_font` (`Inter`), `heading_weight` (`700`), `heading_line_height` (`1.1`), `heading_letter_spacing` (`-0.05em`). | Shared heading stack (`heading-base`) and fluid `title-*` tiers. |
| `heading-text-transform` | `heading_text_transform` (`none`). | Author brand wordmark and uppercase English display headings in intended case so localized copy wraps and keeps language-appropriate casing. |
| `body-font`, `body-line-height`, `body-letter-spacing`, `body-text-transform` | `type_body_font` (`Arial`), `body_line_height` (`1.4`), `body_letter_spacing` (`0em`), `body_text_transform` (`none`). | Default body copy, navigation labels, and control stacks (`body-base`, `copy-*`). |
| `body-size-mobile`, `body-size-desktop`, `heading-scale` | `body_font_size_mobile` (`14px` at `375px`), `body_font_size` (`16px` at `1280px`), `heading_scale` (`100%`). | Shared fluid type-step endpoints. |
| `type-ratio-narrow`, `type-ratio-wide` | Code-owned `1.2` (`375px`) and `1.25` (`1280px`). | Computed `--type-step--2` through `--type-step-8` with container-capped display tiers (`cqi` with `rem` floor). |

### Typography roles

Font family availability in the Shopify font library (and real italic / light / monospace face availability via `font_modify`) is **deferred to the mapping step**. Roles below name only the visual role, approximate scale observed on the `1642px` canvas, and mapping onto existing theme tiers or explicit gaps.

| Role | Where seen in image | Observed treatment (approx. on 1642px canvas) | Existing tier mapping | Gap for block/style extension |
| --- | --- | --- | --- | --- |
| **Wordmark** | Header (`AXIS / LAYR`), Hero primary brand line (`AXIS / LAYR`), Footer (`AXIS / LAYR`) | Hero: bold italic sans, tight tracking (`approx. 76–84px`). Header/Footer: regular/medium upright sans with open tracking (`approx. 20–24px`). | Hero: `title-4xl` (step 8). Header/Footer: `title-s` (step 1) or brand logo primitive. | Gap: `heading` block currently locks to `title-m` with no `tier` or italic/wordmark style selector. |
| **Descriptor** | Hero secondary display lines (`ARCHITECTURAL / EYEWEAR`), Endorsement pull quote (`“A RARE BALANCE OF FORM, FIT, AND OPTICAL PRECISION.”`) | Light italic uppercase sans, tight tracking (`approx. 60–68px` Hero; `approx. 34–40px` Endorsement). | Hero: `title-3xl` (step 7). Endorsement: `title-l` (step 4). | Gap: requires light (`300`) italic heading face and heading `tier`/`style` extension; `snippets/css-variables.liquid` and `lint:theme` (`unloaded-font-weight`) currently allow only `400` and `700`. |
| **Lede** | Hero sub-statement (`SCULPTURAL FRAMES FOR A HIGHER OPTICAL PERSPECTIVE.`), Material & Detail intro (`A CLOSER LOOK AT...`) | Uppercase mono or technical sans, moderate tracking (`approx. 15–16px`, line-height `approx. 1.4`). | `copy-m` (step 0). | Gap: `text` block currently locks to `copy-m` rich text with no `style` extension for uppercase technical lede. |
| **Body** | Hero description paragraph, Endorsement body paragraph, card finish subtitle, Service strip descriptions, Footer nav links and newsletter description | Upright sans, normal weight (`approx. 14–16px` main body; `approx. 12–14px` card subtitle and service descriptions). | `copy-m` (step 0) for body paragraphs; `copy-s` (step `-1`) for secondary descriptions and card subtitles. | Gap: `text` block needs a `style` selector if authors choose between `copy-m` and `copy-s`. |
| **Mono technical note** | Hero kicker (`EXPERIMENTAL EYEWEAR / ARCHITECTURAL ACETATE`), Hero `[ FOCUS ]`, `MODEL AL-03`, `Ø 142.0 mm`, Section 02 right note & dimension labels & `FRAME SIZE (mm)` table, Section 03 `01`–`04` list & photo captions, Section 04 `TRY ON VIRTUALLY` note, Endorsement `05 / OPTICIAN ENDORSEMENT` & attribution, Footer tagline & legal links | Monospace uppercase, crisp tracking (`approx. 11–13px`, bold for labels/values, regular for captions). | `copy-s` (step `-1`) or sub-step `--type-step--2` (approx. `11–12px`). | Gap: no `--font-mono-family` setting or `text` block `mono` style exists in the global chain yet; `--type-step--2` has no `copy-*` utility. |
| **Section number (`02 /`)** | Section headers: `02 / FRAME GEOMETRY & FIT`, `03 / MATERIAL & DETAIL`, `04 / VIRTUAL TRY-ON READY`, `05 / OPTICIAN ENDORSEMENT` | Two-digit numeral + cobalt `/` slash + uppercase heading (`approx. 24–28px` for 02–04; `approx. 12–13px` mono for 05). | `title-m` (step 2) for 02–04; `copy-s` / mono kicker for 05. | Gap: paired numeral + cobalt slash + heading treatment is a heading `tier`/`style` extension or a section-frame header snippet. |
| **Control label** | Header nav (`SHOP`, `COLLECTIONS`…), Hero CTA (`SHOP THE COLLECTION →`), Section 02 fit pills (`NARROW 48-20-140`, `STANDARD 51-21-145`, `WIDE 54-22-150`), Section 04 `VIRTUAL TRY-ON` & `VIEW DETAILS →`, Footer email input/submit | Uppercase sans or mono, bold (`approx. 12–14px`). | Wrapped control stack `copy-m` (standard) / `copy-s` (compact control labels). | Gap: `button` block needs `style` extension (square ink outline CTA, solid cobalt accent button, bare cobalt text link with trailing arrow). |

## Layout

| Draft tokens | Settings or code input | Application |
| --- | --- | --- |
| `page-width`, `page-margin` | `page_width` (`1400px`), `page_margin` (`16px`). | Shared page frame (`--page-grid-columns`, `--page-inset`). On the `1642px` design image, the framed content band measures `approx. 1482px` with a `approx. 135px` left ruler gutter and `approx. 25px` right margin; mapping to `1400px` keeps the framed look while preserving symmetric gutters on standard viewports (ruler lives in the left gutter when viewport width allows). |
| `section-padding-top`, `section-padding-bottom` | Section-owned `padding_top` and `padding_bottom` (`32px` starting default). | Vertical rhythm stays on each section's settings, not on `--spacing-section`. Hero and Service strip tune their vertical padding separately during mapping. |
| `spacing-base-narrow`, `spacing-base-wide` | Code-owned `6px` (`375px`) and `10px` (`1280px`). | Drives `--spacing-step-*` and semantic aliases (`tight`, `related`, `group`, `section`). |

### Page structure

The homepage follows an eight-part vertical sequence inside one continuous architectural frame: **Header → Hero → 02 / Frame Geometry & Fit → 03 / Material & Detail → 04 / Virtual Try-On Ready (Featured Frames) → Service Strip → 05 / Optician Endorsement → Footer**. Numbered section headers (`02 /` through `05 /`) and horizontal hairlines pace the scroll. All sections are content-driven (no forced `100svh` stage lock).

## Elevation & Depth

The design language is flat. Hierarchy comes from `1px` structural hairlines, whitespace, typography scale, and studio photography rather than drop shadows. The optional `shadow-sm`, `shadow-md`, and `shadow-lg` inputs are omitted from the front matter.

**Single editorial exception:** the Section 05 Optician Endorsement panel uses a subtle frosted-glass elevation with soft shadow and bottom-right blue-violet ambient light. This exception does not propagate to cards, buttons, or dialogs.

## Shapes

Controls, inputs, product cards, and technical panels are **square (`0px` radius)**. Circles (`9999px`) are reserved strictly for the Hero portrait crop and ring, product color swatches, the Header cart count badge, and the Section 02 info icon. The softly rounded Optician Endorsement panel (`approx. 16–20px` radius) is an isolated editorial exception.

## Components

Every homepage section follows the 2026-11-29 **Theme-block model**: the section owns its color scheme, vertical padding, width mode, line system (rules, crosshairs, end markers, dimension lines, Hero arcs), and defining grid. Slots inside that grid accept either `@theme` blocks (free content) or static / private `_` blocks (fixed structure), keeping nesting to at most section → slot or `group` → content block. Each section's block composition below is classified by the five questions of the theme-block model:

- **Q1 (Dynamic):** Will merchants add, remove, reorder, or repeat it? (Yes → dynamic block; No → section setting or static block.)
- **Q2 (Reuse):** Is it reused with the same meaning in two or more sections? (Yes → public `@theme` block; No → private `_block`.)
- **Q3 (Granularity):** Does it always appear as a fixed group? (Yes → one block with settings.)
- **Q4 (Behavior/Data):** Does it carry interactive behavior or structured domain data? (Yes → section-owned or dedicated block.)
- **Q5 (Layout safety):** Would arbitrary insertion break the layout? (Yes → restrict accepted block types on the section/slot.)

### 1. Header

- **Anatomy:** Full-content-width top bar (`approx. 91px` tall on `1642px` canvas) bounded below by a `1px` horizontal section rule with left/right frame intersections. Left: `AXIS / LAYR` wordmark. Center: 5 single-line uppercase navigation links (`SHOP`, `COLLECTIONS`, `TECHNOLOGY`, `FIT & RX`, `ABOUT`). Right: three utility icons — search magnifier, customer account icon, and shopping bag icon with a cobalt circular count badge (`0`).
- **Section grid:** 3-zone horizontal bar (`auto | 1fr (centered nav) | auto`) inside the page frame, aligned to the left (`x ≈ 135px`) and right (`x ≈ 1617px`) vertical rails.
- **Media ratios:** Optional brand logo image uses `snippets/image.liquid` with `mode: 'natural'`, `aspect_ratio: 'adapt'`, `fit: 'contain'`. Utility icons render through `snippets/icons.liquid`.
- **Interactive states:** Nav links: default ink, hover cobalt or underline, visible focus ring, active/current page indicator. Utility buttons: 48×48 CSS px touch target, hover color shift, focus ring. Mobile menu drawer/disclosure: open/closed Alpine state.
- **Block composition (5-question classification):**
  - Q1: Nav items come from Shopify's `link_list` menu (not individual blocks); utility controls are fixed. → Section settings + snippets.
  - Q2: Header chrome is unique to the header group. → Not public `@theme` blocks.
  - Q3: Wordmark, primary menu, and utility cluster each form a fixed group. → Fixed section slots / snippets.
  - Q4: Menu, search entry, account availability (`shop.customer_accounts_enabled`, unverified in this session without Shopify Dev MCP), and live cart count carry platform behavior. → Section-owned.
  - Q5: Arbitrary blocks would break the single-row navigation bar. → No arbitrary `@theme` blocks.
  - **Result:** Section settings (`logo`, `menu`, `color_scheme`) + existing header/icon snippets. Bottom rule and frame intersections belong to the Header section frame.
- **Storefront state with no data:** If no logo image is uploaded, render the shop name (`shop.name`) as the text wordmark. If no menu is assigned, omit the center nav list cleanly without empty placeholder links. If customer accounts are disabled, hide the account icon. Cart badge shows `0` or hides when empty (commerce decision). Zero merchant-facing copy.

### 2. Hero

- **Anatomy:** Two-column architectural split (`approx. 862px` tall on `1642px` canvas) bounded by the left/right page frame, top/bottom section rules, and an internal vertical divider (`x ≈ 656px`) with `+` crosshairs at intersections. Left column: mono technical kicker (`EXPERIMENTAL EYEWEAR / ARCHITECTURAL ACETATE`), short ink horizontal dash, oversized bold italic wordmark (`AXIS / LAYR`), light italic descriptor (`ARCHITECTURAL / EYEWEAR`), uppercase lede (`SCULPTURAL FRAMES FOR A HIGHER OPTICAL PERSPECTIVE.`), body paragraph, and square ink-outlined CTA (`SHOP THE COLLECTION →`). Right column: circular cropped studio portrait (`approx. 860px` photo diameter inside `approx. 900px` outer ring) with two thick cobalt arcs (upper-left, lower-right), four cardinal crosshairs, and three monospaced technical callouts (`MODEL AL-03 / FRAME CLEAR / LENS GREY` + dash at top-right; `[ FOCUS ] / f 50.0 mm / A f/2.8 / ISO 100` at lower-left; `Ø 142.0 mm` at lower-right).
- **Section grid:** Asymmetric 2-column grid (`approx. 35%` left copy slot / `approx. 65%` right media stage, separated by the section-owned vertical hairline). Left slot stacks content vertically with `related` and `group` gaps.
- **Media ratios:** Portrait uses `snippets/image.liquid` with `mode: 'frame'`, `aspect_ratio: 'square'` (`1:1`), `fit: 'cover'`, clipped to a circle inside the Hero media stage. Must load eager (`loading: 'eager'`, `fetchpriority: 'high'`) as the LCP candidate.
- **Interactive states:** CTA link: default `1px` ink outline on paper; hover solid ink fill with paper label (only under `can-hover`); focus visible outline (`>= 3:1`); active brief pressed state without layout shift; disabled/unconfigured omitted. Ring, arcs, crosshairs, and technical notes are static and non-interactive.
- **Block composition (5-question classification):**
  - Q1: Copy stack items (kicker, wordmark/descriptor, lede, body, CTA) may be edited, hidden, or reordered inside the left slot; the circular portrait stage and its 3 spec annotations are fixed structural pieces. → Left copy slot accepts dynamic blocks; right media stage + specs are static or section-owned.
  - Q2: Heading, text, and button are reused across sections → public `@theme` (`heading`, `text`, `button`, with style/tier extensions for wordmark, descriptor, lede, mono kicker, and outline CTA) inside a `group` or free left slot. The portrait ring + 3 optical specs are Hero-specific → section-owned settings or one private `_hero-stage` static block.
  - Q3: The portrait + ring + 3 spec callouts always appear together as one visual unit → one section-owned stage (or single static `_hero-stage` block with settings).
  - Q4: No complex JS behavior; CTA is a native `<a>` link.
  - Q5: Arbitrary blocks inside the circular portrait stage would break alignment → restrict the media stage; keep `@theme` blocks inside the left copy slot only (with `max_blocks` or slot bounds).
  - **Result:** Section frame owns the split grid, vertical/horizontal rules, crosshairs, circular ring, and two cobalt arcs. Left slot hosts public `@theme` blocks (`heading`, `text`, `button`, optionally grouped). Right stage is section-owned settings or a single static private `_hero-stage` block.
- **Storefront state with no data:** If no portrait is configured, render a neutral framed circular/square placeholder (`snippets/image.liquid` placeholder surface) in the Theme Editor, and on the public storefront either show the neutral architectural ring with no merchant text or collapse cleanly to a balanced text-led Hero layout. Omit any blank spec note cleanly; omit the CTA if `label` or `link` is blank. Never render setup instructions.

### 3. Frame Geometry & Fit (`02 /`)

- **Anatomy:** Three-band technical module (`approx. 673px` total height on `1642px` canvas). Top header band: `02 / FRAME GEOMETRY & FIT` left, `PRECISION MEASUREMENTS FOR A TAILORED FIT.` mono note right. Middle diagram panel (`approx. 390px` tall, bounded by horizontal rules with corner and midpoint crosshairs): front orthographic eyewear view (left) with cobalt dimension callouts (`FRAME WIDTH 144.0 mm`, `LENS HEIGHT 36.0 mm`, `LENS WIDTH 51.0 mm`, `BRIDGE WIDTH 21.0 mm`, dashed vertical bridge centerline) and side profile view (right) with cobalt `TEMPLE LENGTH 145.0 mm` callout. Bottom control bar (`approx. 159px` tall): `SELECT FIT` label + three rectangular fit toggle buttons (`NARROW 48-20-140`, `STANDARD 51-21-145` selected in solid cobalt with paper text, `WIDE 54-22-150`), separated by a vertical hairline from a `FRAME SIZE (mm)` 4-column readout (`F 144.0`, `L 51.0`, `B 21.0`, `T 145.0`) and a cobalt circular `(i)` info icon.
- **Section grid:** Stacked 3-row section frame: Row 1 = 2-column header bar (`1fr | auto`); Row 2 = 2-column diagram grid (`approx. 52%` front view / `approx. 48%` side view); Row 3 = 2-zone bar (`1fr` fit controls | `auto` vertical rule + `FRAME SIZE` readout).
- **Media ratios:** Front and side orthographic views use `snippets/image.liquid` with `mode: 'natural'` (or `mode: 'frame'`, `aspect_ratio: 'adapt'`, `fit: 'contain'`) so the entire frame and temple arms stay uncropped and aligned with dimension callouts.
- **Interactive states:** Fit buttons act as a single-select control group (`aria-pressed` or `role="radiogroup"` / `aria-checked`): default outlined square (`--color-line`), hover border strengthens (`--color-line-strong`), selected solid cobalt (`#2320ED`) with paper text (`#FCFCFC`), focus visible ring. Switching fit updates the displayed measurements (and optional front/side media) via Alpine state. Info `(i)` button toggles a simple accessible explanation popover/disclosure if configured (optional scope).
- **Block composition (5-question classification):**
  - Q1: Merchants add, remove, or reorder fit presets (Narrow, Standard, Wide, or custom fits). → Dynamic blocks.
  - Q2: Fit preset data (front/side images + F/L/B/T/H millimeter values) is specific to this section. → Private `_fit-option` block.
  - Q3: Each fit option's label, summary code, 5 measurements, and optional front/side views always travel together. → One `_fit-option` block with settings per fit.
  - Q4: Switching fits drives interactive Alpine state and updates the live diagram/readout. → Section-owned Alpine component reading block data.
  - Q5: Arbitrary `@theme` blocks inside the diagram or fit bar would break dimension alignment. → Restrict accepted blocks to `_fit-option` only.
  - **Result:** Section settings own the section number/heading/right note, color scheme, padding, frame rules, crosshairs, and cobalt dimension-line overlay. Dynamic private `_fit-option` blocks supply each fit's data.
- **Storefront state with no data:** If zero fit blocks are configured, hide the entire section on the public storefront (render nothing; show a minimal selectable empty shell only in `request.design_mode`). If a fit block lacks front or side images, omit the missing image slot cleanly while keeping the numeric `FRAME SIZE (mm)` readout and fit switcher functional; never display merchant setup prompts.

### 4. Material & Detail (`03 /`)

- **Anatomy:** Asymmetric two-column editorial-technical showcase (`approx. 716px` tall on `1642px` canvas) bounded by top/bottom section rules and corner crosshairs. Left column (`approx. 26%` width): `03 / MATERIAL & DETAIL` stacked heading, uppercase intro lede (`A CLOSER LOOK AT THE LAYERS, MATERIALS, AND PRECISION THAT DEFINE AXIS / LAYR.`), short ink dash, and a 4-row vertical index (`01 ACETATE LAYERING`, `02 PRECISION HINGE`, `03 SCULPTURAL PROFILE`, `04 OPTICAL CLARITY`) with tiny underlines under the numerals. Right column (`approx. 74%` width): 2×2 photographic mosaic separated by narrow paper gutters, with asymmetric row widths (top row approx. `58% / 42%`, bottom row approx. `55% / 45%`). Each tile carries a monospaced two-line caption positioned in a quiet corner (`01 / LAYERED ACETATE (CRYSTAL CLEAR)` top-left, `02 / PRECISION HINGE (TITANIUM CORE)` top-left, `03 / SCULPTURAL PROFILE (AL-03)` bottom-left, `04 / MATERIAL DEPTH (COBALT TRANSLUCENT)` bottom-right).
- **Section grid:** Outer 2-column grid (`minmax(0, 1fr) minmax(0, 2.8fr)` approx.) with a nested 2-row asymmetric mosaic grid on the right.
- **Media ratios:** Mosaic tiles use `snippets/image.liquid` with `mode: 'frame'`, `fit: 'cover'`, using `wide` (`16:9`) for the wider tiles and `landscape` (`4:3`) for the narrower tiles (or `landscape` across all tiles on narrow/tablet breakpoints to keep captions legible).
- **Interactive states:** Static editorial showcase by default. Optional enhancement (deferred unless scoped): clicking or focusing an index row (`01`–`04`) highlights its corresponding mosaic tile with a cobalt accent outline without hiding other tiles. No hover-only information.
- **Block composition (5-question classification):**
  - Q1: Merchants add, remove, or reorder material detail cards (typically 4). → Dynamic blocks.
  - Q2: A numbered material tile + index entry + positioned caption is specific to this showcase. → Private `_material-item` block.
  - Q3: Index number, index label, photo, caption title, caption subtitle, and caption corner position always appear as one unit. → One `_material-item` block with settings.
  - Q4: Structured paired data (drives both the left index list and right mosaic tile). → Dedicated private block rendered by the section into both slots.
  - Q5: Arbitrary `@theme` blocks inside the mosaic would break the 2×2 asymmetric grid. → Restrict section blocks to `_material-item` (max 4 to preserve the 2×2 rhythm, or clean 2-column continuation if more).
  - **Result:** Section settings own the section number, heading, intro lede, color scheme, padding, frame rules, and crosshairs. Dynamic private `_material-item` blocks supply the 4 paired index/mosaic items.
- **Storefront state with no data:** If no material items are configured, hide the section on the public storefront (minimal empty shell only in `request.design_mode`). If an individual item has no uploaded image, render a neutral framed placeholder only in the Theme Editor and keep a quiet paper surface with the caption intact (or omit the unconfigured tile on the storefront). Never show merchant-facing instructions.

### 5. Featured / Virtual Try-On Ready (`04 /`)

- **Anatomy:** Section header (`approx. 130px` tall) + 3-column product card grid (`approx. 469px` tall on `1642px` canvas). Header: `04 / VIRTUAL TRY-ON READY` left; cobalt face-scan bracket icon + `TRY ON VIRTUALLY / SEE THE FIT IN REAL TIME.` right. Cards: 3 equal square-cornered cards outlined with `1px` `--color-line` borders and small corner crosshair overhangs. Each card contains: (top) cobalt `VIRTUAL TRY-ON` cube icon + label left, heart icon right; (middle) centered front eyewear packshot on paper ground; (lower) bold uppercase model title (`AL-01 VECTOR`), italic/regular finish subtitle (`Crystal Clear`), 5-star rating + review count left and bold price (`$420`) right; (bottom) 4 circular color swatches (selected swatch outlined in cobalt/ink) left and `VIEW DETAILS →` cobalt link right.
- **Section grid:** Header bar (`1fr | auto`) above a 3-column equal grid (`repeat(3, minmax(0, 1fr))`) with `group`/`related` gap inside the page frame.
- **Media ratios:** Product packshots use `snippets/image.liquid` with `mode: 'frame'`, `aspect_ratio: 'adapt'` (via global `product_card_image_ratio` = `adapt`, fallback `landscape`), `fit: 'contain'` on the paper surface so full frame silhouettes never clip.
- **Interactive states:** Card link (`VIEW DETAILS →` and title/image link): default cobalt text, hover underline or subtle shift (`can-hover`), focus visible outline. Swatches, favorite heart, and Virtual Try-On badge are **flagged commerce capabilities** (see Commerce capabilities); when unbuilt/unscoped they are omitted rather than rendered as dead buttons.
- **Block composition (5-question classification):**
  - Q1: Merchants pick products (either a `product_list` / `collection` setting or reorderable product cards). → Dynamic blocks if hand-curated with per-card overrides, or section `product_list` setting rendered through a shared product-card snippet.
  - Q2: Product cards are reused across Featured, Collection, and Search → shared `snippets/product-card.liquid` (not duplicated markup). If block-driven, a private `_featured-product` block delegates rendering to `snippets/product-card.liquid`.
  - Q3: Each card is a fixed product-data group (image, title, subtitle, price, link). → One block per product (or one `product_list` loop) calling `snippets/product-card.liquid`.
  - Q4: Backed by Shopify `product` objects, pricing, URLs, and future variant/swatch behavior. → Section + product-card snippet.
  - Q5: Arbitrary `@theme` blocks inside the 3-column card grid would break card alignment. → Restrict to product items only.
  - **Result:** Section settings own the section number, heading, optional right callout note, `product_list` / `collection` (or private `_featured-product` blocks), frame rules, and crosshairs; cards render via `snippets/product-card.liquid`.
- **Storefront state with no data:** If no products are selected or the collection is empty, hide the section on the public storefront (render neutral skeleton/placeholder cards only in `request.design_mode`). Never render fake prices, fake ratings, or `"Select products in Theme Editor"` copy on the live storefront.

### 6. Service strip

- **Anatomy:** Single horizontal trust/value bar (`approx. 120px` tall on `1642px` canvas) sitting between Featured cards and Optician Endorsement, bounded below by a `1px` full-width section rule with left/right end crosshairs. Contains 4 equal items separated by short vertical `1px` hairline dividers: (1) eyewear icon + `VIRTUAL TRY-ON` / `Preview the fit on your face.`, (2) `Rx` icon + `PRESCRIPTION READY` / `Rx lenses available.`, (3) cube icon + `GLOBAL SHIPPING` / `Fast, secure, and tracked.`, (4) circular arrow icon + `EASY RETURNS` / `30-day returns, no hassle.`.
- **Section grid:** 4-column equal horizontal strip (`repeat(4, minmax(0, 1fr))`) with section-owned vertical hairline dividers between columns.
- **Media ratios:** Monochrome outline icons (`approx. 24–28px`) rendered via `snippets/icons.liquid` (no raster image ratios).
- **Interactive states:** Static informational strip by default; if an item is given an optional link in a future batch, it uses native link hover/focus states with a 48×48 CSS px touch target.
- **Block composition (5-question classification):**
  - Q1: Merchants add, remove, or reorder service promises (typically 3–4 items). → Dynamic blocks.
  - Q2: Icon + short uppercase title + 1-line description strip is specific to this trust bar (unless reused on PDP later). → Private `_service-item` block.
  - Q3: Icon, title, and subtitle always appear together as one item. → One `_service-item` block with settings (`icon`, `title`, `description`).
  - Q4: Purely presentational merchant copy and icon selection. → Dedicated private block.
  - Q5: Arbitrary `@theme` blocks would break the horizontal 4-column divider strip. → Restrict accepted blocks to `_service-item` (recommended max 4).
  - **Result:** Section frame owns the horizontal grid, vertical dividers between items, bottom rule, and end crosshairs. Dynamic private `_service-item` blocks supply each item.
- **Storefront state with no data:** If zero items have a non-blank title, hide the section on the public storefront (empty selectable shell only in `request.design_mode`). Omit blank descriptions cleanly without leaving orphan gaps. Note: do not list `VIRTUAL TRY-ON` in the default preset unless virtual try-on is actually live on the store (see Commerce capabilities).

### 7. Optician Endorsement (`05 /`)

- **Anatomy:** Standalone editorial feature panel (`approx. 485px` tall on `1642px` canvas) inset inside the page frame. A softly rounded (`approx. 16–20px` radius) translucent/frosted white panel with subtle `1px` border, soft elevation, four decorative metallic corner pins, and a soft blue-violet light wash at the bottom-right corner. Left (`approx. 32%` width): black-and-white studio portrait of an optician wearing clear frames, whose crown softly meets/overflows the top edge of the rounded card. Right (`approx. 68%` width): `05 / OPTICIAN ENDORSEMENT` mono kicker, oversized italic uppercase pull quote (`“A RARE BALANCE OF / FORM, FIT, AND OPTICAL PRECISION.”`), body paragraph, and mono attribution (`— DR. ELEANOR PARK, O.D.` / `OPTOMETRIST & EYEWEAR SPECIALIST`).
- **Section grid:** 2-column asymmetric split inside the rounded panel (`minmax(22rem, 32%) minmax(0, 1fr)` approx.) with generous internal padding on the text side.
- **Media ratios:** Portrait uses `snippets/image.liquid` with `mode: 'frame'`, `aspect_ratio: 'portrait'` (`4:5`), `fit: 'cover'` (or `contain` anchored to bottom when using a cut-out portrait that breaks the top edge).
- **Interactive states:** Static editorial quote; no interactive controls.
- **Block composition (5-question classification):**
  - Q1: Single curated quote, body, attribution, and portrait; merchants do not repeat or reorder multiple unrelated blocks inside this glass card. → Section settings (or fixed static blocks).
  - Q2: Editorial frosted quote card is unique to this section. → Not public `@theme` blocks.
  - Q3: Kicker, quote, body, author, role, and portrait always appear as one fixed editorial unit. → Section settings (no arbitrary blocks).
  - Q4: Presentational structured quote data (`<figure>`, `<blockquote>`, `<figcaption>`). → Section-owned.
  - Q5: Arbitrary insertion would break the asymmetric portrait-to-quote composition and corner-pin frame. → No `@theme` blocks.
  - **Result:** Section settings own all fields (`section_number`, `kicker`, `quote`, `body`, `author_name`, `author_role`, `portrait`, `color_scheme`, `padding_top`, `padding_bottom`) plus the frosted panel frame and editorial wash.
- **Storefront state with no data:** If required content (`quote` or `author_name`) is blank, **hide the entire section on the public storefront** (render nothing). Show a neutral preview only inside `request.design_mode`. If `portrait` is blank while quote and author are configured, collapse cleanly to a balanced text-only panel (`--text-only`).
  - **Counterexample (current storefront defect to eliminate):** The current `sections/optician-endorsement.liquid` (via `locales/en.default.json`) renders `"OPTICIAN ENDORSEMENT PENDING."` and `"Add a verified optical specialist quotation and attribution in Theme Editor."` on the live storefront whenever `section_number` or `kicker` is pre-filled in `templates/index.json` without a quote. Merchant-facing setup copy must **never** appear on the public storefront.

### 8. Footer

- **Anatomy:** Two-band footer bounded at the top by a `1px` horizontal section rule (`y ≈ 3546px` on `1642px` canvas). Upper band: 5-column layout — (1) Brand column (`AXIS / LAYR` wordmark, `ARCHITECTURAL EYEWEAR FOR A MODERN WORLD.`, short ink dash), (2–4) three link columns (`SHOP`, `ABOUT`, `SUPPORT`, each with bold uppercase heading + 5 stacked links), and (5) `STAY IN FOCUS` newsletter column (heading, 2-line description, square outlined email input + square solid cobalt submit button with white `→` arrow). Lower utility bar separated by a `1px` horizontal rule (`y ≈ 3760px`): copyright left (`© 2025 AXIS / LAYR. ALL RIGHTS RESERVED.`), legal links (`TERMS`, `PRIVACY`, `COOKIES`, `ACCESSIBILITY`) + short vertical hairline separator + 3 social icons (Instagram, YouTube, LinkedIn) right.
- **Section grid:** Upper band = 5-column grid (`minmax(0, 1.1fr) repeat(3, minmax(0, 0.85fr)) minmax(0, 1.5fr)` approx.). Lower band = flex/grid bar (`auto` copyright | `auto` legal links + social icons, space-between).
- **Media ratios:** Optional brand logo uses `snippets/image.liquid` (`mode: 'natural'`, `aspect_ratio: 'adapt'`, `fit: 'contain'`). Social icons and submit arrow render via `snippets/icons.liquid`.
- **Interactive states:** Nav/legal links: default ink, hover cobalt/underline, visible focus ring. Newsletter email field: default `1px` `--color-line` border on paper, focus cobalt/ink outline, error/success messages using `scheme-1-error-*` and `scheme-1-success-*` tokens. Submit button: default solid cobalt `#2320ED` with `#FCFCFC` arrow, hover darkened/ink shift (`can-hover`), focus outline, disabled/submitting state.
- **Block composition (5-question classification):**
  - Q1: Merchants add, remove, or reorder footer columns (brand info, link lists, newsletter). → Dynamic blocks.
  - Q2: Footer link-list columns, brand block, and newsletter signup are footer-specific structures (not generic page-body blocks). → Private `_footer-brand`, `_footer-menu`, `_footer-newsletter` blocks (or retained section blocks until footer migrates to theme blocks).
  - Q3: Each column is a cohesive group (e.g., heading + `link_list`, or heading + description + customer form). → One block with settings per column type.
  - Q4: Newsletter uses Shopify's `{% form 'customer' %}` (unverified in this session without Shopify Dev MCP) and menus read `link_list` objects. → Dedicated private blocks.
  - Q5: Arbitrary `@theme` blocks could unbalance the 5-column footer grid. → Restrict accepted types to the footer column blocks.
  - **Result:** Section frame owns the top rule, lower utility rule, 5-column grid, copyright, legal menu/policy links, and social icons. Dynamic private column blocks supply brand, menu columns, and newsletter.
- **Storefront state with no data:** If no footer menu blocks are configured, render only the brand identity and lower copyright bar cleanly without empty columns. Omit unassigned social links individually. Newsletter block renders only when enabled and scoped. Zero merchant-facing setup copy.

## Responsive behavior

All rules below for `375px`, `768px`, and `1024px` (and refinements at `1440px`) are **provisional, browser-judged** per the 2026-11-29 provisional design input decision, because only the `1642px` desktop homepage image exists. The `375px` width is designed as its own single-column technical-sheet layout, not a scaled desktop.

| Section | `375px` (provisional, browser-judged) | `768px` (provisional, browser-judged) | `1024px` (provisional, browser-judged) | `1440px` (provisional, browser-judged) |
| --- | --- | --- | --- | --- |
| **Page frame & left ruler** | Hide the left millimeter ruler to preserve full reading width (`16px` page margin); keep top/bottom horizontal section rules and subtle corner crosshairs. (`provisional, browser-judged`) | Hide left ruler; maintain clean vertical page-frame rails at `16px` inset and horizontal section rules. (`provisional, browser-judged`) | Restore vertical page-frame rails; show left ruler only if outer gutter exceeds `approx. 64px`, else omit cleanly. (`provisional, browser-judged`) | Full page frame capped at `1400px` with left ruler visible in the left gutter when viewport width allows; all section rails align. (`provisional, browser-judged`) |
| **Header** | Single-row compact bar: menu toggle + wordmark left, search + bag (with badge) right; nav links move into an accessible drawer/disclosure; 48×48 CSS px touch targets. (`provisional, browser-judged`) | Single-row bar with condensed nav or drawer toggle if 5 links exceed available width; utility icons right. (`provisional, browser-judged`) | Full 3-zone desktop bar: wordmark left, 5 centered nav links, search/account/bag right. (`provisional, browser-judged`) | Full 3-zone bar aligned to the `1400px` page frame (`approx. 80–91px` height). (`provisional, browser-judged`) |
| **Hero** | Own stacked mobile layout: kicker → wordmark → descriptor → lede → body → full-width CTA button above a centered circular portrait (`approx. 88%` content width) with simplified ring/arcs; technical specs sit in a clean 2-column strip below the ring rather than crowding the portrait. (`provisional, browser-judged`) | Compact 2-column split (`approx. 45% / 55%`) if text wraps cleanly without clipping; otherwise stack copy above portrait; keep `[ FOCUS ]` and `MODEL` notes clear of the face. (`provisional, browser-judged`) | Asymmetric 2-column split (`approx. 38% / 62%`) with vertical hairline divider, circular ring, cobalt arcs, and positioned specs. (`provisional, browser-judged`) | Full reference balance (`approx. 35% / 65%` split), vertical divider, cardinal crosshairs, two cobalt arcs, and 3 positioned spec blocks. (`provisional, browser-judged`) |
| **02 / Frame Geometry & Fit** | Header stacks (`02 /` heading above note). Front view and side view stack vertically with legible cobalt dimension callouts. Fit selector buttons stack or form a 3-row full-width radio stack (min 48px height); `FRAME SIZE (mm)` renders as a clean 4-column summary grid below. (`provisional, browser-judged`) | Header 2-column or wrapped. Front and side views sit side-by-side in a tighter 2-column grid. Fit buttons sit in one row above the `FRAME SIZE (mm)` bar. (`provisional, browser-judged`) | Full 2-column orthographic diagram; fit buttons and `FRAME SIZE (mm)` share one horizontal bar separated by a vertical divider. (`provisional, browser-judged`) | Full reference layout (`approx. 52% / 48%` diagram split, single-row fit bar + `F/L/B/T` readout + `(i)` icon). (`provisional, browser-judged`) |
| **03 / Material & Detail** | Heading, intro, and compact 2×2 or stacked `01`–`04` index sit above a 1-column stack of 4 `landscape` (`4:3`) tiles; captions move to a clean bar or guaranteed-contrast corner below/inside each tile. (`provisional, browser-judged`) | Heading + intro full-width above a 2×2 equal `landscape` mosaic; `01`–`04` index runs horizontally or as a 2×2 legend above the grid. (`provisional, browser-judged`) | Restore left intro/index column (`approx. 28%`) beside the right 2×2 mosaic (`approx. 72%`). (`provisional, browser-judged`) | Full reference asymmetric split (`approx. 26% / 74%`) with asymmetric 2×2 mosaic (`58/42` top, `55/45` bottom). (`provisional, browser-judged`) |
| **04 / Featured Frames** | Header stacks (`04 /` above note). Single-column product cards (`1fr`), full card width, generous 48px touch targets on actions/swatches. (`provisional, browser-judged`) | Header 2-column. 2-column product card grid (`repeat(2, 1fr)`), 3rd card aligns cleanly on row 2. (`provisional, browser-judged`) | 3-column product card grid (`repeat(3, 1fr)`) with `1px` outlines and corner crosshairs. (`provisional, browser-judged`) | Full 3-column grid aligned to the `1400px` frame with balanced packshot padding and corner overhangs. (`provisional, browser-judged`) |
| **Service strip** | 2×2 grid (or 1-column list for long localized copy) with horizontal dividers between rows; no squeezed labels. (`provisional, browser-judged`) | 2×2 grid with clean vertical and horizontal hairlines. (`provisional, browser-judged`) | 4-column horizontal strip with 3 short vertical hairline dividers. (`provisional, browser-judged`) | Full 4-column horizontal strip aligned to page frame with end crosshairs. (`provisional, browser-judged`) |
| **05 / Optician Endorsement** | Own stacked editorial card: portrait (`portrait` `4:5` or cropped upper-body) on top inside the rounded panel, followed by kicker, scaled italic pull quote, body, and attribution; ambient wash stays subtle behind text so contrast remains `>= 4.5:1`. (`provisional, browser-judged`) | Stacked or compact 2-column (`35% / 65%`) depending on container width (`@container` threshold `approx. 50rem`). (`provisional, browser-judged`) | 2-column frosted panel (`approx. 32% / 68%`) with portrait left and quote/attribution right. (`provisional, browser-judged`) | Full reference frosted panel with portrait softly meeting top edge, 4 corner pins, and soft bottom-right violet wash. (`provisional, browser-judged`) |
| **Footer** | Stacked mobile footer: Brand block → Newsletter (`STAY IN FOCUS`) → stacked or accordion-free link columns (`SHOP`, `ABOUT`, `SUPPORT`) → stacked copyright, legal links (wrapped), and social icons. (`provisional, browser-judged`) | 2-column upper grid (Brand + Newsletter full-width or paired; 3 link columns in 3-col row) above wrapped utility bar. (`provisional, browser-judged`) | 5-column upper band (or 4-col + wider newsletter) above single-row utility bar. (`provisional, browser-judged`) | Full 5-column upper band (`Brand | SHOP | ABOUT | SUPPORT | STAY IN FOCUS`) above single-row utility bar. (`provisional, browser-judged`) |

## Imagery

The design language depends on disciplined studio art direction. Generic lifestyle stock photography breaks the technical-sheet aesthetic.

### Required treatments

1. **Hero portrait (`1:1` `square`, `cover`):** High-key pale studio portrait (`#F2F4F8`–`#FCFCFC` background) of a model wearing clear/sculptural acetate frames. Framing must keep eyes, bridge, and frame silhouette centered inside the circular crop while allowing hair/collar to meet the ring cleanly. Keep the ring, cobalt arcs, crosshairs, and technical notes as independent HTML/CSS layers, never baked into the image.
2. **Orthographic eyewear cut-outs (Section 02 — `adapt`, `contain`):** Matched **front** and **side profile** technical packshots on pure paper/transparent ground (`#FCFCFC`), photographed straight-on with zero perspective distortion so cobalt dimension callouts align accurately to frame width, lens height, lens width, bridge width, and temple length.
3. **Product card packshots (Section 04 — `adapt`, `contain`):** Straight-on front eyewear cut-outs on paper/white ground with a subtle, consistent soft contact reflection underneath. All frames share identical horizontal scale and vertical baseline so 3 adjacent cards align optically.
4. **Material macro close-ups (Section 03 — `wide` / `landscape`, `cover`):** Four high-resolution architectural detail photographs (crystal acetate layering, titanium core hinge, sculptural front profile, cobalt translucent depth). Each photograph must leave a quiet low-detail corner zone matching its caption position (`top-start`, `bottom-start`, or `bottom-end`) so overlaid mono captions meet `>= 4.5:1` contrast without heavy dark scrims.
5. **Optician portrait (Section 05 — `portrait` `4:5`, `cover`/`contain`):** High-contrast black-and-white studio portrait wearing clear frames, lit cleanly on a light/transparent ground so it blends seamlessly into the frosted panel and can softly touch or break the top panel edge.

### Demo asset requirements

Before visual sign-off of rebuilt sections, demo assets must supply:

- 1 high-key Hero portrait (`>= 1600×1600px`) with eyewear centered for circular cropping.
- At least 1 matched front + side orthographic pair (ideally 3 pairs if Narrow/Standard/Wide change silhouette) on `#FCFCFC` or transparent PNG.
- 4 material macro close-ups (`>= 1200px` wide) with clean caption corners.
- At least 3 front eyewear packshots on `#FCFCFC` / transparent ground for Section 04 cards (matching real Shopify demo products).
- 1 monochrome optician portrait cut-out or pale-ground portrait (`>= 900px` wide).
- Meaningful English `alt` text for every informative image; decorative marks carry `alt=""` or `aria-hidden="true"`.

## Commerce capabilities

The homepage image depicts several interactive e-commerce features. The image alone approves none of them; the user decided their direction on 2026-11-29. Each one is built in the batch that owns its component, and the user judges it in the browser there.

| Capability shown in image | Where shown | Decision (2026-11-29) |
| --- | --- | --- |
| **Product ratings & review counts** (`★★★★★ 4.8 (126)`) | Section 04 product cards | **Build the display.** Read the standard metafields `product.metafields.reviews.rating` (rating type: `.value.rating`, `.value.scale_max`) and `reviews.rating_count`, which review apps write and themes are meant to read (Shopify standard metafield definitions, checked through Shopify Dev MCP 2026-11-29). The only setting is a section-level show-rating checkbox; there is no numeric rating setting, because a product rating is per-product data. Render only when the checkbox is on and the rating has a value; render nothing otherwise, in both storefront and editor. Never hardcode sample ratings in theme code. The demo store shows ratings by writing numeric values into these metafields, as my-theme-1 does; they are not editable in the admin, so they are written through the Admin API (for example `metafieldsSet`) or by a review app. Stars are never the only carrier: the value and count are also given as text and in an accessible label. |
| **Color swatches** (4 circular swatches + active ring) | Section 04 product cards | Recommended; decided in the product-card batch after the browser result. Data source (product option values or metaobject swatches) is verified there. |
| **Favorites / wishlist** (heart icon, top-right of card) | Section 04 product cards | **Omitted for now.** Shopify has no native storefront wishlist; it needs an app or a theme-built store (browser-local only). Revisit after the rebuilt cards are seen. |
| **Virtual Try-On badge** (per-card cube icon + label) | Section 04 cards | **Data-driven badge.** Shown only when the product meets a data condition (for example 3D model media or a merchant-set marker, chosen and verified in the product-card batch), with the image's icon and styling. Never shown as a dead trigger. |
| **Virtual Try-On copy** (`04 / VIRTUAL TRY-ON READY`, face-scan note, Service strip item) | Section 04 header, Service strip | Merchant-editable copy. Defaults and presets use neutral wording; the image's wording is available to merchants who offer try-on. |
| **Newsletter signup** (`STAY IN FOCUS` input + cobalt submit) | Footer | Recommended; built in the Footer batch with Shopify's native `{% form 'customer' %}` (Shopify performance guidance, checked 2026-11-29) and error/success feedback. |
| **Cart count badge** (cobalt circle on bag icon) | Header | Recommended; live count from the existing cart state, hidden at zero. Decided in the Header batch. |
| **Section 02 `(i)` info** | Frame Geometry & Fit summary | **Build** as an accessible disclosure explaining F / L / B / T, operable by keyboard and touch. |

Also note: the **Header account icon** depends on Shopify customer accounts being enabled on the store.

## Fidelity

Design fidelity is the first visual goal. It ranks below the project's launch constraints (stability, accessibility, SEO, maintainability, merchant configurability, mobile reliability) and above visual novelty.

- **Side-by-side acceptance.** Every rebuild batch compares a 1440 CSS px capture of its section with the same region of the design image: structure, proportions, line system, type roles, spacing and media treatment. Each difference is fixed or recorded with its reason (unapproved capability, missing data, platform limit, accessibility).
- **Design system, not pixels.** The image is AI-generated and has artifacts, such as the irregular numbers on the left ruler. Rebuild the intent, not the artifact.
- **Scale.** Pixel values in this file are measured on the 1642px-wide image, which stands for a desktop viewport of about 1440 CSS px. Mapping converts them by ratio (about 0.88) and onto tokens; it never copies image pixels into CSS.
- **Yielding.** Fidelity yields only to the launch constraints above, and each yield is recorded in the batch log.

## Distinctiveness

### Identity-carrying systems

Five coordinated systems carry AXIS / LAYR's visual identity:

1. **Left millimeter ruler:** establishes the optical-engineering blueprint metaphor at the edge of the viewport on wide screens.
2. **Architectural hairline grid & corner crosshairs:** `1px` structural rails, section rules, and `+` intersection marks turn the storefront into a precision drafting sheet.
3. **Monospaced technical notes & optical specifications:** concise uppercase metadata (`MODEL AL-03`, `[ FOCUS ]`, `Ø 142.0 mm`, `02 /`–`05 /`) ground editorial photography in optical craft.
4. **Cobalt dimension callouts & Hero arcs:** electric cobalt (`#2320ED`) used strictly as precision instrumentation (measurements, arcs, active selection, links) rather than broad decorative fills.
5. **Flat paper-and-ink discipline:** square controls, `#FCFCFC` paper canvas, `#111214` ink, and crisp studio cut-outs, contrasted once by the frosted Endorsement panel.

### Carrying identity to Product, Collection, and Cart pages

Product, Collection, and Cart pages have **no design images yet** and await their own design batches. When scoped, they carry the same identity by principle (without prescribing component layouts here):

- **Shared frame:** inherit `scheme-1` (paper/ink/cobalt), `1400px` page frame, `1px` section hairlines, square controls, and the fluid typography/spacing scales.
- **Technical clarity on conversion pages:** use monospaced technical notes for optical specs (frame dimensions, lens width/bridge/temple, SKU/variant codes) and cobalt strictly for selected states and primary links, keeping conversion controls fast and uncluttered.
- **Restraint:** omit the left millimeter ruler or Hero-style decorative arcs if they compete with collection filters, product galleries, or cart line-item density; let the hairline grid, square geometry, and typography carry the brand.

## States

| State | Design intent |
| --- | --- |
| **Default** | Square controls on paper (`#FCFCFC`). Hero CTA uses `1px` ink outline (`#111214`); secondary/fit buttons use `--color-line`; inline action links (`VIEW DETAILS →`) use cobalt (`#2320ED`). |
| **Hover** | Applied only under `can-hover` (`(hover: hover) and (pointer: fine)`). Hero CTA inverts to solid ink fill with paper text; outlined controls strengthen to `--color-line-strong`; cobalt links underline or shift without changing layout width. |
| **Focus** | Global visible `:focus-visible` outline (`>= 3:1` contrast against adjacent paper/cobalt surfaces) with clear offset; never suppressed on mouse/keyboard transitions. |
| **Active** | Brief pressed feedback (subtle surface or contrast shift) without moving text, borders, or sibling layout. |
| **Selected** | Active fit button fills with solid cobalt (`#2320ED`) and paper label (`#FCFCFC`); active color swatch displays an explicit cobalt/ink outer ring; always backed by semantic state (`aria-pressed` / `aria-checked` / `aria-current`). |
| **Disabled** | Reduced visual contrast within readable bounds (never indistinguishable from default on interactive controls), `disabled` attribute or `aria-disabled="true"`, and non-interactive cursor. |
| **Unavailable** | Explicit state copy (e.g., sold-out / unavailable variant label) rather than color alone; unavailable swatches or fits remain clearly labeled. |
| **Loading** | Reserve image dimensions via `aspect-ratio` to prevent CLS. Native links (Hero CTA, `VIEW DETAILS →`) have no custom interim spinner; async actions (newsletter, cart updates, future filters) use the shared `.spinner` recipe from `tailwind/tailwind.animates.css`. |
| **Error** | Use `scheme-1-error-background` (`#FEF2F2`) and `scheme-1-error-foreground` (`#991B1B`) with clear, actionable copy adjacent to the responsible field or control. |
| **Success** | Use `scheme-1-success-background` (`#ECFDF5`) and `scheme-1-success-foreground` (`#065F46`) with concise confirmation copy adjacent to the responsible form or control. |
| **Empty** | Public storefront never shows merchant-facing setup copy. Sections without required data hide cleanly on the storefront and render neutral selectable placeholders only in `request.design_mode`. Missing optional fields (subtitles, descriptions, links) omit cleanly without empty gaps. |

## Motion

Motion follows `docs/references/architecture/motion-architecture.md`:

- **First-viewport visibility:** Hero title, descriptor, body, CTA, and portrait render fully visible on initial HTML/CSS paint without waiting for JavaScript or animation completion.
- **Static architectural chrome:** The left ruler, page-frame rails, section rules, crosshairs, Hero ring, cobalt arcs, and dimension lines are static.
- **Control and state transitions:** Use CSS motion tokens (`--motion-duration-fast`, `--motion-duration-base`, `--motion-ease-enter`, `--motion-ease-exit`) in `tailwind/tailwind.animates.css` or scoped component CSS for hover, focus, active, fit-switch feedback, and mobile drawer open/close. Prefer `opacity` and `transform`; never animate layout properties.
- **GSAP boundary:** No GSAP or ScrollTrigger choreography is specified in v0. Adding scroll-driven or narrative motion requires an explicit classification and approval.
- **Reduced motion:** Under `prefers-reduced-motion: reduce`, replace transitions with immediate state changes while preserving all interactive visibility and `x-show` states.

## Accessibility

- **Keyboard & reading order:** Logical DOM order matches visual reading order (`Header` → `Hero` copy before portrait → `02` → `03` → `04` → `Service strip` → `05` → `Footer`). Skip link precedes the Header.
- **Touch targets:** Target `48×48` CSS px on primary controls (Header utilities, Hero CTA, fit toggles, card actions, newsletter submit), exceeding the WCAG 2.2 SC 2.5.8 `24×24` CSS px floor (cited from `docs/references/style-system/design-to-delivery.md`, verified 2026-11-04).
- **Contrast:** Ordinary text (`< 24px` regular / `< 18.5px` bold) meets `>= 4.5:1`; large text (`>= 24px` regular / `>= 18.5px` bold), essential icons, and control borders meet `>= 3:1` against their actual rendered surface — including mono captions over Section 03 macro photos and text over the Section 05 ambient wash.
- **Decorative isolation:** Left ruler, hairline grids, crosshairs, Hero arcs, decorative dashes, and Endorsement corner pins carry `aria-hidden="true"` and stay out of accessible names and tab order.
- **Non-hover & no-JS resilience:** No content or action depends on hover (`can-hover` is visual enhancement only). Navigation, Hero CTA, product links, and core content remain usable with JavaScript disabled, at `200%` text zoom, and with `prefers-reduced-motion: reduce`.

## Do's and Don'ts

- **Do** keep every structural line (page frame, section rules, crosshairs, overhangs, cobalt dimension lines, Hero arcs) owned by the enclosing section frame, never attached to content blocks.
- **Do** keep cobalt (`#2320ED`) sparse and purposeful: selected states, dimension callouts, Hero arcs, section slashes, and actionable links.
- **Do** keep all copy, labels, and schema strings in locale keys, and keep live text live (never bake headings, specs, or CTAs into raster images).
- **Do** hide unconfigured sections on the public storefront and restrict neutral placeholders to `request.design_mode`.
- **Don't** render merchant-facing setup copy (such as `"OPTICIAN ENDORSEMENT PENDING."` or `"Add a verified ... in Theme Editor."`) on the public storefront.
- **Don't** invent brand hex values, font files, or commerce features beyond the decisions in Commerce capabilities, and never render sample ratings, prices or try-on claims without real data.
- **Don't** apply rounded corners to standard buttons, inputs, or product cards; preserve square geometry outside the circular Hero/swatch/badge shapes and the isolated Endorsement panel.
- **Don't** bypass the settings-to-token chain with raw hex values or literal typography sizes in section stylesheets.

## Gaps and open decisions

The following gaps are intentionally left open for user decision and the subsequent mapping step:

1. **Typography / Shopify font library verification (mapping):** Confirm whether Shopify's font library supplies `Inter` (including a `300` light italic face for the Hero descriptor and Endorsement quote), a bold italic wordmark face, and a clean monospace face (`--font-mono-family`), and whether `unloaded-font-weight` should be extended for light italic.
2. **Generic block style extensions (mapping / block batch):** Extending `blocks/heading.liquid` (`tier` / italic / numbered-header style), `blocks/text.liquid` (`style`: `body`, `lede`, `mono`, `small`), and `blocks/button.liquid` (`style`: `outline`, `accent`, `link-arrow`) as theme-local extensions.
3. **Decided 2026-11-29 — Endorsement panel:** keep the frosted surface, the soft blue-violet corner wash and the four corner pins as the page's single soft editorial contrast. All three are CSS decoration (`aria-hidden`), never baked into the image, and text over the wash meets `>= 4.5:1`.
4. **Decided 2026-11-29 — Numbering and capitals:** section numbers `02 /` to `05 /` stay, as section settings that hide when cleared; Hero has no `01 /`. Copy is authored in sentence case. Uppercase comes from CSS `text-transform` on short label roles only (kicker, mono notes, control labels, section titles, lede); body paragraphs are never transformed.
5. **Commerce capabilities:** directions decided 2026-11-29 (see Commerce capabilities); swatches, newsletter and cart badge are confirmed in their component batches after the browser result.
6. **Non-homepage designs:** Product, Collection, Cart, Search, and editorial page layouts await their own design input.
7. **Live storefront baseline:** each rebuild batch captures its section at 375, 768, 1024 and 1440 before its first edit, which serves as the comparison baseline.
