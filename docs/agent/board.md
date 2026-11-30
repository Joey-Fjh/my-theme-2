# Work Board

The board is where work is discussed, researched and planned before it becomes a plan. Each topic carries its evidence, options and current leaning, and a status line (`discussing` or `awaiting user`, with the dates it was opened and last updated). When the user decides, the topic leaves the board in that change: into a plan in `docs/agent/context.md`, one line in `docs/agent/backlog.md`, a line under Pending migration, or deletion. Recording a plan does not authorize implementation. Project identity, scope, and overall status belong in `docs/project.md`; completed execution history belongs in Git.

Last updated: 2026-11-30.

## Topics

None.

## Pending migration

- Provisional design input. AXIS / LAYR may start from a `DESIGN.md` v0 derived from the available page images. Widths and pages without images are written as text rules, judged in the browser at 375, 768, 1024 and 1440 CSS px, and written back into the draft. This relaxes the Generation gate "Widths" and "Mobile design" items for this theme only. User decision 2026-11-29. Target: `docs/references/style-system/design-to-delivery.md`.
- Theme-block model for AXIS / LAYR sections. A section owns its colour scheme, padding, width, line system (rules, crosshairs, frame lines) and the grid that defines its design. Slots inside that grid either accept `@theme` (free content) or hold static or private `_` blocks (fixed structure). `group` arranges children only inside free slots. Depth stays at section, slot or group, then content block. A candidate becomes a block by five questions: will merchants add, remove, reorder or repeat it (dynamic block, else setting or static block); is it reused with the same meaning in two or more sections (public `@theme`, else private `_`); does it always appear as a fixed group (one block with settings, per Shopify's granularity guidance); does it carry behavior or data (section-owned or dedicated block); would arbitrary insertion break the layout (restrict accepted types). Blocks render through the existing snippet API, so their look stays in snippets and CSS. Style extensions to the generic blocks stay theme-local and are not written back to the mother template. User decision 2026-11-29. Target: `docs/references/architecture/theme-blocks.md`.
- Type presets. Theme settings hold global type presets (family from heading, body or mono; size from an existing step or tier; weight limited to loaded faces; italic; case; letter spacing) emitted by `snippets/css-variables.liquid`. Element-agnostic `type-preset-*` recipes in `tailwind/tailwind.typography.css` reuse the tier size, display cap, line-height and tracking formulas, so a preset may style a heading or a paragraph while `title-*` and `copy-*` keep their element rules. Blocks choose a preset independently of their semantic element; bold, italic and links stay on the native rich-text toolbar. This records the shared-layer growth decision. User decision 2026-11-29. Target: `docs/references/style-system/css-architecture.md`.
- Root context files. `AGENTS.md` and `DESIGN.md` are written for this project's own agents first. Shopify uploading them as theme context files (Sidekick) does not change their structure or content scope. The only Shopify constraint they honour is the 50 KB per-file cap, met by tightening wording without losing content. User decision 2026-11-30. Target: `docs/references/code-review/launch-gate.md`.
- Gemini (Antigravity) client adapter. The user added a project-level MCP config for Gemini at `.agents/plugins/project-mcp/` (`plugin.json`, `mcp_config.json`, the same three servers as `.mcp.json`), committed 2026-11-30 at the user's request. `AGENTS.md` Agent Adapters names only the Claude and Codex adapters and keeps tool-specific configuration in `.claude/` or `.codex/`. Proposed: list Gemini as a third client and name `.agents/plugins/` as its client-mandated location (or move it, if the client allows another path). Check whether `doctor:agent` should cover it. Target: `AGENTS.md` (Agent Adapters) and `README.md` ("MCP servers").

## Deferred ideas

None.
