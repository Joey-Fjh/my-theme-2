# Fidelity report — OV2

Generated 2026-12-17T08:51:40.049Z from `docs/design/fidelity/OV2/spec.json` against `docs/design/inputs/overlay/search-overlay.png` at http://127.0.0.1:9292/search?q=shirt&type=product.

Spec hash `a5010dc555a83170405eaf8a79c1f76fc86106b973448db00645abd8e2880082`. Design image hash `4431474b656b0778b137373bf439f2964d9a6252fba72cdac3e328d48328fdd0`.

| Width | Mode | Diff ratio | Frame (CSS px) | Horizontal overflow |
| --- | --- | --- | --- | --- |
| 1440 | compare | 0.0595 | 591×1000 | no |
| 768 | capture | — | 753×1000 | no |
| 375 | capture | — | 360×1000 | no |

## Measured against the design at 1440

| Element | Δx | Δy | Δwidth | Δheight |
| --- | --- | --- | --- | --- |
| title | 0.5 | 0 | 14 | 7.3 |
| close | -12.5 | -13 | 26 | 26 |
| kicker | -1.5 | 0 | 15.6 | 11.4 |
| heading | -0.5 | 11.4 | 14.8 | 8.9 |
| field | 0.5 | 20.3 | 0 | 0 |
| popular label | -1.5 | 20.3 | 30.9 | 12.4 |
| first popular term | -0.5 | 29.5 | -3.1 | 5.4 |
| products label | -0.5 | 27 | 5.4 | 10.4 |
| view all | -12.5 | 15.7 | 15 | 33 |
| first product image | 0.5 | 32.2 | 0.5 | -1.4 |
| first product title | 0 | 32.2 | 78.2 | 8.5 |

## Open steps

- 1440px: open[0] click `.header__search` (waitFor `.search-drawer__product`)
- 768px: open[0] click `.header__search` (waitFor `.search-drawer__product`)
- 375px: open[0] click `.header__search` (waitFor `.search-drawer__product`)

The diff ratio is evidence, not a verdict: an AI or raster design differs from live rendering in fonts and antialiasing. Judge the overlays item by item against the inventory, and list what could not be matched.
