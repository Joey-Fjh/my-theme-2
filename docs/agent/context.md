# Project Context

Holds the plan currently under execution and its status. Nothing else. Unresolved discussion lives in [the board](board.md), and accepted, unscheduled work lives in [the backlog](backlog.md).

Last updated: 2026-12-01.

## FH1 — Design fidelity gate (tool, skill, gate, Gemini adapter)

**Status:** Correction round 1 nearly complete (2026-12-01). The coordinator fixed the Antigravity working-directory and tool-name defects and T1; `test:harness` 29/29. The next session takes the four steps under "Remaining for the next session". Not committed.

**Outcome:** Any client (Claude Code, Codex, Gemini/Antigravity) that builds a visual batch goes through the same loop:
1. a numbered detail inventory from zoomed crops of the design input, confirmed by the user
2. the build
3. `npm.cmd run fidelity`, which writes side-by-side and overlay captures, a difference ratio, measured boxes and an "unmatched" list
4. item-by-item acceptance on the overlays, then the user's browser pass

The harness makes step 3 and the evidence impossible to skip. It does not judge the look.

**Dependencies:** resolved. User decisions on 2026-12-01:
- Scope A (all five parts).
- Gemini configuration lives where Antigravity requires it (`.agents/hooks.json`), and the `AGENTS.md` adapter rule is amended for it.
- Difference thresholds are set per batch in its plan. The gate requires fresh evidence, not a global number.
- The `design-fidelity` skill is approved.

The research basis is the board topic "Design fidelity gate" (2026-12-01), now closed into this plan. Its evidence is in Git history (`1bdff34:docs/agent/board.md`):
- Anthropic's screenshot-iterate loop.
- OpenAI Codex: compare the mockup with the current screenshot and list what could not be matched.
- Antigravity: screenshot Artifacts with comments.
- Cursor: compare with the design screenshot; diff against a frozen baseline for exact parity.
- Measured comparison over eyeballing; ratio thresholds rather than strict pixel equality.

**Implementation surface:**
1. **Tool:** `.agents/tools/fidelity/fidelity.mjs`, its tests and fixtures, and `package.json` scripts `fidelity` and `test:fidelity` (added to `npm.cmd test`).
   - Input: a per-batch spec JSON giving the page URL, section selector, design image path, design crop box on the design canvas, widths, optional masks and optional slot fills. A slot fill injects an image into a selector in the browser only, for example a missing portrait.
   - Output: `docs/design/fidelity/<batch>/` holding per-width capture, crop, side-by-side and overlay as JPEG, `report.json` (difference ratio per width with masks applied, measured boxes for listed selectors, timestamps and the source file hashes it was taken against) and `report.md`.
   - Diffing runs inside the Playwright page (canvas), so no new npm dependency; `playwright-core` is already a devDependency.
   - It reads the `shopify:dev` URL like `test:layout` does and fails with a non-zero exit on connection errors.
2. **Skill:** `.agents/skills/design-fidelity/SKILL.md` (Agent Skills format: `name` and `description` frontmatter), with `references/` for the inventory template and the spec format. Procedure: inventory from 3× crops → user confirmation → build → `fidelity` runs and fixes → item-by-item acceptance → "unmatched" list to the user.
3. **Gate:**
   - `routes.json` gets a `visual` route covering section, block and snippet stylesheets and Liquid markup, `tailwind/**` and `assets/*.css`.
   - `core.mjs` `stopCheck`: when a `visual`-route file changed and `context.md` holds a plan, that plan must carry `**Fidelity:**` naming its spec and report directory. `report.json` must exist and be newer than the last change to the matched files. Otherwise the turn continues with the reason.
   - `record-check.mjs` (`lint:records`, already part of `npm.cmd run lint` in CI) checks that a plan with `**Fidelity:**` points to existing files. When the plan has an execution log, the report must be present. This is the hook-independent backstop for clients whose hooks do not fire.
   - `harness.test.mjs` covers all of this.
