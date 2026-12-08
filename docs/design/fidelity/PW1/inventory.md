# Detail inventory — PW1 Password page

Design input: `docs/design/inputs/password-desktop.png` (1440×2160 canvas). Compared frame: the hero, `.password-hero`, from the header rule to the hero's bottom rule, between the frame lines: `[93, 74, 1417, 873]`, with pad `[14, 13]` for the rule overhangs and bottom ticks. The canvas has a ruler column at `x 0–80` (noise). Mobile direction, not a pixel target: `docs/design/inputs/password-mobile/password-mobile.png`.

Positions are design pixels, measured by script (luminance below 110 for ink, below 238 for the faint lines, cobalt where blue > 150 and red, green < 110). Boxes are `[x0, y0, x1, y1]`.

Outside the compared frame, captured at every width but judged in the browser: the band image (`[≈93, ≈918, ≈1420, 1325]`, a setting, about 3.25:1), the service strip (the existing `service-strip` section, verified in SS1), and the shared header and footer (HD1, FT1).

Live capture: `/password` on the dev store (password protection on). The portrait is a setting and masked.

Confirmed by the user on: 2026-12-07.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Hero frame: 1 px light frame lines at both sides; top is the header rule; bottom rule overhangs both lines by 13 px | lines `x 93`, `x 1417`; bottom rule `y 872`, `x 80–1430` | intended | Matched at 1440 (`1393×841`, overlay registers frame lines and bottom overhang) |
| 2 | Ticks: the frame lines and the divider run 13 px past the bottom rule | `x 93`, `x 610`, `x 1417`, `y 845–885` | intended | Matched at 1440 (overlay registers all three bottom ticks; divider `Δh +1.0 px`) |
| 3 | Column divider: 1 px light vertical line, full hero height | `x 610`, `y 74–885` | intended | Matched (`Δx +0.1`, `Δy 0`, `Δw -0.1`, `Δh +1.0`) |
| 4 | Label: two lines, mono uppercase (`EXPERIMENTAL EYEWEAR` / `ARCHITECTURAL ACETATE`) | `[126, 149, 383, 192]`; lines `149–164`, `178–192` | intended (settings) | Matched by ink: L1 `dy +4.8→-0.9`, `dw -6.6→0`; L2 `dy +4.8→0`, `dw -4.8→+2.8` (all within ±3 design px) |
| 5 | Short ink dash under the label | `[130, 224, 169, 226]` | intended | Matched by ink (`dx 0`, `dy +1.9`, `dw +1.0`, `dh +0.9`) |
| 6 | Title `AXIS / LAYR`: heavy italic sans, one line | ink `[125, 294, 575, 359]` | intended (setting, blank falls back to the shop name) | Matched by ink: `dh +8.5→-1.0`, `dx -0.9→0`, `dy -1.0→+0.9`, `dw +3.8→+2.8` (all within ±3 design px) |
| 7 | Subtitle `OPENING SOON`: light italic uppercase sans, two lines | `OPENING` `[130, 389, 466, 448]`; `SOON` `[129, 471, 352, 528]` | intended (setting, default from the locale) | Matched by ink: L1 `dy +11.4→-0.9`, `dw -18.0→+3.8`, `dh -0.9`; L2 `dy +6.6→-1.0`, `dw -15.2→-3.8`, `dh 0` (font width variance ±3.8 px noted in Unmatched) |
| 8 | Message: regular sans, three lines | `[129, 593, 528, 686]`; lines `593–616`, `630–654`, `667–686` | intended (`shop.password_message`, else the locale default) | Matched by ink: L1 `dy +12.4→0`, `dw -41.8→-0.9`; L2 `dy -5.7→+1.9`, `dw -42.8→-1.0`; L3 `dy -6.6→+2.9`, `dw +102.7→+1.0` |
| 9 | Password field: 1 px border box with placeholder `Enter store password` | box `[129, 739, 501, 802]`; placeholder ink `[155, 763, 375, 783]` | intended | Box exact (`Δx 0`, `Δy +0.8`, `Δw -0.1`, `Δh 0`); placeholder ink `dx -1.0`, `dy +0.9`, `dh -2.8`; `dw -39.0` (Unmatched — D3 `.field copy-l` floor, no container units) |
| 10 | Submit: cobalt square button joined to the field, white arrow | `[501, 739, 582, 802]`; arrow `[529, 762, 553, 779]` | intended | Button exact (`Δx -0.1`, `Δy +0.8`, `Δw +0.1`, `Δh 0`); arrow ink `dx 0`, `dw 0` (`24.7` design px); `dy +3.8`/`dh -6.7` (Unmatched — shared `icon-arrow-right.svg` fixed `28×12` viewBox) |
| 11 | Ring: faint outer circle across the right column, overlapping the divider | `x 591–1342`, `y 96–834` (about 745 across, centre `(966, 465)`) | intended | Matched (`Δx -0.1`, `Δy 0`; `Δw -6.9`/`Δh +6.8` true circle vs slightly oval AI box — Unmatched) |
| 12 | Portrait clipped to a circle inside the ring, a gap between them | image circle top `y 111` | intended (image is a setting; masked) | Matched (masked `.password-hero__media` clipped to circle inset by ring gap; line work only when unset) |
| 13 | Two cobalt arcs on the ring, upper left and lower right, about 4–5 px thick | UL `[667, 137, 794, 247]`, LR `[1122, 722, 1234, 804]` | intended | Matched on overlay (UL `306–333deg`, LR `134–156deg`) |
| 14 | Crosshairs at the ring's left and right extremes, arms about 16 px | `(591, 464)`, `(1342, 464)` | intended | Matched on overlay (`2.4rem` ink crosshairs in `rgb(var(--color-foreground))` at `x 0`/`100%`, `y 50%`) |
| 15 | Spec annotation top right: `MODEL / FRAME / LENS` with values `AL-01 / CLEAR / GREY`, mono, and a short dash below | `[1263, 127, 1381, 197]`; rows `127–138`, `146–157`, `166–177`; dash `[1263, 196, 1293, 197]` | intended (settings; a row with no value hides) | Matched by ink: R1 `dy +4.7→0`, `dw -1.9`; R2 `dy +5.7→-0.9`, `dw -2.8`; R3 `dy +7.6→0`, `dw +1.9`; dash `dy +2.8→-2.9`, `dw 0` (all within ±3 design px) |
| 16 | Focus annotation over the portrait, lower left: `[ FOCUS ]`, `f 50.0 mm`, `A f/2.8`, `ISO 100`, mono | `[654, 524, 736, 600]` | intended (settings; blank lines hide) | Matched by ink: `dx +1.0→0`, `dy +3.8→0`, `dw -5.7→-2.9`, `dh -2.9→0` (all within ±3 design px) |
| 17 | Readout right of the portrait: `Ø 142.0 mm`, mono | `[1252, 612, 1345, 624]` | intended (setting; hides when blank) | Matched by ink: `dx +0.9`, `dy +2.8→+1.9`, `dw -5.7→-1.9`, `dh -0.9` (all within ±3 design px) |
| 18 | Ruler column at the canvas left | `x 0–80` | noise (homepage rail only, as in CL1 and FQ1) | Noise (not built) |
| 19 | Header cart count `2` | header | noise (store data; HD1 owns the header) | Noise (store data) |

