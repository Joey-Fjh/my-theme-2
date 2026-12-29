---
name: worst-case-data
description: Test a Shopify section, block or page with the hardest realistic content (long titles, missing images, one item, empty lists, large prices, long translations) and report what breaks. Use after building or largely changing a section that shows store data or merchant text, or when the user asks to stress-test one.
---

# Worst-Case Data

Demo content is chosen to make a layout look good. Find the realistic content that breaks it, before a merchant does. This skill finds and reports; it does not redesign.

## Rules

1. **Realistic, never nonsense.** Each value is something a merchant could enter, or a limit Shopify documents (check it through Shopify Dev MCP, do not quote one from memory). `aaaaaaaa` proves nothing.
2. **Change the content, not the component.** Replace text, images and items in the rendered page. Never edit CSS or markup to force a break.
3. **Write nothing to the store or the repository.** The changes live in the browser page and end with it. Never edit products, `templates/*.json` or settings for a test. When a case needs real data (a sold-out variant, a discount), look for a product that has it; if there is none, list the case as not tested.
4. **Report first.** Fix only what the user or the plan asks for. Truncate or wrap, hide or show an empty row: these are decisions for the user.

## Steps

1. **List the content.** Read the Liquid and note every value it shows: product fields, metafields, settings, block text, counts, prices, translated labels, and the number of items. Note which may be blank.
2. **Pick the cases** that apply from the table below. Spread them: one card with the long title, the next without an image.
3. **Apply them** on the running storefront (`shopify theme dev`) with Chrome DevTools MCP or a short `playwright-core` script in the system temp folder. Set `textContent` on the text elements, take out an image, or remove items from a list. For a state that Liquid decides (an empty list, a blank setting), open a page that really has it, because removing elements does not run Liquid.
4. **Check at 320, 390, 768 and 1440 px**, and once at 200% text size (root `font-size: 200%`). At each: horizontal overflow, text cut off or overlapping, controls pushed out of reach, uneven rows, empty gaps, labels without a value.
5. **Confirm each break against the original content** at the same width, so an existing problem is not blamed on the test value.

## Cases

| Content | Try |
| --- | --- |
| Product or article title | `Hand-Finished Architectural Acetate Frame with Titanium Temples, Limited Edition`; one word of 28 letters or more; two letters |
| Vendor, option, tag, menu label | `Tortoiseshell / Champagne Gradient`; a German label such as `Benachrichtigungseinstellungen` |
| Price | `$12,345,678.90`; sale price with compare-at and unit price together; `Rp 1.250.000.000,00` |
| Counts | 0, 1 (plural form), 1,284 |
| Images | none; very wide; very tall; transparent PNG |
| Lists | empty; 1 item; one more than a full row or page |
| Variants | one variant only; sold out; more than 20 values in one option |
| Rich text | one word; 2,000 characters; a list, a table and a long link |
| Metafields and settings | all blank; only some filled; heading filled and content blank |
| Customer input | a long email address without spaces; a cart quantity of 999 |

## Report

- **What broke**, worst first: severity (Broken, Ugly, Fragile), element, value, width, what happens, and the fix with its `file:line`.
- **Decisions for the user**, each with a recommendation.
- **What held**, in one or two lines.
- **Not tested**, with the reason.

Record the result in `docs/agent/context.md` when a plan is under execution. A break outside the plan's surface becomes one `docs/agent/backlog.md` line.
