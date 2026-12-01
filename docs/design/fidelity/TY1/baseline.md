# TY1 baseline — Hero copy before the typography rework

Taken by the coordinator on 2026-12-01 from `http://127.0.0.1:9292/` at commit `395ae4d`, with default settings and the current `templates/index.json`. Chrome DevTools read computed styles from the text element of each child of `.hero__copy`. Box is `[x, y, width, height]` in CSS px, from the child's bounding rect.

The rework must reproduce every row: the same family, weight, style and transform; size, line-height and letter-spacing within 0.1 px; boxes within 1 px. The narrow pass ran at 500 px because Chrome will not size its window below that. The fidelity tool's own 375 capture covers 375.

## 1440

| Child | Old preset | New preset | Tag | Family | Size | Weight | Style | Line-height | Letter-spacing | Transform | Box |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kicker | `mono` | `h6` | P | Roboto Mono | 15px | 700 | normal | 21px | 1.2px | uppercase | 107, 152, 214, 42 |
| Dash | — | — | SPAN | — | — | — | — | — | — | — | 107, 222, 32, 1 |
| Wordmark | `wordmark` | `h1` | H1 | Inter | 79.86px | 700 | italic | 80.8183px | -1.5972px | uppercase | 107, 276, 431, 81 |
| Descriptor | `descriptor` | `h2` | P | Inter | 73.8705px | 300 | italic | 68.2563px | -1.47741px | uppercase | 107, 358, 605, 137 |
| Lede | `lede` | `h4` | P | Roboto Mono | 15.972px | 700 | normal | 22.3608px | 1.27776px | uppercase | 107, 532, 432, 45 |
| Body | `body` | `paragraph` | P | Inter | 16.5044px | 400 | normal | 23.1062px | normal | none | 107, 604, 404, 69 |
| CTA | — | — | DIV | Inter | 16px | 400 | normal | 22.4px | normal | none | 107, 710, 326, 51 |

## 500

| Child | Old preset | New preset | Tag | Family | Size | Weight | Style | Line-height | Letter-spacing | Transform | Box |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kicker | `mono` | `h6` | P | Roboto Mono | 12px | 700 | normal | 16.8px | 0.96px | uppercase | 27, 72, 171, 34 |
| Dash | — | — | SPAN | — | — | — | — | — | — | — | 27, 115, 24, 1 |
| Wordmark | `wordmark` | `h1` | H1 | Inter | 39.813px | 700 | italic | 40.2908px | -0.79626px | uppercase | 27, 126, 215, 40 |
| Descriptor | `descriptor` | `h2` | P | Inter | 33.178px | 300 | italic | 30.6565px | -0.66356px | uppercase | 27, 167, 403, 31 |
| Lede | `lede` | `h4` | P | Roboto Mono | 13px | 700 | normal | 18.2px | 1.04px | uppercase | 27, 207, 432, 36 |
| Body | `body` | `paragraph` | P | Inter | 14px | 400 | normal | 19.6px | normal | none | 27, 253, 343, 59 |
| CTA | — | — | DIV | Inter | 16px | 400 | normal | 22.4px | normal | none | 27, 322, 432, 51 |

## Measuring script

Run in the page with Chrome DevTools at each width:

```js
() => [...document.querySelectorAll('.hero__copy > *')].map((el) => {
  const r = el.getBoundingClientRect();
  const t = el.querySelector('h1,h2,h3,h4,h5,h6,p') || el;
  const c = getComputedStyle(t);
  return { cls: el.className, tag: t.tagName, family: c.fontFamily.split(',')[0], size: c.fontSize,
    weight: c.fontWeight, style: c.fontStyle, lh: c.lineHeight, ls: c.letterSpacing,
    tt: c.textTransform, box: [r.x, r.y, r.width, r.height].map(Math.round) };
})
```
