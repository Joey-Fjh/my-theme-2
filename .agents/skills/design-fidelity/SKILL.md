---
name: design-fidelity
description: Reproduce a design input (image, mockup, Figma or Stitch export) in theme code and prove the match. Use when a plan changes rendered UI (sections, blocks, snippets, layout, tailwind/, assets CSS) against a design, or the user asks how close the build is to the design. Runs a detail inventory, the fidelity tool loop and item-by-item acceptance.
---

# Design Fidelity

Fidelity to the design input is required whatever its origin (AI image, designer file, Stitch export). The method is the same: an explicit target, the agent's own captures, a measured comparison, an "unmatched" list, then the user's eye. The harness enforces the evidence; you do the judging.

## Four parts of fidelity

A theme section is not a static page: the overlay proves geometry, and settings, default content and data binding are delivered beside it. Before any build, each inventory row names its source of truth:

- **design:** geometry, spacing, type and the line system, overlaid on the image one to one.
- **setting:** colour scheme, image, menu and text, built as settings, with the image value recorded only as the intended default.
- **content / data:** store data, masked in the overlay, bound to the real data source and checked in both its empty and filled states.
- **noise:** AI rendering defects, ignored.

Besides the overlay, the batch delivers working settings, default text, editor placeholder images and data binding, checked in the editor with default and changed values.

References, not authorities: `my-theme-1` for features and for how a section looks with no data and default settings (it shares this theme's runtime and style system, but has no theme blocks); Horizon, Shopify's own theme, for block organization, with no code copied.

Reason: NF1 overlaid the AI image and so baked in a colour wash the section colour scheme should own, and an arc path that broke the homepage's ring system (user, 2026-12-03).

## 1. Detail inventory (before the plan is accepted)

1. Find the section's region on the design canvas. Record its frame box `[x0, y0, x1, y1]` in design pixels (measure with a script, never by eye).
2. Crop the region at 3× and walk it in tiles. List every structural and decorative detail: lines, crosshairs, ticks, overshoots, arcs, dashes, type roles, sizes, spacing, alignment, colours, states, imagery. Number each item and give its position and size in design pixels.
3. Mark each item with its part: **design**, **setting**, **content / data** or **noise** (AI images carry artefacts). The user confirms the list before implementation. Write it to `docs/design/fidelity/<batch>/inventory.md` using [the template](references/inventory-template.md).
4. The plan carries ``**Fidelity:** `docs/design/fidelity/<batch>/spec.json` · lock `<hex>` ``, the line printed by `npm.cmd run fidelity -- <spec> --lock` once the coordinator has written the spec (section 2). The lock fixes the spec for the batch; a spec change during execution goes back to the coordinator, who re-locks the plan. The plan also states the widths, which widths compare against the design (usually only the design's own width), and an optional `maxDiffRatio`. A visual batch that truly has no design target writes `**Fidelity:** n/a — <reason>` instead.

## 2. Spec

Write `spec.json` next to the inventory ([format](references/spec-format.md)). Map the live frame selector to the design frame box. Add masks for regions that cannot match (live header copy, merchant content), fills for slots the store has no content for yet (inject the design's own crop, browser only), measures for the elements the inventory pins, and every source file the evidence covers.

## 3. Build, then loop

1. Implement.
2. Run `npm.cmd run fidelity -- docs/design/fidelity/<batch>/spec.json` with `shopify:dev` running. It exits 1 when the storefront is unreachable; never treat that as a pass.
3. Open `w<width>-side.jpg`, `w<width>-overlay.jpg` and `w<width>-diff.jpg`. Check every **design** item on the overlay (masked **content / data** regions and **noise** items are not compared); read `report.md` for measured deltas and horizontal overflow at every width.
4. Fix and re-run. Two or three rounds is normal. Models judge spatial differences poorly by eye: trust the measured deltas and the heat map over impressions.
5. Things that commonly hide in a raster design: half-pixel line alignment, darker crosshair arms along a rule, overshoots past section edges (and neighbours painting over them), letter-spacing and weight, small type sizes, arcs and ticks at the edge of a shape.

## 4. Acceptance

- In `inventory.md`, tick each **design** item with its overlay evidence (overlay region, measured delta), and each **setting** and **content / data** item with its editor check (default and changed values; data in its empty and filled states). Otherwise move the item to **Unmatched** with the reason (platform limit, missing font weight, content not available). **Noise** items need no evidence. Never drop an item silently.
- Hand the user the side-by-side and overlay with the unmatched list. The user's browser pass at the plan's widths stays the final gate.
- The diff ratio is evidence, not a verdict. Fonts and antialiasing differ between a raster design and live rendering; a per-batch `maxDiffRatio` is a tripwire, not a goal.

## What the harness checks

- End of turn (every client with hooks): when `visual`-route files changed (layout, section, snippet and block Liquid, `tailwind/` and authored `assets/*.css`), the plan under execution needs `**Fidelity:**`. The named report must verify: written by the tool, every spec width with its images (real JPEGs), spec, source and design image hashes matching the current files, and the spec still matching the plan's lock. A parked plan's exemption never covers the active plan.
- `lint:records`: a `**Fidelity:**` spec path must exist and carry a lock that still matches it, and its report must exist once execution has started.
- `lint:fidelity` in CI (hook-independent): each commit that changes a visual file must also commit a `report.json` taken against exactly that commit's files and committed design image, or carry a `Fidelity: <reason>` trailer. When that commit's `context.md` locks the spec, the report's spec must match the lock. A deleted visual file is covered only by the re-run report of the batch whose spec listed it.
- The checks stop skipped, partial, stale and hand-edited evidence, a swapped design image, and a spec loosened during the batch. They cannot stop a deliberate forgery that re-implements the tool, or an edit to the lock in `context.md` (it shows in the diff). The overlays, the reviewer and the user's browser pass still decide.

Verifiers re-run the tool themselves and inspect the overlays; they never inherit the implementer's report.
