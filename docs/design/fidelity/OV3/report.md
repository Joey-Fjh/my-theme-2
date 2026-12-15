# Fidelity report — OV3

Generated 2026-12-15T09:26:24.812Z from `docs/design/fidelity/OV3/spec.json` against `docs/design/inputs/overlay/quick-view.png` at http://127.0.0.1:9292/collections/all.

Spec hash `448734e2e7a1e57bc6214274ecfd7697c0a843b9988b43cd234f8a5bbc2b0cd1`. Design image hash `34c947633f0154e4613784f571b18e2e8ebfb68e2f367d62f63836080f054401`.

| Width | Mode | Diff ratio | Frame (CSS px) | Horizontal overflow |
| --- | --- | --- | --- | --- |
| 1440 | compare | 0.0303 | 1014×922 | no |
| 768 | capture | — | 738×985 | no |
| 375 | capture | — | 348×988 | no |

## Measured against the design at 1440

| Element | Δx | Δy | Δwidth | Δheight |
| --- | --- | --- | --- | --- |
| close | -12.5 | -12 | 25 | 25 |
| main media | 0 | 0 | 0 | 0 |
| thumbnails | 0 | 0 | 0 | 0 |
| title | 2 | 0 | 20.8 | 1.4 |
| add to cart | 0 | 0 | 1 | 0 |
| full details | 0 | 0 | 0 | 0 |
| first service item | 1.6 | 0 | -0.5 | 0.7 |
| first tab | 0.5 | -0.5 | 3 | 1.4 |
| panel copy | 0 | -0.3 | 2 | 0.2 |

## Open steps

- 1440px: open[0] click `.product-card__quick-view` (waitFor `.quick-view__title`)
- 768px: open[0] click `.product-card__quick-view` (waitFor `.quick-view__title`)
- 375px: open[0] click `.product-card__quick-view` (waitFor `.quick-view__title`)

The diff ratio is evidence, not a verdict: an AI or raster design differs from live rendering in fonts and antialiasing. Judge the overlays item by item against the inventory, and list what could not be matched.
