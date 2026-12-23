# Fidelity report — OV1

Generated 2026-12-23T08:17:08.798Z from `docs/design/fidelity/OV1/spec.json` against `docs/design/inputs/overlay/cart-overlay.png` at http://127.0.0.1:9292/cart/add?id[]=42213835538506&id[]=42693390663754&return_to=/.

Spec hash `5a3d8981186baaa0cc7432f949c2dd2766ad3dc9b5ea05edc8cb177dd68bb389`. Design image hash `72faf1a7d226c4132cbc342023d087935cd9ab1d6cc82b608130c4e744a3b62a`.

| Width | Mode | Diff ratio | Frame (CSS px) | Horizontal overflow |
| --- | --- | --- | --- | --- |
| 1440 | compare | 0.1048 | 420×1000 | no |
| 768 | capture | — | 753×1000 | no |
| 375 | capture | — | 360×1000 | no |

## Measured against the design at 1440

| Element | Δx | Δy | Δwidth | Δheight |
| --- | --- | --- | --- | --- |
| title | -1.5 | -1.6 | -18.4 | -0.9 |
| close | -3.9 | -12.5 | 27.5 | 28 |
| progress track | -1 | 3.4 | 0.5 | 0 |
| first line image | -1.5 | 3.8 | -0.1 | -0.1 |
| first line remove | -14 | -11.2 | 28.5 | 26 |
| first line stepper | -26.9 | -1.3 | 27.9 | 10 |
| subtotal label | -2 | 14.1 | 12.6 | 2.6 |
| checkout | -1 | 12 | 0.5 | -0.1 |
| view cart | -1 | 12.4 | 0.5 | -0.1 |
| recommendations title | -3.5 | 10.8 | -5.9 | 2.5 |
| first recommendation add | -3.1 | 20.1 | 0.3 | 6.5 |

## Open steps

- 1440px: open[0] click `.header__cart` (waitFor `.cart-drawer`)
- 768px: open[0] click `.header__cart` (waitFor `.cart-drawer`)
- 375px: open[0] click `.header__cart` (waitFor `.cart-drawer`)

The diff ratio is evidence, not a verdict: an AI or raster design differs from live rendering in fonts and antialiasing. Judge the overlays item by item against the inventory, and list what could not be matched.