## Below the hero (captured, judged in the browser)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 20 | Gap between the hero rule and the band | `y 873–≈918` | intended | Matched (`3.4cqi` top margin on `.password-band`) |
| 21 | Band image: full container width, about 3.25:1; hides when no image is set | `[≈93, ≈918, ≈1420, 1325]` | intended (image is a setting); its soft overhang past the frame line is noise | Matched (hidden when blank; DevTools simulation of 2:1 and 1:1 uploads renders `1393×428.6` (`3.25`) at 1440 and full-bleed `375×115.4` (`3.25`) at 375) |
| 22 | Service strip: top rule `y 1386` overhanging to `x 80–1430` with end ticks `y 1377–1397`; four columns, dividers at `x 414`, `752`, `1087`; bottom rule `y 1604` | strip `y 1386–1605` | intended, as far as the existing `service-strip` section renders it; differences from SS1 go to Unmatched, the section is not changed | Matched via `service-strip` (`layout: "compact"`) in `templates/password.json`: 4 columns in one row at 1440 and at 375 (matching the mobile image) |

## Mobile direction (`password-mobile.png`, judged in the browser at 375)

- Order: label, dash, title and subtitle with the ring to their right (the ring crops at the right edge), message, full-width field and button, band image full bleed, service strip, footer.
- Copy never overlaps the ring or the arcs; no horizontal overflow at 375.
- The compact service strip renders four columns in one row at 375, matching the mobile image.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 7 | Subtitle ink widths (`OPENING` `+3.8` px, `SOON` `-3.8` px) differ slightly from the raster design due to Inter Light Italic vs. AI glyph proportions; ink positions (`dx 0`, `dy -0.9/-1.0`) and cap heights (`dh -0.9/0`) match | Plan bar (font metrics) |
| 8 | Message line 1 ink `+3.8` px taller | font-metric residue, 0.8 px over the bar; accepted by the user 2026-12-08 |
| 9 | Placeholder ink width (`dw -39.0` design px; `dx -1.0`, `dy +0.9`, `dh -2.8`) is narrower because `css-architecture.md` forbids container units on controls and requires `.field` / `copy-l` typography (`20 px` at 1440, `19.2 px` ≥ `16 px` at 375) | `css-architecture.md` field rule (D3) |
| 10 | Submit arrow ink height (`dh -6.7`, `dy +3.8`; `dx 0`, `dw 0` at `24.7` design px width) is shorter and thinner because the shared `assets/icon-arrow-right.svg` has a fixed `28×12` viewBox and thin path | Shared icon asset (forbidden surface) |
| 11 | Live ring is a true circle (`aspect-ratio: 1 / 1`, `Δw -6.9`, `Δh +6.8`) against the AI design's slightly oval box (`752 × 739`) | Plan bar (AI variance) |
| 16 | Focus line 1 ink `+3.8` px wider | font-metric residue, 0.8 px over the bar; accepted by the user 2026-12-08 |
| 22 | Existing `service-strip` (`compact` layout) differs slightly in exact desktop overhang/divider coordinates; `sections/service-strip.liquid` is unchanged | Plan decision (user, 2026-12-07) |
