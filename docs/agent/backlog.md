# Backlog

Accepted work that no batch has taken yet. One line per item: `- <item>. Source: <batch or date>. Surface: <files, sections or pages>.`, plus the governing decision when there is one. An item leaves this file when a batch plan takes it into `docs/agent/context.md`; finished work leaves no record here (history is in Git). Undecided matters stay on `docs/agent/board.md`.

Last updated: 2026-11-29.

- Defer carousel to a future batch. Source: 2026-11-24 user decision. Surface: homepage sections and `templates/index.json`.
- Rebuild the homepage sections on the theme-block model, one section per batch, correcting design fidelity and mobile layout: line system in section frames, private `_` blocks for section items, no merchant-facing copy on the storefront (currently shown by Optician Endorsement), and a `templates/index.json` rewrite under its own authorization. Source: 2026-11-29 user decision; supersedes the open AL-14/AL-15 sign-off. Surface: homepage sections, new `blocks/_*.liquid`, `templates/index.json`, locales.
- Reconcile the `DESIGN.md` body line-height (~1.4, also the `lede` role) with the `body_line_height` schema default of 1.6, and decide whether presets need their own line-height. Source: AL-B1 review 1, finding F5 (2026-11-29). Surface: `DESIGN.md`, `config/settings_schema.json`, possibly `config/settings_data.json` under its own authorization.
- Guard the global `--font-heading-weight` and `--font-heading-light-weight` in `snippets/css-variables.liquid` so they never name a heading weight whose face was not emitted (they emit `settings.heading_weight` even when `font_modify` returns nil). Pre-existing. Source: AL-B1 correction review (2026-11-29). Surface: `snippets/css-variables.liquid`, every `title-*` consumer.
