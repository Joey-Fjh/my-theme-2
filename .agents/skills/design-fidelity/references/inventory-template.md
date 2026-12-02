# Detail inventory — <batch> <section>

Design input: `<path>` (<width>×<height> canvas). Section frame on the canvas: `[x0, y0, x1, y1]`. Compare width: <width> CSS px (scale = live frame width / design frame width).

Confirmed by the user on <date>.

Part is one of **design**, **setting**, **content / data** or **noise** ([Four parts of fidelity](../SKILL.md#four-parts-of-fidelity)).

| # | Detail | Design position / size (design px) | Part | Evidence at acceptance |
| --- | --- | --- | --- | --- |
| 1 | <e.g. outer ring overshoots both rules> | <e.g. ring 896 across, centre (1107, 522), 17 px past each rule> | design | <overlay region, measured delta> |
| 2 | <e.g. section background tint> | <whole frame> | setting | <colour scheme setting; default and changed value in the editor> |
| 3 | <e.g. card images> | <four cards, 300×375 each> | content / data | <masked; bound to the collection image; empty and filled states> |
| 4 | <e.g. smeared glyph in the AI image> | <e.g. 40×12 at (812, 1310)> | noise | <none needed> |
| 5 | | | | |

## Unmatched

| # | Why it cannot match | Decided by |
| --- | --- | --- |
| | <platform limit, missing font weight, content not yet available> | <user / date> |
