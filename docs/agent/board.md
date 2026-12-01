# Work Board

The board is where work is discussed, researched and planned before it becomes a plan. Each topic carries its evidence, options and current leaning, and a status line (`discussing` or `awaiting user`, with the dates it was opened and last updated). When the user decides, the topic leaves the board in that change: into a plan in `docs/agent/context.md`, one line in `docs/agent/backlog.md`, a line under Pending migration, or deletion. Recording a plan does not authorize implementation. Project identity, scope, and overall status belong in `docs/project.md`; completed execution history belongs in Git.

Last updated: 2026-12-01.

## Topics

None.

## Pending migration

- Provisional design input. AXIS / LAYR may start from a `DESIGN.md` v0 derived from the available page images. Widths and pages without images are written as text rules, judged in the browser at 375, 768, 1024 and 1440 CSS px, and written back into the draft. This relaxes the Generation gate "Widths" and "Mobile design" items for this theme only. User decision 2026-11-29. Target: `docs/references/style-system/design-to-delivery.md`.
- Theme-block model for AXIS / LAYR sections. A section owns its colour scheme, padding, width, line system (rules, crosshairs, frame lines) and the grid that defines its design. Slots inside that grid either accept `@theme` (free content) or hold static or private `_` blocks (fixed structure). `group` arranges children only inside free slots. Depth stays at section, slot or group, then content block. A candidate becomes a block by five questions: will merchants add, remove, reorder or repeat it (dynamic block, else setting or static block); is it reused with the same meaning in two or more sections (public `@theme`, else private `_`); does it always appear as a fixed group (one block with settings, per Shopify's granularity guidance); does it carry behavior or data (section-owned or dedicated block); would arbitrary insertion break the layout (restrict accepted types). Blocks render through the existing snippet API, so their look stays in snippets and CSS. Style extensions to the generic blocks stay theme-local and are not written back to the mother template. User decision 2026-11-29. Target: `docs/references/architecture/theme-blocks.md`.
- Type presets. Theme settings hold global type presets (family from heading, body or mono; size from an existing step or tier; weight limited to loaded faces; italic; case; letter spacing) emitted by `snippets/css-variables.liquid`. Element-agnostic `type-preset-*` recipes in `tailwind/tailwind.typography.css` reuse the tier size, display cap, line-height and tracking formulas, so a preset may style a heading or a paragraph while `title-*` and `copy-*` keep their element rules. Blocks choose a preset independently of their semantic element; bold, italic and links stay on the native rich-text toolbar. This records the shared-layer growth decision. User decision 2026-11-29. Target: `docs/references/style-system/css-architecture.md`.
- Root context files. `AGENTS.md` and `DESIGN.md` are written for this project's own agents first. Shopify uploading them as theme context files (Sidekick) does not change their structure or content scope. The only Shopify constraint they honour is the 50 KB per-file cap, met by tightening wording without losing content. User decision 2026-11-30. Target: `docs/references/code-review/launch-gate.md`.
- Fidelity spec lock. A visual batch's `**Fidelity:**` field names its spec with a lock: the line printed by `npm.cmd run fidelity -- <spec> --lock`, recorded by the coordinator at step 3 once the spec is written. A spec change during execution goes back to the coordinator, who re-locks the plan. The end-of-turn gate, `lint:records` and `lint:fidelity` already enforce this (FL1, 2026-12-01). Target: `AGENTS.md` Batch SOP step 3.


## Deferred ideas

- Figma or Stitch as the design-input relay: the spec names a source (a Figma file, frame and pinned version, or a Stitch export), and `fidelity` fetches and caches it. Build it only when a theme is actually designed on that platform. Figma API details must be verified from the official docs first. Estimate about 1 day. Source: board topic "Design input storage", 2026-12-01.
- Per-width design images: the spec's `design` accepts a map of width to image, so every width with a design is compared. Build it when the first multi-breakpoint design arrives. Estimate 2–3 h with tests. Source: same topic.
