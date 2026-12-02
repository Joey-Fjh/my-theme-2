# Detail inventory — OE1 Optician Endorsement (`05 /`)

Design input: `docs/design/inputs/home-desktop.png` (1642×3832 canvas). Compared frame: the panel, `[129, 3099, 1615, 3514]`, 1486 × 415, padded to include the band between the Service strip's bottom rule (`y 3060`) and the footer's top rule (`y 3546`). Compare width: 1440 CSS px (scale about 0.90).

Mobile direction, not a pixel target: the top of `docs/design/inputs/home-mobile/05.png`, with the fixes the user accepted (backlog line, 2026-12-02): portrait stacked above the text below the container threshold, only the in-panel kicker (no outer header), no extra dash under the kicker.

Positions are design pixels, measured by script on the canvas (luminance scan; text ink below 110, lines below 240). Boxes are `[x0, y0, x1, y1]`.

Confirmed by the user on: 2026-12-02.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Top of the band is the Service strip's bottom rule (owned by SS1); 05 draws no top rule | `y 3060` | intended | Matched (`w1440-overlay.jpg`: single top rule owned by SS1, 05 draws no top rule) |
| 2 | Bottom of the band is one rule at the footer junction; 05 and the footer must not double it | `y 3546–3547` | intended; the rule's owner is checked, not rebuilt here | Matched (`w1440-overlay.jpg`: single rule owned by `sections/footer.liquid`, 05 draws no bottom rule) |
| 3 | No frame side lines through the band | `x 135`, `x 1617` empty between `y 3074` and `y 3540` | intended | Matched (`w1440-overlay.jpg`: no side borders on `.endorsement__frame`) |
| 4 | Panel inset in the band: about 38 below the strip rule, 32 above the footer rule; spans the frame width (about 6 past the left frame line) | panel `[129, 3099, 1615, 3514]` | intended | Matched (`report.md`: frame `1333×372` CSS px; `padding_top`/`padding_bottom` default `32px`) |
| 5 | Panel surface: frosted pale grey, darker than paper (luminance about 234–244 against 254), 1 px light border, rounded corners about 16–20, soft elevation below | panel | intended | Matched (`w1440-side.jpg`: `--color-veil`/`--color-surface-muted` gradient, `1px solid var(--color-line)`, `1.8rem` radius, `var(--shadow-md)`) |
| 6 | Four decorative metallic corner pins, about 24–28 across, about 30 in from the panel edges | top-left `[149, 3117, 172, 3141]`, top-right `[1572, 3117, 1600, 3142]`, bottom-left `[147, 3474, 172, 3497]`, bottom-right `[1572, 3474, 1600, 3497]` | intended | Matched (`report.md`: `pin top-left` Δx −1.6 / Δy 1.0, `pin top-right` Δx −0.1 / Δy 1.0, `pin bottom-left` Δx 0.2 / Δy 1.6, `pin bottom-right` Δx −0.1 / Δy 1.6; all `aria-hidden="true"`) |
| 7 | Blue-violet ambient wash, bottom right, soft radial | centre about `(1540, 3410)`, radius about 150 | intended | Matched (`w1440-side.jpg`, `w1440-overlay.jpg`: `.endorsement__panel::before` radial gradient at `95% 80%`, `opacity: 0.32`, CSS-only) |
| 8 | Two columns: portrait left, copy right; split about 32% / 68% (`DESIGN.md` §7) | media `[130, 3100, 604, 3513]`; copy from `x 660` | intended | Matched (`report.md`: `media` Δx 0.1, Δy 0.1, Δw −0.7, Δh −0.2; `kicker` Δx −0.5) |
| 9 | Portrait: monochrome, cover, fills the column's full panel height; the crown meets the top edge; the right side fades into the panel | ink `[147, 3100, 530, 3513]` | intended (store image; injected as a fidelity fill) | Matched on full-height cover (`report.md`: `media` Δh −0.2, panel height locked to copy column before & after decode); crown-to-top framing is controlled by merchant focal point or image framing (in Unmatched, Option A) |
| 10 | Kicker `05 / OPTICIAN ENDORSEMENT`: mono uppercase, one line, aligned with the opening quote mark | `[660, 3139, 939, 3152]` | intended | Matched (`report.md`: `kicker` Δx −0.5, Δy −0.9, Δw +2.8, Δh +2.7; glyphs align on `w1440-overlay.jpg`) |
| 11 | Quote: light italic uppercase sans, two lines, cobalt-free ink; the opening mark hangs left of the text (mark `x 661–678`, text from `x 689`, line 2 from `x 695`); closing mark after `PRECISION.` | block `[661, 3196, 1495, 3294]`; line 1 `y 3196–3232`, line 2 `y 3252–3294` | intended | Matched by glyph scan (`w1440-design.jpg` vs `w1440-live.jpg`): opening mark left edge `x 496 → 496` (Δ0), line 1 `y 130–161 → 133–164` (+3), line 2 & closing mark `y 180–217 → 180–217` (Δ0), `x 527–1241 → 526–1242` (−1/+1); quote-mark glyph size (opening 10×9 vs 16×11, closing ~10 vs 16) and element-box `Δy −4.3` in Unmatched |
| 12 | Body: regular sans, ink, three lines at 1440, aligned with the quote text (not the mark) | `[699, 3324, 1460, 3396]`; line pitch about 26.5 | intended | Matched by glyph scan: 3 lines `y 245 / 268 / 292 → 245 / 268 / 291` (0 / 0 / −1), left edge `x 531 → 531` (Δ0), line 2 right edge `1210 → 1210` (Δ0) |
| 13 | Attribution name: em dash (`x 688–708`, `y 3447–3449`) + mono bold uppercase `DR. ELEANOR PARK, O.D.` | `[688, 3440, 1013, 3458]` | intended | Matched by glyph scan: `y 348–364 → 347–362` (−1/−2), `x 521–810 → 521–809` (0/−1) |
| 14 | Attribution role: mono regular uppercase, smaller, indented under the name text | `[725, 3468, 1063, 3480]` | intended | Matched by glyph scan: `y 374–383 → 372–381` (−2/−2), left edge `x 554 → 554` (Δ0) |
| 15 | Vertical rhythm: kicker → quote 44, quote → body 30, body → name 44, name → role 10 | as measured | intended | Matched (`w1440-overlay.jpg` and glyph row scan: all rows within ±2 px except quote line 1 at +3 px; panel `1333×372` CSS px, `media` Δh −0.2) |
| 16 | Letterform defects (`EYEHEAR`, body glyphs) | copy | noise (AI rendering; real copy comes from settings) | Unmatched (AI noise; clean real copy rendered) |
| 17 | Portrait content (an invented person) | portrait | noise for the build; the store's own image replaces it | Unmatched (invented person; fidelity fill used at 1440, merchant image in store) |

