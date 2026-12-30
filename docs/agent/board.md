# Work Board

The board is where work is discussed, researched and planned before it becomes a plan. Each topic carries its evidence, options and current leaning, and a status line (`discussing` or `awaiting user`, with the dates it was opened and last updated). When the user decides, the topic leaves the board in that change: into a plan in `docs/agent/context.md`, one line in `docs/agent/backlog.md`, or deletion. Recording a plan does not authorize implementation. Project identity, scope, and overall status belong in `docs/project.md`; completed execution history belongs in Git.

Last updated: 2026-12-30.

## Topics

### Homepage motion

Status: discussing · Opened: 2026-12-29 · Updated: 2026-12-29

First answers of the user (2026-12-29), not a decision to build: motion on the hero annotation lines, the frame dimension lines, the material mosaic and the endorsement. The discussion waits until the product card batches are finished.

- `DESIGN.md` (Motion, "Static chrome") keeps the hero ring, the arcs and the dimension lines static. Motion on the dimension lines needs that rule changed by the user. The hero annotation lines are not named there, but hero text must be visible without waiting for an animation.
- GSAP has no consumer. CSS is the default for simple motion; GSAP needs a separate approval.
- Open: what moves, when it starts, how often, and whether phones get it. Leaning: settle these with `/grill-me`, if the user agrees.

### Issues the user finds on the site

Status: awaiting user · Opened: 2026-12-23 · Updated: 2026-12-29

The user reports a page, a width and what is wrong, phone width first. The coordinator sorts each issue: small fixes are done together under a short plan; a structural one gets its own plan; a content, configuration or platform one is named as such.

None reported. The user checks all pages once, at the final browser pass (user, 2026-12-23).

## Deferred ideas

- Shopify's `{% partial %}` tag (Liquid July '26 developer preview, 2026-07-21) for the search and collection grid, count and filter regions, once it leaves preview: today it needs a preview development store and adds `@shopify/partial-rendering`; the project's section refresh does the same job. A low-risk trial per `javascript-runtime.md`. Source: board topic "Search page", 2026-12-08.
- Figma or Stitch as the design-input relay: the spec names a source (a Figma file, frame and pinned version, or a Stitch export), and `fidelity` fetches and caches it. Build it only when a theme is actually designed on that platform. Figma API details must be verified from the official docs first. Estimate about 1 day. Source: board topic "Design input storage", 2026-12-01.
- Per-width design images: the spec's `design` accepts a map of width to image, so every width with a design is compared. Build it when the first multi-breakpoint design arrives. Estimate 2–3 h with tests. Source: same topic.
- Product disclosures (Shopify's structured safety and compliance notes, `shopify.disclosure` metafield): a section on the product page that renders only when a product has them; Horizon and Dawn both ship one. Worth adding only if the store sells goods that need such notes (for example Proposition 65 or choking hazard). Source: product page research, 2026-12-29.
