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
| `pad` | no | `[x, y]` design pixels added around the frame, to include overshoots and edge marks. |
| `fills` | no | `{ selector, designBox }`: inject the design crop into empty content slots (browser only). |
| `open` | no | Ordered steps run after `fills` and before capture: one action (`click`, `hover`, `focus` selector, or `press` key), optional `widths` subset, optional `waitFor` selector (waits until visible). Several matches act on the first element; timeout is 5000 ms; any failure ends the run with exit 1. |
| `masks` | no | `{ selector }` or `{ designBox }`: regions excluded from the diff ratio. |
| `measure` | no | `{ name, selector, designBox? }`: live boxes, with deltas when a design box is given. |
| `sources` | yes | Repository files the evidence covers. Their hashes go into the report; the harness treats the report as stale once any of them changes. |
| `diffThreshold` | no | Luminance delta (0–255) that counts as different; default 48. |
| `maxDiffRatio` | no | Per-batch tripwire: the tool exits 3 when a compare width exceeds it. |

Design inputs are versioned under `docs/design/inputs/` (naming, canvas and provenance rules in its `README.md`); `design` points there. Image outputs stay local: `.gitignore` excludes every other image under `docs/design/`. Commit `spec.json`, `report.json` and `report.md`; the report's spec, source and design image hashes are what `lint:fidelity` checks in CI.

Outputs, next to the spec: `w<width>-live.jpg` for every width; for compare widths also `-design.jpg`, `-side.jpg`, `-overlay.jpg` and `-diff.jpg`; `report.json` (spec, source and design image hashes, diff ratio, frame, overflow, measures) and `report.md`.

`npm.cmd run fidelity -- <spec> --lock` prints the plan's `**Fidelity:**` line with the spec's lock (the first 16 hex characters of its source hash) and opens no browser. The gates fail once the spec no longer matches the plan's lock.
