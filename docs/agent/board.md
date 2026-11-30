# Work Board

The board is where work is discussed, researched and planned before it becomes a plan. Each topic carries its evidence, options and current leaning, and a status line (`discussing` or `awaiting user`, with the dates it was opened and last updated). When the user decides, the topic leaves the board in that change: into a plan in `docs/agent/context.md`, one line in `docs/agent/backlog.md`, a line under Pending migration, or deletion. Recording a plan does not authorize implementation. Project identity, scope, and overall status belong in `docs/project.md`; completed execution history belongs in Git.

Last updated: 2026-11-30.

## Topics

### Design fidelity gate (skill, tool and hook)

Status: discussing · Opened: 2026-12-01 · Updated: 2026-12-01

Evidence. AL-H1 needed three correction rounds and still missed the ring instrument, the overshoot and the line crossings. Every review passed on numeric checks. Details were lost at each hand-off: image → `DESIGN.md` phrase → plan → prompt. The user's position (2026-12-01): fidelity to the design input is required whether the image is AI-made or a designer's, and the harness should enforce it rather than rely on prose. AGENTS.md prefers a computational check when a mistake recurs.

Options (can combine):
- Tool: an `npm.cmd run fidelity` script that captures a section at the plan's widths from `shopify:dev`, crops the matching design region, and writes a side-by-side, an overlay and a pixel-diff score. It produces evidence, not a verdict.
- Skill: a `design-fidelity` project skill holding the procedure. Build a numbered detail inventory from zoomed design crops before implementation, get the user's confirmation of which items are intended, then check each item on the overlay at acceptance.
- Hook or `lint:records` gate: a visual batch's plan must carry a `**Fidelity:**` field (inventory path and overlay paths), and its review cannot be recorded without them. A hook cannot judge looks; it can make the step impossible to skip.

Leaning: all three. The tool and gate are validator wiring (Ask tier). The skill needs the user's explicit approval. This would run as a harness batch right after AL-H1.

Research (2026-12-01):
- Anthropic's Claude Code best practices name "write code, screenshot result, iterate" against a visual mock as the UI workflow: the model needs a way to see its output, and quality rises over 2–3 iterations.
- Agent-workflow write-ups pair Playwright screenshots with a pixel diff (pixelmatch) against the design image, not against an earlier screenshot.
- They add measurement via `getComputedStyle` / `getBoundingClientRect`, because models judge spatial differences poorly by eye.
- Structured design data (Figma MCP) cut the reported diff from 19.10% (built from screenshots) to 0.26%.
- Design QA practice: agree tolerance and breakpoints before work; developer self-check against a checklist, then a designer spot-check; overlay tools (PerfectPixel); bug reports carry computed and expected values with annotated screenshots.
- Visual regression practice: use ratio thresholds (0.1–0.5%) rather than strict pixel equality. Mask dynamic regions, keep baselines in Git, cover non-default states, and use pixel diffs for dense areas like heroes and cards.
- Gap specific to this project: the design input is a single raster image with no Figma file. So the inventory and the measured crop coordinates stand in for structured design data.

Vendor guidance beyond Anthropic (2026-12-01):
- OpenAI (Codex): attach the mockup and the current screenshot together and ask for differences. Name what must match (spacing, colour, type). Keep stable rules in AGENTS.md, such as reviewing changed UI at fixed widths. Use the Playwright skill to render and resize. Have Codex screenshot its output, compare it to the target, and list what it could not match.
- Google (Antigravity): the browser subagent captures before and after screenshots and recordings as Artifacts. The user comments on the screenshot and the agent fixes and re-tests. Google's frontend page credits this loop with catching most spacing and alignment issues before review.
- Cursor: the browser tool docs' "match a design" prompt is "compare current UI against this design screenshot and adjust spacing, colors, and typography". Its best-practices post names "iterate on UI until it matches a mockup" as a long-running agent loop. Its pstack guide uses a screenshot diff against a frozen baseline for exact parity "instead of judging by eye".
- Convergent practice: the reference image in context, the agent's own screenshots, a diff or measured comparison, an explicit "could not match" list, and a human comment pass.

Gemini (Antigravity) wiring facts, from the official docs at antigravity.google/docs (customization-discovery, hooks):
- Antigravity reads `AGENTS.md`, `.agents/skills/<name>/SKILL.md`, `.agents/plugins/`, `.agents/mcp_config.json` and `.agents/hooks.json`.
- Hook events: SessionStart, PreToolUse, PostToolUse, PreInvocation, PostInvocation and Stop.
- A Stop hook returns `{"decision": "continue", "reason": ...}` to keep the agent working; anything else allows the stop.
- A forum report (Antigravity IDE 1.107.0, Windows) says Stop and PostToolUse hooks in `.agents/hooks.json` never fire. So the gate also needs a non-hook backstop: `lint:records` in the pre-push or CI path.
- The skills in `.agents/skills/` and `AGENTS.md` are already shared with Gemini. Only a Gemini hook adapter (`.agents/hooks.json` plus a thin adapter over `core.mjs`) is missing. That relates to the "Gemini client adapter" Pending migration line.