4. **Gemini adapter:**
   - `.agents/hooks.json` maps Antigravity `SessionStart`, `PreToolUse`, `PostToolUse` and `Stop` onto a thin adapter, `.agents/gemini-hook.mjs`. The adapter maps Stop `failures` to `{"decision":"continue","reason":...}` and is fail-closed on PreToolUse, matching the Codex adapter's stance.
   - Event and field names are verified against antigravity.google/docs/hooks at implementation time.
   - `doctor:agent` checks the adapter files.
   - `README.md` (clients and MCP section).
5. **Rules and roles:**
   - `AGENTS.md`: Agent Adapters names Gemini/Antigravity and its required `.agents/` locations. Batch SOP step 3 adds `**Fidelity:**` for visual batches. Agent Skills lists `design-fidelity` and its trigger. Validation table adds `fidelity`.
   - `.agents/roles/implementer.md` and `verifier.md`: fidelity sections in both templates. The verifier re-runs `fidelity` and inspects the overlays.
   - `docs/references/style-system/design-to-delivery.md`: the detail inventory and fidelity loop, landing the Pending migration line "Design detail inventory".
   - The Pending migration line "Gemini (Antigravity) client adapter" lands in `AGENTS.md` and `README.md`. Both lines leave the board in this batch.
6. Records.

Forbidden: theme storefront code (`sections/`, `blocks/`, `snippets/`, `layout/`, `templates/`, `config/`, `locales/`, `assets/` theme files), merchant files, and any runtime dependency.

**Review tier:** Ask. The batch changes agent rules, validator wiring and harness code, and adds a skill.

**Acceptance checks:**
- `npm.cmd run fidelity` on a spec for the AL-H1 Hero writes all artifacts at 1440, 1024, 768 and 375. The spec uses the 1642px canvas crop, masks the header and injects the design portrait. Its 1440 overlay visibly registers frame, divider, circle and copy. A run against a stopped server exits non-zero.
- `test:fidelity` covers spec validation, crop scaling, the diff on fixture images with a known ratio, mask handling, the stale-report detection and the connection failure.
- `test:harness`: a `visual` edit with a plan lacking `**Fidelity:**` continues the turn; a stale report continues; a fresh report passes; a non-visual edit is unaffected. `lint:records` fails a plan whose `**Fidelity:**` paths are missing.
- Gemini: `.agents/hooks.json` parses; `node .agents/gemini-hook.mjs stop` with a fixture Stop payload returns `{"decision":"continue",...}` on failures and allows the stop otherwise; PreToolUse denies on adapter error. Whether Antigravity actually fires these hooks on this Windows machine is reported as verified or unverified, since a forum report says Stop does not fire on Windows.
- `doctor:agent`, `lint:doc-paths`, `lint:records`, `test:harness`, `test:merchant`, and `npm.cmd test` pass. `AGENTS.md` stays under 51,200 bytes. The skill loads by path in Claude Code and Codex, and in Antigravity if available.

**Estimate:** about 1.5–2 working days, plus one Ask review.

**Checkpoint:** stop after the tool and its tests work on the Hero spec (part 1), and show the user the Hero report before building the gate on it. Stop again after all parts and validators, and hand over the review prompt. Do not commit.

**Bar:** must-fix items, accepted residue and the judging input are listed below.
- Must fix: any acceptance check failing; a gate that can be satisfied without running `fidelity` after the last visual change; a client adapter carrying rule logic; any storefront file touched.
- Accepted residue: the difference ratio is evidence, not a verdict; noise from fonts and antialiasing against an AI raster is expected. Antigravity hook firing on Windows may stay unverified, covered by the `lint:records` backstop in CI.
- Judged on the AL-H1 Hero at default settings with the design portrait injected.

### Execution log

