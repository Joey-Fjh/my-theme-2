# Fidelity spec format

`docs/design/fidelity/<batch>/spec.json`, read by `npm.cmd run fidelity -- <path>`. Validation lives in `.agents/tools/fidelity/fidelity-core.mjs` (`validateSpec`); the AL-H1 Hero spec (`docs/design/fidelity/AL-H1/spec.json`) is a worked example.

| Field | Required | Meaning |
| --- | --- | --- |
| `batch` | yes | Batch id, used in the report title. |
| `url` | yes | Storefront path starting with `/`. The base URL comes from `FIDELITY_BASE_URL`, `LAYOUT_BASE_URL`, or the layout-check config. |
| `design` | yes | Repository path of the design image. |
| `frame.selector` | yes | Live element whose border box maps to the design frame. |
| `frame.designBox` | yes | `[x0, y0, x1, y1]` of that frame on the design canvas, in design pixels. |
| `compareWidths` | yes | Viewport widths compared against the design (usually the design's own width). |
| `captureWidths` | no | Extra widths captured without a design comparison (responsive evidence). A width cannot be in both lists. |
| `pad` | no | `[x, y]` design pixels added around the frame, to include overshoots and edge marks. Where the padded region leaves the page, the tool cuts the same strip from the design and the report names it. |
| `fills` | no | `{ selector, designBox }`: inject the design crop into empty content slots (browser only). |
| `open` | no | Ordered steps run after `fills` and before capture: one action (`click`, `hover`, `focus` selector, or `press` key), optional `widths` subset, optional `waitFor` selector (waits until visible). Several matches act on the first element; timeout is 5000 ms; any failure ends the run with exit 1. |
| `masks` | no | `{ selector }` or `{ designBox }`: regions excluded from the diff ratio. |
| `measure` | no | `{ name, selector, designBox?, snap?, text? }` records live boxes, deltas for a design box and [token snaps](#token-snaps) for sizes. Set `text: true` for a text element: the tool then measures the rendered text, x and width only, so a wide box cannot hide text that is too small. Draw its `designBox` around the glyphs. The run fails when that text is not on the page at a compare width. |
| `sources` | yes | Repository files the evidence covers. Their hashes go into the report; the harness treats the report as stale once any of them changes. |
| `diffThreshold` | no | Luminance delta (0–255) that counts as different; default 48. |
| `maxDiffRatio` | no | Per-batch tripwire: the tool exits 3 when a compare width exceeds it. |

Design inputs are versioned under `docs/design/inputs/` (naming, canvas and provenance rules in its `README.md`); `design` points there. Image outputs stay local: `.gitignore` excludes every other image under `docs/design/`. Commit `spec.json`, `report.json` and `report.md`; the report's spec, source and design image hashes are what `lint:fidelity` checks in CI.

Outputs, next to the spec: `w<width>-live.jpg` for every width; for compare widths also `-design.jpg`, `-side.jpg`, `-overlay.jpg` and `-diff.jpg`; `report.json` (spec, source and design image hashes, diff ratio, frame, overflow, measures) and `report.md`.

`npm.cmd run fidelity -- <spec> --lock` prints the plan's `**Fidelity:**` line with the spec's lock (the first 16 hex characters of its source hash) and opens no browser. The gates fail once the spec no longer matches the plan's lock.

## Token snaps

Each `measure` entry can carry one `snap` with exactly two fields. Use a separate entry for each measured property. A snap works with or without a `designBox`.

```json
{
    "measure": [
        {
            "name": "Section title",
            "selector": ".frame-geometry__title",
            "snap": { "property": "font-size", "designPx": 30 }
        },
        {
            "name": "Fit buttons",
            "selector": ".frame-geometry__fits",
            "snap": { "property": "gap", "designPx": 12 }
        }
    ]
}
```

- `property` names `font-size`, `gap`, `row-gap`, `column-gap`, `padding`, `margin` or their physical or logical longhands. Use a longhand to isolate one side or axis. `letter-spacing` records the measurement with `no role` and no suggested step.
- `designPx` is the original finite number of design pixels. Only margins and letter spacing can be negative.

At each compare width, the tool multiplies `designPx` by the live frame width divided by the design frame width. It probes the live steps listed by `scales` under `stylesheet-font-size` and `stylesheet-spacing` in [theme-checks.config.json](../../check-theme-architecture/scripts/theme-checks.config.json). The lint's broader `namespaces` allow floors, page dimensions and section padding in CSS. Those inputs never compete for a snap.

The **Token snaps** tables in `report.md` correspond to `widths[].measures[].snap` in `report.json`.

| Report columns               | JSON fields                                         | Meaning                                                                                                                                                     |
| ---------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Element, Property, Live      | Measure `name`, then `property`, `live`             | The measured element and its computed CSS value. A missing element gives `null` for `live`.                                                                 |
| Design (px), Design (CSS px) | `designPx`, `designCssPx`                           | Original value and target scaled to the frame.                                                                                                              |
| Snap (CSS px)                | `nearest[].name`, `nearest[].px`                    | Closest step to the scaled target. All ties appear, each on its own row.                                                                                    |
| Residual (px), Residual (%)  | `nearest[].residualPx`, `nearest[].residualPercent` | Scaled target minus step in CSS pixels, and that difference divided by the absolute scaled target times 100. A zero target gives `null` for the percentage. |

For spacing, record the owning container and relationship on the inventory item before choosing a step. See [Spacing ownership](../../../../docs/references/style-system/css-method.md#spacing-ownership).

Capture-only widths skip snaps. The residual informs inventory review and leaves the exit status unchanged.
