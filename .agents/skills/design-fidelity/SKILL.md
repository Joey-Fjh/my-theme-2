---
name: design-fidelity
description: Reproduce a design input (image, mockup, Figma or Stitch export) in theme code and prove the match. Use when a plan changes rendered UI (sections, blocks, snippets, layout, tailwind/, assets CSS) against a design, or the user asks how close the build is to the design. Runs a detail inventory, the fidelity tool loop and item-by-item acceptance.
---

# Design Fidelity

Fidelity to the design input is required whatever its origin (AI image, designer file, Stitch export). The method is the same: an explicit target, the agent's own captures, a measured comparison, an "unmatched" list, then the user's eye. The harness enforces the evidence; you do the judging.

## 0. Split the design before building

A theme section is not a static page. Before the inventory, read the design and decide who owns each part of it:

- **The design:** geometry, spacing, type and the line system. Reproduce it; the overlay checks it.
- **Settings:** colour scheme, image, menu and text. Build them as settings with sensible defaults; the image shows one possible value, not code to bake in.
- **Store data:** products, collections, cart lines and the like. Bind the real data, mask it in the overlay, and think through how the section looks with no data.
- **Noise:** AI rendering defects. Ignore them.

For features and for how a section looks with no data and default settings, look at `my-theme-1` (same runtime and style system, no theme blocks); for block organization, look at Horizon, Shopify's own theme (no code copied). Both are references, not authorities. Put the split in the plan; how to build each part is the implementer's judgment.

## 1. Detail inventory (before the plan is accepted)

1. Find the section's region on the design canvas. Record its frame box `[x0, y0, x1, y1]` in design pixels (measure with a script, never by eye).
2. Crop the region at 3× and walk it in tiles. List every structural and decorative detail: lines, crosshairs, ticks, overshoots, arcs, dashes, type roles, sizes, spacing, alignment, colours, states, imagery. Number each item and give its position and size in design pixels.
   For spacing, record the **owning container and relationship before choosing the step**. Follow [Spacing ownership](../../../docs/references/style-system/css-method.md#spacing-ownership). The container sets sibling gaps. Nest groups for uneven distances, keep detail within one piece of content in `em`, and leave page and section padding at L0 and L1.
3. Mark each item as **intended** or **noise**: AI images carry artefacts. The user confirms the list before implementation. Write it to `docs/design/fidelity/<batch>/inventory.md` using [the template](references/inventory-template.md).
4. The plan carries ``**Fidelity:** `docs/design/fidelity/<batch>/spec.json` · lock `<hex>` ``, the line printed by `npm.cmd run fidelity -- <spec> --lock` once the coordinator has written the spec (section 2). The lock fixes the spec for the batch; a spec change during execution goes back to the coordinator, who re-locks the plan. The plan also states the widths, which widths compare against the design (usually only the design's own width), and an optional `maxDiffRatio`. A visual batch that truly has no design target writes `**Fidelity:** n/a — <reason>` instead.

## 2. Spec

Write `spec.json` next to the inventory ([format](references/spec-format.md)). Map the live frame selector to the design frame box. Add masks for regions that cannot match (live header copy, merchant content), fills for slots the store has no content for yet (inject the design's own crop, browser only), measures for the elements the inventory pins, and every source file the evidence covers.

Every inventory item with a size carries a [`snap`](references/spec-format.md#token-snaps) on its `measure` entry. Give the CSS property and the original design pixels for each font size or spacing measurement. Select the container for a gap. Keep `designBox` for geometry. Mark a text item with [`text`](references/spec-format.md), so the letters are measured and not the width of their box.

## 3. Build, then loop

1. Implement.
2. Run `npm.cmd run fidelity -- docs/design/fidelity/<batch>/spec.json` with `shopify:dev` running. It exits 1 when the storefront is unreachable; never treat that as a pass.
3. Open `w<width>-side.jpg`, `w<width>-overlay.jpg` and `w<width>-diff.jpg`. Check every inventory item on the overlay; read `report.md` for measured deltas and horizontal overflow at every width.
4. At each compare width, check the live value against the nearest step. The relationship alias comes from the owning container and relationship recorded on the inventory item under [Spacing ownership](../../../docs/references/style-system/css-method.md#spacing-ownership), never from the nearest step. Fidelity judges the **residual after the snap**. If the user cannot accept the residual at inventory review, record a gap under [step 4 of Design to Delivery](../../../docs/references/style-system/design-to-delivery.md#steps) for the user to decide.
5. Fix and re-run. Two or three rounds is normal. Models judge spatial differences poorly by eye: trust the measured deltas and the heat map over impressions.
6. Things that commonly hide in a raster design: half-pixel line alignment, darker crosshair arms along a rule, overshoots past section edges (and neighbours painting over them), letter-spacing and weight, small type sizes, arcs and ticks at the edge of a shape.

## 4. Acceptance

- In `inventory.md`, tick each item with its evidence (overlay region, measured delta) or move it to **Unmatched** with the reason (platform limit, missing font weight, content not available). Never drop an item silently.
- Hand the user the side-by-side and overlay with the unmatched list. The user's browser pass at the plan's widths stays the final gate.
- The diff ratio is evidence, not a verdict. Fonts and antialiasing differ between a raster design and live rendering; a per-batch `maxDiffRatio` is a tripwire, not a goal.

## What the harness checks

The gate covers the files under `fidelityGate.paths` in `.agents/tools/harness/routes.json` (sections and blocks); `enabled: false` switches it off. A file that no committed spec lists in `sources` needs no report and no exemption. Shared CSS, snippets and locales rely on `test:layout` and on the reviewer.

- End of turn (every client with hooks): when a covered file changed, the plan under execution needs `**Fidelity:**`. The named report must verify: written by the tool, every spec width with its images (real JPEGs), spec, source and design image hashes matching the current files, and the spec still matching the plan's lock. A plan that names a spec covers every section and block it changes. A parked plan's exemption never covers the active plan.
- `lint:records`: a `**Fidelity:**` spec path must exist and carry a lock that still matches it, and its report must exist once execution has started.
- `lint:fidelity` in CI (hook-independent): each commit that changes a covered file must also commit a `report.json` taken against exactly that commit's files and committed design image, or carry a `Fidelity: <reason>` trailer. When that commit's `context.md` locks the spec, the report's spec must match the lock. A deleted file is covered only by the re-run report of the batch whose spec listed it.
- The checks stop skipped, partial, stale and hand-edited evidence, a swapped design image, and a spec loosened during the batch. They cannot stop a deliberate forgery that re-implements the tool, or an edit to the lock in `context.md` (it shows in the diff). The overlays, the reviewer and the user's browser pass still decide.

Verifiers re-run the tool themselves and inspect the overlays; they never inherit the implementer's report.
