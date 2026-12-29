# Upstream provenance

| Field | Value |
| --- | --- |
| Upstream repository | https://github.com/mattpocock/skills |
| Adapted from revision | `558baad362af1352fb24c7998d758ba15ed8d581` |
| Upstream path | `skills/productivity/grill-me/` and `skills/productivity/grilling/`; `LICENSE` from the repository root |
| Retrieved | 2026-12-29 |
| License | MIT License (see `LICENSE` in this directory) |

## Project changes

`SKILL.md` is an adaptation, not a copy (user, 2026-12-29). `agents/openai.yaml` is unchanged; it stops Codex from starting the skill by itself.

- The two upstream skills are one file.
- Questions use the client's question tool where there is one.
- The agent looks facts up itself, because the coordinator does not start subagents on its own (`AGENTS.md`).
- Only decisions that change the result are asked, not every branch.