**Part 1, tool (2026-12-01): checkpoint 1 reached.**
- `.agents/tools/fidelity/fidelity-core.mjs` holds the pure helpers: `validateSpec`, `designScale`, `designToLive`, `captureRegions`, `diffPixels` (luminance delta above a threshold, mask-aware, heat map; serialised into the page by `toString()`), `sha256`, `staleSources` and `compareMeasure`.
- `.agents/tools/fidelity/fidelity.mjs` is the CLI. It uses headless Chrome through the existing `playwright-core`, freezes animations and transitions, waits for fonts, injects slot fills, captures the frame plus pad, and builds the design crop, side-by-side, overlay and heat map on canvas. It writes `report.json` (source hashes, diff ratio, frame, overflow, measures) and `report.md`. It exits 1 on an unreachable storefront, an invalid spec or a missing selector, and 3 when `maxDiffRatio` is exceeded.
- `package.json` adds the `fidelity` and `test:fidelity` scripts; `test:fidelity` runs from `test:validators`, so it is part of `npm.cmd test`.
- `docs/design/fidelity/AL-H1/spec.json`: frame `.hero__frame` mapped to design box [135, 91, 1617, 953] with a pad of [24, 34]; compare at 1440 and capture at 1024, 768 and 375; the design portrait is injected into the photo slot; `.header__bar` is masked; four measures; 11 sources.
- Run on the Hero, about 60s:
  - 1440 diff ratio 0.0802
  - outer ring Δ (0.9, 0.2, −1.5, −0.6)
  - CTA Δ (0.4, −0.1, 0.5, −1.2)
  - no horizontal overflow at 1440, 1024, 768 or 375
- The first run exposed a wrong CTA design box in the spec (Δy 35, Δw 88.6); the overlay showed the CTAs aligned, so the spec was corrected.
- The heat map shows the remaining real deltas: copy lines a few px low, and the cobalt arcs offset radially from the design's. Both are noted for a later Hero polish, not fixed here.
- `test:fidelity`: 8/8 pass (spec validation, scaling, diff with mask, serialisation, staleness, measure deltas, CLI invalid spec, CLI unreachable server exits 1 without a report).
- `prettier --check` passes on the tool, spec, reports and `package.json`.

**Parts 2–5 (2026-12-01): checkpoint 2 reached.**
- Tool additions:
  - `sourceHash` normalises CRLF, so Windows checkouts and Git blobs hash alike.
  - A plain `fetch` pre-flight fails fast with "Cannot reach" before Chrome launches (also on CI runners without Chrome).
  - `--out <dir>` lets read-only reviews write to `.tmp-fidelity-review` (Git-ignored) without touching the committed evidence.
- Skill: `.agents/skills/design-fidelity/SKILL.md` (Agent Skills frontmatter) with `references/inventory-template.md` and `references/spec-format.md`. Claude Code listed it on creation. Codex and Antigravity read `.agents/skills/` per their docs (not exercised here).
- Gate:
  - `.agents/tools/harness/fidelity-gate.mjs` holds `planFidelity`, `worktreeFailures` and `commitFailures`.
  - `routes.json` gets a `visual` route (`fidelity: true`: layout, sections, snippets and blocks Liquid, `tailwind/**/*.css`, `assets/base.css`), a `fidelity-tool` route (Ask), and `fidelityGuardFrom: 1bdff34`.
  - `core.mjs` `stopCheck` adds the worktree gate inside the non-continued branch: one forced continuation with the reason, then an unchanged worktree stops (no loop).
  - `record-check.mjs` validates the `**Fidelity:**` value and the spec's existence.
  - `.agents/tools/fidelity-guard.mjs` is `lint:fidelity`: per commit, a visual change needs a report taken against that commit's files, or a `Fidelity: <reason>` trailer. It is wired into `.github/workflows/ci.yml` after `lint:merchant`.
  - Run against the real AL-H1 commit (`dd629a2`, before the rule), it flags 7 visual files; with a trailer it passes.
- Found and fixed along the way:
  - `record-check.mjs` and `core.mjs` `planPointer` only recognised `## Batch` / `## Plan` headings, so AL-H1's and FH1's `**Estimate:**`, `**Checkpoint:**` and `**Bar:**` were never checked and the session plan pointer said "no plan". Every `##` plan is now checked; titles still strip a `Batch`/`Plan` prefix for the existing tests.
  - The FH1 plan's empty `**Bar:**` line, caught by the fixed check, now has a summary on the field line.
