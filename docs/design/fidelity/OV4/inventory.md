# Detail inventory — OV4 Newsletter popup

Design input: `docs/design/inputs/overlay/subscription-overlay.png` (1448×1086 canvas). Compared frame: the modal panel `[353, 216, 1096, 842]` (743 × 626 design px). Compare width: 1440 CSS px (scale about 0.994). 768 and 375 are captured as direction (no mobile design; mobile layout decided by the user, 2026-12-15).

The page behind the modal (header, homepage Hero) is not compared.

Positions are design pixels, measured by script on the canvas (ink: mean RGB below 130; lines: below 150–200; cobalt: blue above 150 with red below 90). Boxes are `[x0, y0, x1, y1]`. Rows marked approximate come from low-contrast or faded edges.

Confirmed by the user on: 2026-12-15 (at OV4 authorization).

## Split

- **Design:** panel geometry, the four corner crosshairs, the close icon, the kicker and its dash, the two-line title (heavy italic wordmark, light italic second line), the copy, the image region on the right with the cobalt arc, the email field with the cobalt submit button, the consent checkbox row, the four benefit items with their short vertical dividers.
- **Settings (section settings and blocks in `sections/overlay-group.json`):** enable switch (default off), test mode (always open in the theme editor only), delay, days before showing again, kicker, title (blank falls back to the shop name), subtitle, copy, image, colour scheme, and up to four benefit blocks (icon select and label). The design's copy and four benefits are the group defaults.
- **Store data:** none. The shop name appears in the consent line.
- **Noise:** the rounded panel corners, the soft image fade into the paper, the reflections on the frame.

Accepted against `report.md` (fidelity run 2026-12-15, diff ratio 0.0884 at 1440 after correction 1, taken against the final source files; positions below measured by script on `w1440-design.jpg` and `w1440-live.jpg`, 739 × 623 comparison px).

### Desktop (fidelity target at 1440)

