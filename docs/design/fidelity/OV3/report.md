# Fidelity report — OV3

Generated 2026-12-24T07:52:28.623Z from `docs/design/fidelity/OV3/spec.json` against `docs/design/inputs/overlay/quick-view.png` at http://127.0.0.1:9292/collections/all.

Spec hash `448734e2e7a1e57bc6214274ecfd7697c0a843b9988b43cd234f8a5bbc2b0cd1`. Design image hash `34c947633f0154e4613784f571b18e2e8ebfb68e2f367d62f63836080f054401`.

| Width | Mode | Diff ratio | Frame (CSS px) | Horizontal overflow |
| --- | --- | --- | --- | --- |
| 1440 | compare | 0.0422 | 1014×940 | no |
| 768 | capture | — | 738×985 | no |
| 375 | capture | — | 348×949 | no |

## Measured against the design at 1440

| Element | Δx | Δy | Δwidth | Δheight |
| --- | --- | --- | --- | --- |
| close | -11 | -12 | 25 | 25 |
| main media | -1 | 0.5 | 2.4 | 1.9 |
| thumbnails | -1 | 4.4 | 2.4 | 0.5 |
| title | 1.4 | -0.5 | -27.5 | -3.7 |
| add to cart | -0.6 | -1.5 | 2.6 | 0 |
| full details | -0.6 | 0.5 | 1.6 | 0 |
| first service item | 2.3 | 11.9 | -3.3 | -0.4 |
| first tab | 5.1 | 8.8 | -9.3 | -1.7 |
| panel copy | -3 | 6.5 | 8 | 2.6 |

## Open steps

- 1440px: open[0] click `.product-card__quick-view` (waitFor `.quick-view__title`)
- 768px: open[0] click `.product-card__quick-view` (waitFor `.quick-view__title`)
- 375px: open[0] click `.product-card__quick-view` (waitFor `.quick-view__title`)

The diff ratio is evidence, not a verdict: an AI or raster design differs from live rendering in fonts and antialiasing. Judge the overlays item by item against the inventory, and list what could not be matched.
