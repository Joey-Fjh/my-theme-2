# Work Board

The board is where work is discussed, researched and planned before it becomes a plan. Each topic carries its evidence, options and current leaning, and a status line (`discussing` or `awaiting user`, with the dates it was opened and last updated). When the user decides, the topic leaves the board in that change: into a plan in `docs/agent/context.md`, one line in `docs/agent/backlog.md`, a line under Pending migration, or deletion. Recording a plan does not authorize implementation. Project identity, scope, and overall status belong in `docs/project.md`; completed execution history belongs in Git.

Last updated: 2026-12-03.

## Topics

### Harness tune-up before the cart page

Status: discussing · Opened: 2026-12-03 · Updated: 2026-12-03

The SS1–NF1 batches showed the harness layering is right (skill for method, scripts for computation, MCP for live state, hooks and CI for gates, Verifier for independent judgment), but three things lag behind it: rules that are agreed but not in force, mistakes that recurred without becoming checks, and no automatic loop that turns a batch's failures into a proposed check.

Evidence:

- At the topic's opening, Pending migration held 7 lines, some from 2026-11-29. External implementers read only `AGENTS.md`, the roles and the skills, so the fidelity four-part rule would not reach the cart batch unless it moves first.
- Fidelity spec sources missed rendered files twice (SS1 icons, NF1 `snippets/crosshair.liquid` and `snippets/image.liquid`); both were caught only by the Verifier.
- `pad` past the page margin silently squashed the design about 7% in NF1 and misled several measurement rounds (backlog line).
- A sibling or temp file in a theme folder stopped `shopify theme dev` twice (`sed -i` on 2026-12-01, a `.next` write-then-rename on 2026-12-03). Recorded only in the coordinator's memory, which other clients do not read.
- An expired dev-server session (401 on every route) let a review run against error pages before anyone noticed.

Options:

- A. Migrate the 7 Pending lines now (user bundle approval; the coordinator moves them to their targets). About 1–2 h. Payoff: the cart batch runs under the four-part fidelity rule.
- B. Turn the recurring mistakes into checks: `fidelity` fails on pad overflow and on a non-200 live page; `fidelity` warns when a rendered snippet or asset is missing from the spec sources; a PreToolUse rule blocks writing a sibling or temp file under theme folders. About 3–4 h with tests. Payoff: removes the rework seen in SS1 and NF1.
- C. A closing retrospective step: at step 9 the coordinator lists each review finding and rework cause, classifies it (code, spec, tool, rule), and for any cause seen twice proposes a check under Pending migration. The agent detects and proposes; the user still approves, in the existing end-of-stage bundle. About 1 h to write. Payoff: the loop improves itself from evidence without stopping each batch for discussion.

- D. Sync the generic harness back to the mother template (`my-skeleton-theme`, a separate repository with its own records and SOP). The mother template has no fidelity layer at all: no `design-fidelity` skill, no `.agents/tools/fidelity/`, no `fidelity-gate.mjs`, no `fidelity`, `test:fidelity` or `lint:fidelity` scripts. Its `AGENTS.md`, roles, hook core and `design-to-delivery.md` have drifted by small amounts. Generic: Pending lines 4 to 7, the theme-block model's five questions (line 2, without the AXIS / LAYR wording), and B and C. Theme-only: line 1 ("for this theme only"). Needs its own decision: line 3 (type presets), because it carries settings and CSS code, not only a rule. Run once, after A to C have proven themselves on the cart page, as one batch in that repository. About half a day.

Current leaning: A, then B, then C, all before the cart page; D after the cart page. A done 2026-12-03 in HM1 (accepted by the user after the Verifier correction review; see that commit). Next: B. Not chosen: letting agents change rules or checks without approval, because the harness constrains the same agents (an agent could loosen a check to pass it).

## Pending migration

None. The seven lines approved on 2026-12-03 moved to their targets in HM1.

## Deferred ideas

- Figma or Stitch as the design-input relay: the spec names a source (a Figma file, frame and pinned version, or a Stitch export), and `fidelity` fetches and caches it. Build it only when a theme is actually designed on that platform. Figma API details must be verified from the official docs first. Estimate about 1 day. Source: board topic "Design input storage", 2026-12-01.
- Per-width design images: the spec's `design` accepts a map of width to image, so every width with a design is compared. Build it when the first multi-breakpoint design arrives. Estimate 2–3 h with tests. Source: same topic.