Sources: developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4; cursor.com/docs/agent/tools/browser; cursor.com/blog/agent-best-practices; github.com/cursor/plugins (pstack 06-verify-and-ship); antigravity.google/use-cases/frontend; developers.googleblog.com (Build with Google Antigravity); antigravity.google/docs/customization-discovery; antigravity.google/docs/hooks; discuss.ai.google.dev (Stop hooks not firing on Windows); anthropic.com/research/claude-code-best-practices; sysgears.com (design-accurate frontend with AI); buildmvpfast.com (pixel-perfect loop); argos-ci.com (Playwright MCP visual testing); egghead.io (Playwright MCP + pixelmatch); figr.design and coruzant.com (design QA); bug0.com and desplega.ai (visual regression tools).

## Pending migration

- Provisional design input. AXIS / LAYR may start from a `DESIGN.md` v0 derived from the available page images. Widths and pages without images are written as text rules, judged in the browser at 375, 768, 1024 and 1440 CSS px, and written back into the draft. This relaxes the Generation gate "Widths" and "Mobile design" items for this theme only. User decision 2026-11-29. Target: `docs/references/style-system/design-to-delivery.md`.
- Theme-block model for AXIS / LAYR sections. A section owns its colour scheme, padding, width, line system (rules, crosshairs, frame lines) and the grid that defines its design. Slots inside that grid either accept `@theme` (free content) or hold static or private `_` blocks (fixed structure). `group` arranges children only inside free slots. Depth stays at section, slot or group, then content block. A candidate becomes a block by five questions: will merchants add, remove, reorder or repeat it (dynamic block, else setting or static block); is it reused with the same meaning in two or more sections (public `@theme`, else private `_`); does it always appear as a fixed group (one block with settings, per Shopify's granularity guidance); does it carry behavior or data (section-owned or dedicated block); would arbitrary insertion break the layout (restrict accepted types). Blocks render through the existing snippet API, so their look stays in snippets and CSS. Style extensions to the generic blocks stay theme-local and are not written back to the mother template. User decision 2026-11-29. Target: `docs/references/architecture/theme-blocks.md`.
- Type presets. Theme settings hold global type presets (family from heading, body or mono; size from an existing step or tier; weight limited to loaded faces; italic; case; letter spacing) emitted by `snippets/css-variables.liquid`. Element-agnostic `type-preset-*` recipes in `tailwind/tailwind.typography.css` reuse the tier size, display cap, line-height and tracking formulas, so a preset may style a heading or a paragraph while `title-*` and `copy-*` keep their element rules. Blocks choose a preset independently of their semantic element; bold, italic and links stay on the native rich-text toolbar. This records the shared-layer growth decision. User decision 2026-11-29. Target: `docs/references/style-system/css-architecture.md`.
- Root context files. `AGENTS.md` and `DESIGN.md` are written for this project's own agents first. Shopify uploading them as theme context files (Sidekick) does not change their structure or content scope. The only Shopify constraint they honour is the 50 KB per-file cap, met by tightening wording without losing content. User decision 2026-11-30. Target: `docs/references/code-review/launch-gate.md`.
- Gemini (Antigravity) client adapter. The user added a project-level MCP config for Gemini at `.agents/plugins/project-mcp/` (`plugin.json`, `mcp_config.json`, the same three servers as `.mcp.json`), committed 2026-11-30 at the user's request. `AGENTS.md` Agent Adapters names only the Claude and Codex adapters and keeps tool-specific configuration in `.claude/` or `.codex/`. Proposed: list Gemini as a third client and name `.agents/plugins/` as its client-mandated location (or move it, if the client allows another path). Check whether `doctor:agent` should cover it. Target: `AGENTS.md` (Agent Adapters) and `README.md` ("MCP servers").

- Design detail inventory. Before a visual batch is planned, list the design input's decorative and structural details from zoomed crops: numbered, with position and size, and confirmed by the user as intended or noise. Its acceptance checks each item on an overlay of the capture and the design at the plan's widths. Fidelity to the design input is required whatever the image's origin. User decision 2026-12-01. Target: `docs/references/style-system/design-to-delivery.md`.

## Deferred ideas

None.