- Gemini:
  - `.agents/hooks.json` (SessionStart, PreToolUse on `run_command|write_to_file|replace_file_content|multi_replace_file_content`, Stop; format per antigravity.google/docs/hooks).
  - `.agents/gemini-hook.mjs`: PreToolUse maps the core's ask to `force_ask`, deny to `deny` and allow to `allow`, fails closed on errors or empty input, and always prints a decision. Stop returns `{"decision":"continue","reason"}` on failures and `{"decision":"stop"}` otherwise. SessionStart injects the plan pointer.
  - `doctor:agent` compares the Gemini MCP server list with `.mcp.json` and `.codex/config.toml`, and checks that every `hooks.json` command runs an existing adapter.
  - Antigravity firing these hooks is **unverified**: no Antigravity session ran here, and a forum report says Stop does not fire on Windows. CI `lint:fidelity` and `lint:records` are the backstop.
- Rules and roles:
  - `AGENTS.md`: adapters name Gemini's mandated `.agents/` locations; step 3 adds `**Fidelity:**` for visual batches; Agent Skills lists `design-fidelity` and its trigger; the Validation table gets fidelity rows. Now 24,550 bytes.
  - `README.md`: the Hooks section adds Gemini and a "Design fidelity" subsection; MCP lists the Gemini config.
  - `design-to-delivery.md`: step 7 inventory and fidelity loop.
  - Implementer template: step 4 Fidelity and the report contents. Verifier template: re-run with `--out`.
  - The Pending migration lines "Gemini (Antigravity) client adapter" and "Design detail inventory" have landed and left the board.
- Tests:
  - `test:fidelity` 8/8.
  - `test:harness` 27/27: new `planFidelity`, the worktree gate (plan missing, field missing, exempt, spec missing, report missing, fresh, CRLF, stale, uncovered), the commit gate, a Claude stop blocking a visual edit, and the Gemini adapter (pre decisions, fail-closed, stop continue then stop, post).
- Note: `.gitignore` (mother template, `e920623`) keeps `docs/design/**/*.jpg` local, which covers both the design image and the fidelity JPEGs. Only `spec.json`, `report.json` and `report.md` are committed. `lint:fidelity` needs only the report hashes; the images are local evidence for the implementer, verifier and user on this machine. Documented in `spec-format.md`.
- Validators:
  - `npm.cmd test`: exit 0. Groups 33, 168, 3, 7, 18, 27, 18 and 8 pass; Theme Check 76 files with the 1 existing warning.
  - `npm.cmd run lint`: exit 0.
  - `doctor:agent`: exit 0.
  - `lint:fidelity` and `lint:merchant` (range `1bdff34..HEAD`): pass.
  - `lint:doc-paths` and `lint:records`: pass.

### Review 1 (2026-12-01): FAIL

1. Both gates accepted a hand-written report that held only the matching source hash; a changed spec passed; CI accepted a stale hash for a listed source when the changed file matched.
2. Claude and Codex skipped the gate after a second visual edit in a continued turn.
3. Bypasses: a deleted visual file, merge commits (`--no-merges`), `assets/gift-card.css` missing from the route, and a punctuation-only exemption reason (`n/a — —`).
4. `lint:records` did not require the report once execution had started.
5. Gemini: valid JSON without tool metadata or required arguments was allowed; SessionStart `systemMessage` must be `{ systemMessage: string }`; PostToolUse was planned but not registered.
6. The skill frontmatter key `when_to_use` is not part of the Agent Skills spec.

Proven by the reviewer: the live tool on the Hero (all artifacts; ring and CTA deltas within 1.5px), the connection failure exiting 1, scope, `AGENTS.md` at 24,550 bytes, CI wiring, and `dd629a2` flagged. Antigravity hook firing remains unverified.

### Correction round 1 (2026-12-01)

