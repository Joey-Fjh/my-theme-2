# Detail inventory — FT1 Footer

Design input: `docs/design/inputs/home-desktop.png` (1642×3832 canvas). Compared frame: the footer content column, `[136, 3546, 1613, 3832]`, from the top rule to the canvas bottom, padded 24 px sideways for the rule overhangs. Compare width: 1440 CSS px (scale about 0.88).

Mobile direction, not a pixel target: the footer part of `docs/design/inputs/home-mobile/05.png`, with the fixes listed under Mobile direction.

Positions are design pixels, measured by script on the canvas (luminance scan; text ink below 110, lines below 240). Boxes are `[x0, y0, x1, y1]`.

Confirmed by the user on: 2026-12-02.

## Desktop (fidelity target at 1440)

| # | Detail | Design position / size (design px) | Intended or noise | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | Top rule, one hairline shared with 05 (05 draws none); overhangs the frame lines on both ends | `y 3546–3547`, `x 121–1629` | intended | Matched (`w1440-overlay.jpg`): Δx −0.5, Δy 0, Δw 0, Δh 0.1 |
| 2 | Short vertical tick above the top rule's left end, on the frame line | `x 135–136`, `y 3541–3547` | intended | Matched (`w1440-overlay.jpg`): Δx −0.1, Δy 0, Δw 0.1, Δh 0.1 |
| 3 | No frame side lines through the footer | `x 135`, `x 1617` empty, `y 3550–3832` | intended | Matched (`w1440-live.jpg`, `w1440-overlay.jpg`): no vertical rails in footer |
| 4 | Five-column upper band: brand, SHOP, ABOUT, SUPPORT, newsletter; column starts at `x 137 / 505 / 715 / 955 / 1220` | as listed | intended | Matched (`report.md`): column starts Δx −0.9 / 0 / −0.1 / −0.1 / 0 |
| 5 | Wordmark `AXIS / LAYR`: regular upright sans, open tracking | `[137, 3587, 367, 3615]` (cap height about 28) | intended | Matched (`w1440-overlay.jpg`): ink w 208 vs 208 px, h 26 vs 26 px, dark 809 vs 1257 (Inter 400 regular; 500/600 not loaded); box Δx −0.9, Δy −3 (Δw +7.2 / Δh +8.7 from CSS box metrics) |
| 6 | Tagline: mono uppercase, two lines, ink | `[137, 3653, 364, 3687]` | intended | Matched (`w1440-overlay.jpg`): Roboto Mono 400; ink y0 96 vs 96 px, w 206 vs 206 px, line h 11/11 vs 11/11 px, pitch 22 vs 21 px, dark 590 vs 779 (closer than 700's 1142); box Δx −0.9 (Δy −5.6 / Δh +11.4 from CSS line-box half-leading) |
| 7 | Short ink dash below the tagline | `[137, 3717, 163, 3718]` (26 × 2) | intended | Matched (`w1440-overlay.jpg`): Δx −0.9, Δy −0.1, Δw 0.5, Δh 0.6 |
| 8 | Column headings: bold uppercase sans, ink, top-aligned with the newsletter heading | SHOP `[505, 3575, 551, 3587]`, ABOUT `[715, 3575, 774, 3587]`, SUPPORT `[955, 3575, 1034, 3587]` | intended | Matched (`w1440-overlay.jpg`): box Δx 0/−0.1/−0.1, Δy −1.2, Δw 2.2/2.2/2.8 (Δh +5.9 line-box); ink h 11 vs 12 px, w 42/54/72 vs 42/54/72 px |
| 9 | Links: regular sans, ink (not muted), five per column, pitch about 27 | first link from `y 3611`, last ends `y 3735` | intended (the labels come from menus) | Matched in typography & pitch (`w1440-live.jpg`): ink y0 59 vs 59 px, descender h 14 vs 15 px, non-descender h 11 vs 11–12 px, pitch 24.5 vs 24.5 px; labels/count from `main-menu` (3 items, Unmatched) |
| 10 | Newsletter heading `STAY IN FOCUS`: same style as the column headings | `[1222, 3575, 1358, 3587]` | intended | Matched (`w1440-overlay.jpg`): box Δx −1.8, Δy −1.2, Δw 0.8 (Δh +5.9 line-box); ink h 11 vs 12 px, w 122 vs 123 px |
| 11 | Newsletter copy: regular sans, ink, two lines | `[1222, 3604, 1579, 3645]` | intended | Matched in box & line pitch (`w1440-overlay.jpg`): box Δx −1.8, Δy −1.6, Δw 2.8 (Δh +5.1 line-box); ink w 314 vs 321 px Unmatched (AI raster font metrics; body copy stays on body system, user 2026-12-02) |
| 12 | Email input: square corners, 1 px light grey border (about `#C0C0C2`) on paper, placeholder in regular sans | `[1220, 3668, 1551, 3724]` (331 × 56) | intended | Matched (`w1440-overlay.jpg`): Δx 0, Δy 1.7, Δw 0, Δh 0 |
| 13 | Submit: square, solid cobalt (about `#0D16FF`, token `#2320ED`), white right arrow, flush against the input | `[1551, 3668, 1613, 3724]` (62 × 56) | intended | Matched button box (`w1440-overlay.jpg`): Δx 0, Δy 1.7, Δw 0, Δh 0 (`56×50.5 px` ≥ 48×48 px target); arrow ink width 16 vs 17 px; arrow height/head shape (`16×5` vs `17×13`, `icon-arrow-right.svg` 28:12 ratio) Unmatched |
| 14 | Lower rule between the bands, inset to the content column (no overhang) | `y 3760–3761`, `x 136–1613` | intended | Matched (`w1440-overlay.jpg`): Δx 0, Δy −0.1, Δw 0, Δh 0.1 |
| 15 | Copyright: mono uppercase, ink, left | `[137, 3788, 462, 3798]` | intended (the year follows the current date) | Matched (`w1440-overlay.jpg`): box Δx −0.9, Δy −0.9, Δw 0.3 (Δh +4 line-box); ink y0 219 vs 219 px, h 9 vs 9 px, dark 362 vs 340 (current year & dev store name accepted residue) |
| 16 | Legal links `TERMS`, `PRIVACY`, `COOKIES`, `ACCESSIBILITY`: mono uppercase, ink, evenly spaced | `[980, 3788, 1386, 3798]` | intended (labels come from the legal menu or shop policies) | Unmatched in count/position (dev store has 1 policy `PRIVACY POLICY` vs 4 design links; masked & accepted residue; mono ink style matched) |
| 17 | Short vertical hairline between legal and socials | `x 1433`, `y 3779–3808` | intended | Height/y matched (`Δy 0.7, Δw 0.1, Δh −0.2`); `Δx +43.5` shifted right by omitted LinkedIn icon (Unmatched) |
| 18 | Three social icons, solid ink, about 24 high; the last one's right edge on the content edge | `[1481, 3781, 1612, 3805]` | intended; the LinkedIn slot is not built (user, 2026-12-02) | Instagram ink `23×23` (design `22×23`) & YouTube ink `25×17` (design `25×18`) right-aligned to content edge; box `Δy 0.4, Δh 1.3`; `Δx +43.1, Δw −42.2` from omitted LinkedIn icon (Unmatched) |
| 19 | Letterform defects in links and copy (`Sunglosses`, `Bostsollors`) | link text | noise (AI rendering) | Unmatched (AI rendering noise) |
| 20 | Ruler on the left page edge | `x 0–70` | not footer: owned by `snippets/page-rail.liquid` | Outside footer scope (`snippets/page-rail.liquid`) |

## Mobile direction (`home-mobile/05.png`, footer part)

- Follow: brand top left; SHOP, ABOUT and SUPPORT as an accordion beside or below it (chevron right, hairline under each row); newsletter full width with the email input and cobalt submit in one row; utility bar below rule in DOM order.
- Decided at checkpoint 2 and review 1 (user, 2026-12-02): brand and accordion sit side by side at 375 (`w375-live.jpg`, `328×473`, no overflow); wordmark stays upright regular; input and submit stay square; accordion rows are `48 px` tall; utility bar follows DOM order (copyright and selectors, then legal links, then socials) with no CSS reordering.

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| 5, 6, 8, 10, 11, 15 | CSS line-box height deltas (`Δh +4` to `+11.4 px`, tagline `Δy −5.6 px` from CSS line-height half-leading, wordmark box `Δw +7.2` from trailing letter-spacing) vs raster glyph ink boxes; ink heights, widths and baselines match within ±1 px, except the item 11 ink width (see its own row: user decision). Wordmark stroke weight uses loaded Inter 400 (`500`/`600` not loaded). | Plan bar / ink scan |
| 9 | Link labels and item count come from menus (`main-menu` has 3 links vs 5 in design); typography and `24.5 px` pitch match. | Plan bar |
| 11 | Newsletter copy ink width (`314` vs `321 px`) differs due to AI raster font metrics; body copy stays on the theme body system without extra tracking. | User (2026-12-02) |
| 13 | Submit arrow height and head shape (`16×5 px` vs `17×13 px`) follow the existing `assets/icon-arrow-right.svg` (`28:12` ratio); ink width matches within ±1 px. | Review 1 decision |
| 16 | Legal links come from the single store policy (`PRIVACY POLICY`) on the dev store rather than 4 design links (`Δx +309.8, Δw −265.9`). | Plan bar |
| 17, 18 | The LinkedIn icon is not built (theme has no LinkedIn social setting), narrowing `.footer__social` by `42.2 px` and shifting `.footer__social` (`Δx +43.1`) and `.footer__social-divider` (`Δx +43.5`) right while keeping the last icon on the content edge. | User (2026-12-02) |
| 19 | Letterform defects are AI rendering noise. | Plan bar |
