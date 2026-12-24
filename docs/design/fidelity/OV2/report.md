# Fidelity report — OV2

Generated 2026-12-24T15:23:59.374Z from `docs/design/fidelity/OV2/spec.json` against `docs/design/inputs/overlay/search-overlay.png` at http://127.0.0.1:9292/search?q=shirt&type=product.

Spec hash `a5010dc555a83170405eaf8a79c1f76fc86106b973448db00645abd8e2880082`. Design image hash `4431474b656b0778b137373bf439f2964d9a6252fba72cdac3e328d48328fdd0`.

| Width | Mode | Diff ratio | Frame (CSS px) | Horizontal overflow |
| --- | --- | --- | --- | --- |
| 1440 | compare | 0.0609 | 591×1000 | no |
| 768 | capture | — | 753×1000 | no |
| 375 | capture | — | 360×1000 | no |

## Measured against the design at 1440

| Element | Δx | Δy | Δwidth | Δheight |
| --- | --- | --- | --- | --- |
| title | 1 | 2 | 12 | 7.3 |
| close | -14 | -11 | 26 | 26 |
| kicker | -1 | -4 | 15.6 | 11.4 |
| heading | 0 | 6.4 | 14.8 | 8.9 |
| field | 1 | 17.3 | -1 | 0 |
| popular label | -1 | 18.3 | 30.9 | 12.4 |
| first popular term | 0 | 27 | -3.1 | 5.4 |
| products label | 0 | 20 | 5.4 | 10.4 |
| view all | -8 | 9.5 | 14 | 33 |
| first product image | 1 | 27.2 | 0.5 | -1.4 |
| first product title | 0.5 | 28.2 | 78.2 | 8.5 |

## Open steps

- 1440px: open[0] click `.header__search` (waitFor `.search-drawer__product`)
- 768px: open[0] click `.header__search` (waitFor `.search-drawer__product`)
- 375px: open[0] click `.header__search` (waitFor `.search-drawer__product`)

The diff ratio is evidence, not a verdict: an AI or raster design differs from live rendering in fonts and antialiasing. Judge the overlays item by item against the inventory, and list what could not be matched.