Done by the coordinator:
- F1: reports now carry `tool: fidelity/1`, `specHash`, `artifacts` (sha256 of every JPEG written) and `integrity` (sha256 over the canonical tool, specHash, sources, widths and artifacts). `verifyReport` (fidelity-core) checks the tool id, integrity, a compare width with a diff ratio, the spec hash and every source; locally it also checks that every artifact exists and matches. The worktree gate uses it with artifacts; `commitFailures` uses it at the commit (no artifacts, since images stay out of Git) and only verified reports cover files. The Hero report has been regenerated in this format.
- F2: `stopCheck` runs the gate on every stop, before the fingerprint short-circuit, and fails each new worktree state once (`state.gateFailedAt`). The Claude and Codex adapters now block in continued turns when there are failures.
- F3: a deleted visual file needs a verified report in the commit or a trailer. `fidelity-guard` includes merges, with combined-diff paths (`diff-tree -c`). `assets/gift-card.css` has been added to the visual route. Exemption reasons need a word of three or more letters (`meaningfulReason`), both in the plan field and in the trailer.
- F4: `lint:records` fails a plan whose `**Fidelity:**` spec exists and whose execution log has entries, when `report.json` is missing (`executionStarted`).
- F5: the Gemini PreToolUse denies when there is no tool name, or when a matched tool lacks its file or command argument. SessionStart emits `{ injectSteps: [{ systemMessage: { systemMessage } }] }`. PostToolUse is deliberately not registered: the Antigravity PostToolUse output is always `{}` and cannot carry route hints (comment in the adapter).
- F6: `when_to_use` is folded into `description`.
- Tests: `test:fidelity` 9/9, including `verifyReport` forgery, edits, missing compare, spec, stale, artifacts and reasons. New harness tests cover the plan field, the worktree gate (forged, spec change, artifact mismatch, CRLF, stale, uncovered, gift-card, generated CSS), the commit gate (stale other source, spec change, forged, deletions, reasons), a real-git `lint:fidelity` run with a merge conflict resolution, a second edit in a continued turn, the Gemini adapter, and `lint:records` requiring the report.

Antigravity session (2026-12-01) stopped on a real-world blocker without editing:
- Antigravity runs `.agents/hooks.json` commands with `.agents/` as the working directory, so `node .agents/gemini-hook.mjs` failed (`MODULE_NOT_FOUND .agents\.agents\gemini-hook.mjs`) and blocked every `run_command`. That is real evidence that PreToolUse fires on Windows.
- Its file tools are `write_file` and `edit_file` with a `Path` argument, which the matcher and adapter missed.
- SessionStart was not observed (same path error). Stop was not yet observed.

Coordinator fix after that report:
- `hooks.json` now calls `node gemini-hook.mjs …` and its matcher adds `write_file|edit_file`.
- The adapter adds both tools and the `Path` argument, and documents the working directory.
- `doctor:agent` resolves hook scripts relative to `.agents/`, and the README is updated.
- T1 is done: `stopCheck` returns `gateFailures`; in a continued turn the Claude and Codex adapters block only on those, while record failures keep the one-continuation rule. `test:harness` 29/29.

Remaining for the next session:
1. Add a harness assertion that the Gemini `write_file` / `edit_file` with `Path` to `templates/index.json` gives `force_ask`.
2. Run `npm.cmd test`, `npm.cmd run lint`, `doctor:agent`, and `lint:fidelity` / `lint:merchant` on `1bdff34..HEAD`.
3. Re-run the Antigravity observation (SessionStart, PreToolUse `force_ask` on templates/index.json without writing, Stop).
4. One correction review, preferably Codex, then the user's acceptance and the commit.

Earlier remaining list (now superseded by the list above):
- `test:harness` has 2 failures, "stop is silent on an unchanged diff and blocks structural record failures" and "codex stop: failures continue the turn once". Their cause is the broadened continued-turn blocking in the Claude and Codex adapters, which now also blocks on record failures. Intended fix: a continued turn blocks only for fidelity-gate failures. For example, `stopCheck` returns `gateFailures` separately, and the adapters block when continued only if that list is non-empty. Record failures keep their one-continuation behaviour.
- Full validation, the records update, and an observation of whether Antigravity fires the hooks.
