# Work Board

The board is where work is discussed, researched and planned before it becomes a plan. Each topic carries its evidence, options and current leaning, and a status line (`discussing` or `awaiting user`, with the dates it was opened and last updated). When the user decides, the topic leaves the board in that change: into a plan in `docs/agent/context.md`, one line in `docs/agent/backlog.md`, a line under Pending migration, or deletion. Recording a plan does not authorize implementation. Project identity, scope, and overall status belong in `docs/project.md`; completed execution history belongs in Git.

Last updated: 2026-12-23.

## Topics

### Block split: which sections become blocks, and in what order

Status: discussing · Opened: 2026-12-23 · Updated: 2026-12-23

Step 4 of the 2026-12-16 direction. It must land before the merchant fills real content, because changing block types resets template content.

Evidence, counted from the section schemas on 2026-12-23:

| Section | Settings | Numbered settings | Blocks today |
| --- | --- | --- | --- |
| `brand-hero` | 26 | 15 | none |
| `product` | 18 | 14 | 11 types defined in the section |
| `collection` | 22 | 12 | none |
| `password` | 20 | 12 | none |
| `page` | 18 | 9 | none |
| `collections` | 17 | 8 | none |
| `search` | 16 | 8 | none |
| `product-story` | 10 | 4 | none |

`hero` accepts theme blocks and `frame-geometry` uses `_fit-option`. `material-detail`, `service-strip`, `process-steps`, `link-cards`, `support-cards`, `faq` and `footer` have section-defined blocks. `featured-frames`, `optician-endorsement` and `help-banner` have none.

Order (user, 2026-12-23): by page group. Round 1 splits `collection`, `collections`, `search`, `brand-hero` and `page`; round 2 `product` and `product-story`; round 3 `password` and the homepage sections.

Open: the split itself. For each round the coordinator proposes, per section, the blocks, what the merchant can add, remove and reorder, the blank state, the data source of each value and the template files that change, checked against Shopify's official documentation. `shopify-dev-mcp` must connect for that check. The round 1 proposal is next.

### Issues the user finds on the site

Status: awaiting user · Opened: 2026-12-23 · Updated: 2026-12-23

The user reports a page, a width and what is wrong; round 1 pages first (`docs/project.md`, 2026-12-23). The coordinator sorts each issue: a small fix joins the detail batch of its page's round; a structural one joins that round's block split; a content, configuration or platform one is named as such.

None reported yet.

### CI fails on a harness test on Linux

Status: awaiting user · Opened: 2026-12-23 · Updated: 2026-12-23

The CI runs sampled from 2026-12-01 to 2026-12-22 all fail on one test, "lint:fidelity walks real commits, including merge conflict resolutions" in `.agents/tools/harness/harness.test.mjs`: its merge commit aborts with "empty commit message" on the Linux runner. The same tests pass locally on Windows, and the theme's own checks pass. Leaning: fix the test. It is harness code, so the user approves it first.

### `test:layout` exception for the `shop.app` console message

Status: awaiting user · Opened: 2026-12-23 · Updated: 2026-12-23

`test:layout` exits 1 on every page because of one console message, `Framing 'https://shop.app/' violates …`, raised only on the local host (SP1, D4). The existing exception in `layout-check.config.json` matches HTTP issues only. Options: add an exception that matches this message only, or keep checking `newIssues` by hand in each batch. Leaning: add it, in its own commit. It is validator configuration, so the user approves it first.

## Pending migration

None. The seven lines approved on 2026-12-03 moved to their targets in HM1.

## Deferred ideas

- Shopify's `{% partial %}` tag (Liquid July '26 developer preview, 2026-07-21) for the search and collection grid, count and filter regions, once it leaves preview: today it needs a preview development store and adds `@shopify/partial-rendering`; the project's section refresh does the same job. A low-risk trial per `javascript-runtime.md`. Source: board topic "Search page", 2026-12-08.
- Figma or Stitch as the design-input relay: the spec names a source (a Figma file, frame and pinned version, or a Stitch export), and `fidelity` fetches and caches it. Build it only when a theme is actually designed on that platform. Figma API details must be verified from the official docs first. Estimate about 1 day. Source: board topic "Design input storage", 2026-12-01.
- Per-width design images: the spec's `design` accepts a map of width to image, so every width with a design is compared. Build it when the first multi-breakpoint design arrives. Estimate 2–3 h with tests. Source: same topic.
