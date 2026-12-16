# Fidelity report — OV1

Generated 2026-12-16T17:39:09.529Z from `docs/design/fidelity/OV1/spec.json` against `docs/design/inputs/overlay/cart-overlay.png` at http://127.0.0.1:9292/cart/add?id[]=42213835538506&id[]=42693390663754&return_to=/.

Spec hash `5a3d8981186baaa0cc7432f949c2dd2766ad3dc9b5ea05edc8cb177dd68bb389`. Design image hash `72faf1a7d226c4132cbc342023d087935cd9ab1d6cc82b608130c4e744a3b62a`.

| Width | Mode | Diff ratio | Frame (CSS px) | Horizontal overflow |
| --- | --- | --- | --- | --- |
| 1440 | compare | 0.0486 | 420×1000 | no |
| 768 | capture | — | 753×1000 | no |
| 375 | capture | — | 360×1000 | no |

## Measured against the design at 1440

| Element | Δx | Δy | Δwidth | Δheight |
| --- | --- | --- | --- | --- |
| title | 1 | -0.6 | -18.4 | -0.9 |
| close | -3.4 | -11.5 | 27.5 | 28 |
| progress track | 1.5 | -0.1 | -1.5 | 0 |
| first line image | 1 | 0.1 | -0.1 | -0.1 |
| first line remove | -11.5 | -11.9 | 28.5 | 26 |
| first line stepper | -26.4 | -4 | 27.9 | 10 |
| subtotal label | 0.5 | 0.9 | 12.6 | 2.6 |
| checkout | 1.5 | 0.8 | -1.5 | -0.1 |
| view cart | 1.5 | 0.7 | -1.5 | -0.1 |
| recommendations title | -1 | 1.1 | -5.9 | 2.5 |
| first recommendation add | -1.3 | 9.4 | 0.3 | 6.5 |

## Open steps

- 1440px: open[0] click `.header__cart` (waitFor `.cart-drawer`)
- 768px: open[0] click `.header__cart` (waitFor `.cart-drawer`)
- 375px: open[0] click `.header__cart` (waitFor `.cart-drawer`)

The diff ratio is evidence, not a verdict: an AI or raster design differs from live rendering in fonts and antialiasing. Judge the overlays item by item against the inventory, and list what could not be matched.