| #   | Detail                                                                                 | Design position / size (design px)                                                                    | Intended or noise                                                                                 | Evidence at acceptance |
| --- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------- |
| 1   | Panel: centred modal, paper background, dimmed page behind                             | `[353, 216, 1096, 842]`                                                                               | intended (scrim from `ui-dialog`)                                                                 | Frame 739 × 623.66 CSS px (`report.json`; design 743 × 626 at scale 0.9946); overlay edges coincide; diff 0.0884 |
| 2   | Corner crosshairs at all four corners, inset about 20 px                               | TL `[372, 230, 394, 251]`, TR `[1057, 230, 1078, 251]`, BL about `(383, 818)`, BR about `(1068, 818)` | intended                                                                                          | Overlay: all four crosshairs coincide |
| 3   | Close icon at the top right                                                            | `[1023, 258, 1041, 276]`                                                                              | intended (44 × 44 target)                                                                         | 44 × 44 target centred on the icon (Δx −13.4 + 26.1/2, Δy −13.3 + 26.1/2: under 0.5 px) |
| 4   | Kicker `STAY IN FOCUS`, mono, tracked                                                  | `[410, 266, 568, 281]`                                                                                | intended                                                                                          | Δx −1.2, Δy 0.3, Δw 2.6 |
| 5   | Short dash under the kicker                                                            | `[408, 306, 445, 308]`                                                                                | intended                                                                                          | Overlay: dash coincides |
| 6   | Title line 1 `AXIS / LAYR`, heavy italic (shop name fallback)                          | `[406, 341, 701, 383]`                                                                                | intended; text is a setting                                                                       | Title box Δx 0.3, Δy 0.2, Δw −15.3 (glyph widths, font residue) |
| 7   | Title line 2 `JOIN OUR LIST`, light italic                                             | `[405, 410, 685, 441]`                                                                                | intended; text is a setting                                                                       | Same title box Δh 0.3; overlay baseline coincides |
| 8   | Copy, three lines, sans                                                                | `[409, 466, 690, 542]`                                                                                | intended; text is a setting                                                                       | Δx −0.2; line pitch 27.9 px matches; overlay lines coincide (box Δy −5.9 / Δh 8.2 is leading, not ink) |
| 9   | Image region at the right, fading into the paper, behind the title's right edge        | about `[700, 216, 1096, 575]` (approximate)                                                           | intended; image is a setting                                                                      | Unmatched (see below); region masked |
| 10  | Cobalt arc over the image's upper left                                                 | `[715, 273, 942, 432]`                                                                                | intended                                                                                          | Script on cobalt pixels, design vs live: left extent x 360 vs 360, lower endpoint y 214 vs 214, right extent x 584 vs 583, top y 57 vs 57 |
| 11  | Email field with a hairline border, placeholder `Enter your email`                     | field `[409, 579, 950, 633]`, text `[435, 597, 592, 615]`                                             | intended                                                                                          | Δx −0.2, Δy −0.5, Δw 1.4, Δh 0.3 |
| 12  | Submit button: cobalt fill, white `→`, joined to the field                             | `[946, 580, 1039, 633]`                                                                               | intended                                                                                          | Δx 0.7, Δy −1.5, Δw 0.5, Δh 1.3 |
| 13  | Consent checkbox, square outline                                                       | `[410, 652, 431, 672]`                                                                                | intended (44 × 44 target through the label)                                                       | Overlay: box coincides; label 44 px tall, centre Δy −0.7 |
| 14  | Consent text `I agree to receive marketing emails from AXIS / LAYR.`, shop name italic | `[453, 654, 907, 671]`                                                                                | intended                                                                                          | Consent Δx −1.2; shop name is store data (italic) |
| 15  | Four benefit items: line icon over a two-line mono label, centred                      | `[437, 714, 518, 789]`, `[605, 705, 688, 789]`, `[770, 705, 858, 789]`, `[946, 705, 1018, 789]`       | intended; icons and labels are blocks                                                             | Benefits Δx −0.2, Δy −0.9, Δw 5.4 (row widened 4 px to the right); icon centres by script x 121 / 288.5 / 455 / 623 (design) vs 122.5 / 290 / 456.5 / 623.5 (live); first benefit centre Δx −0.8 from `report.json` |
| 16  | Short vertical dividers between benefits                                               | x `561`, `729`, `897`; y `712`–`793`                                                                  | intended                                                                                          | Script on dark columns in the benefit band: x 207 / 373.5 / 541 (design) vs 207 / 374 / 541 (live) |
| 17  | Benefit icons: glasses, Rx, box, gift                                                  | inside row 15                                                                                         | intended; glasses, Rx and box reuse `icon-eyewear`, `icon-prescription`, `icon-cube`; gift is new | Overlay: icons placed; cube glyph smaller than the design (reused icon) |

### Mobile and tablet (direction; captures `w768-live.jpg` and `w375-live.jpg`)

- Below 64rem the panel is near full width with the viewport margin.
- Below 48rem the image and arc are not shown; kicker, title, copy, form and consent stack in one column; the benefits form a 2 × 2 grid; the panel scrolls inside when taller than the viewport.
- Touch targets: close, submit, the consent label and the email field are at least 44 CSS px tall.

Measured at 375 (Chrome DevTools MCP, mobile emulation): image hidden (`display: none`), benefits 2 × 2, no horizontal overflow, panel scrolls inside at 375 × 480 (scrollHeight 619, clientHeight 468); close 44 × 44, submit 56 × 54, email field 263 × 54, consent label 319 × 44.

## Unmatched

| #   | Why it cannot match                                                                                                                                       | Decided by                    |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| 9   | The image is a merchant setting and is blank in the group defaults; the region is masked in the spec. Only the arc ring renders there.                     | Plan bar (accepted residue)   |
| 3   | The close button shows its focus ring at 1440 because `ui-dialog` focuses it on open and the spec's Shift press sets keyboard modality. Not in the design. | Accessibility rule (keep)     |
| 6–8 | Glyph widths of the title and copy differ from the raster (title about 15 px narrower). Positions and line pitch match.                                    | Plan bar (font residue)       |
