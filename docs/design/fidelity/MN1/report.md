# Fidelity report — MN1

Generated 2026-12-24T07:54:03.443Z from `docs/design/fidelity/MN1/spec.json` against `docs/design/inputs/menu-desktop.png` at http://127.0.0.1:9292/.

Spec hash `08186c3fdbd142e13dcab04615cb5838d06c68509c04bdab9d04bd43e3baba03`. Design image hash `081e35b3d137fa7e5b2025f55da551d2d956c39640709ef218a9b741904a9a6a`.

| Width | Mode | Diff ratio | Frame (CSS px) | Horizontal overflow |
| --- | --- | --- | --- | --- |
| 1440 | compare | 0.0643 | 1333×805 | no |
| 1280 | capture | — | 1173×731 | no |
| 1024 | capture | — | 917×762 | no |

## Measured against the design at 1440

| Element | Δx | Δy | Δwidth | Δheight |
| --- | --- | --- | --- | --- |
| label | 6.7 | -2 | -13.4 | 1.1 |
| active row | 5.8 | 1.5 | -5.5 | 0 |
| list column | 5.8 | 0.9 | -5.3 | 281.7 |
| view all | 9 | 11.6 | -13.5 | -0.4 |
| heading | 2.4 | -1.3 | 35.9 | 4.7 |
| explore all | 2.8 | -1.5 | -7.1 | 2.1 |
| first card image | 3 | -4.8 | -3.1 | -3.4 |
| promo | -0.6 | 0 | -0.4 | 283.8 |
| promo heading | -1 | 0 | -8.1 | 4.3 |
| promo button | -0.2 | 2.1 | 0.2 | 0 |

## Open steps

- 1440px: open[0] click `.header__nav details[data-deep="1"] > summary` (waitFor `.mega-menu`)
- 1280px: open[0] click `.header__nav details[data-deep="1"] > summary` (waitFor `.mega-menu`)
- 1024px: open[0] click `.header__nav details[data-deep="1"] > summary` (waitFor `.mega-menu`)

The diff ratio is evidence, not a verdict: an AI or raster design differs from live rendering in fonts and antialiasing. Judge the overlays item by item against the inventory, and list what could not be matched.
