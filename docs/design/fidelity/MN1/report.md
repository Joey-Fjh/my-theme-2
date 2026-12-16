# Fidelity report — MN1

Generated 2026-12-16T17:38:36.061Z from `docs/design/fidelity/MN1/spec.json` against `docs/design/inputs/menu-desktop.png` at http://127.0.0.1:9292/.

Spec hash `08186c3fdbd142e13dcab04615cb5838d06c68509c04bdab9d04bd43e3baba03`. Design image hash `081e35b3d137fa7e5b2025f55da551d2d956c39640709ef218a9b741904a9a6a`.

| Width | Mode | Diff ratio | Frame (CSS px) | Horizontal overflow |
| --- | --- | --- | --- | --- |
| 1440 | compare | 0.0627 | 1333×821 | no |
| 1280 | capture | — | 1173×746 | no |
| 1024 | capture | — | 917×787 | no |

## Measured against the design at 1440

| Element | Δx | Δy | Δwidth | Δheight |
| --- | --- | --- | --- | --- |
| label | 0.9 | 0 | -13.4 | 1.1 |
| active row | 1 | 0 | -0.6 | 0 |
| list column | 1 | 0 | -0.4 | 299.3 |
| view all | 1 | 0.1 | -0.6 | -0.4 |
| heading | 0.4 | 0 | 37.9 | 4.7 |
| explore all | 4.5 | -0.2 | -5.1 | 2.1 |
| first card image | 0.5 | 1 | -0.6 | -0.1 |
| promo | -0.6 | 0 | -0.4 | 299.3 |
| promo heading | -1.1 | 0 | -9.1 | 4.3 |
| promo button | -0.3 | 7.1 | 0.2 | 0 |

## Open steps

- 1440px: open[0] click `.header__nav details[data-deep="1"] > summary` (waitFor `.mega-menu`)
- 1280px: open[0] click `.header__nav details[data-deep="1"] > summary` (waitFor `.mega-menu`)
- 1024px: open[0] click `.header__nav details[data-deep="1"] > summary` (waitFor `.mega-menu`)

The diff ratio is evidence, not a verdict: an AI or raster design differs from live rendering in fonts and antialiasing. Judge the overlays item by item against the inventory, and list what could not be matched.