## Mobile direction (`home-mobile/05.png`, top)

- Followed: one rounded frosted panel with the wash; kicker, quote, body and attribution in the same order and styles. Verified in `w375-live.jpg` (`328×570`, `overflow: no`) and `w768-live.jpg` (`721×790`, `overflow: no`).
- Changed by decision: portrait stacked above the copy below the `76rem` container threshold; the outer `05 / OPTICIAN ENDORSEMENT` header is not built; the short dash under the kicker is not built.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 9 | Crown-to-top-edge crop is governed by the merchant's Shopify focal point or image framing (`position` omitted on `snippets/image.liquid`; defaults to `center` when unset). | User (2026-12-02) |
| 11 | Font quote marks are narrower/smaller than the AI raster design (opening 10×9 vs 16×11; closing ~10 wide vs 16); opening left edge and closing right edge align with the design, and whole-line glyphs are within ±3 px. Quote element box (`Δy −4.3`) also includes CSS line-box half-leading above cap-height. | User (2026-12-02) |
| 16 | Letterform defects (`EYEHEAR`, body glyphs) in the raster design are AI rendering noise. | Plan bar / user (2026-12-02) |
| 17 | The design's invented portrait is replaced by merchant imagery; the fidelity tool injects the design crop via `fills`. | Plan bar / user (2026-12-02) |
