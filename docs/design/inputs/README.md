# Design inputs

The versioned visual source for this theme: the images that `DESIGN.md` is measured from and that fidelity specs (`docs/design/fidelity/<batch>/spec.json`) compare against. Unlike every other image under `docs/design/`, files here are committed (`.gitignore` exception), so the fidelity loop runs on any clone. `.shopifyignore` excludes `docs/**`, so nothing here reaches the store. Fidelity captures stay local next to their spec.

## Rules

- **Flat folder, one file per page and breakpoint:** `<page>-<breakpoint>.<ext>`, lowercase kebab-case. The breakpoint is `desktop`, `tablet` or `mobile`, never a pixel width: canvas width and compare viewport differ.
- **Native canvas:** keep each design at its own canvas size. Spec boxes and `DESIGN.md` measurements are in that canvas's pixels, so never resize a listed file without re-measuring them.
- **Resolution floor:** the region a spec compares must be at least as large on the canvas as in the live capture at its compare width (captures use device scale factor 1).
- **Provenance lives in the table below,** not in file names: source tool, canvas size, whether upscaled, date. Update the table in the same change that adds or replaces a file.
- A page gets its own subfolder only when it has several inputs (Figma frames, crops).

## Files

| File | Page / breakpoint | Canvas | Source | Upscaled | Added |
| --- | --- | --- | --- | --- | --- |
| `home-desktop.png` | Home, desktop | 1642 × 3832 | AI-generated homepage image, supplied by the user (file dated 2026-11-24). Fidelity target: the build reproduces it | Yes: upscaled by the user from the AI output, not from the 548 × 1280 copy (user, 2026-12-01) | 2026-12-01 |
| `home-mobile/01.png` | Home, mobile: Header, Hero, start of 02 | 440 × 956 | AI-generated, supplied by the user; top-to-bottom segment. Design direction, not a pixel target: follow it, and propose fixes where the AI output is weak (user, 2026-12-01) | Yes: upscaled by the user from the AI output | 2026-12-01 |
| `home-mobile/02.png` | Home, mobile: 02 Frame Geometry & Fit, start of 03 | 851 × 1849 | AI-generated, supplied by the user; top-to-bottom segment. Design direction, not a pixel target: follow it, and propose fixes where the AI output is weak (user, 2026-12-01) | Yes: upscaled by the user from the AI output | 2026-12-01 |
| `home-mobile/03.png` | Home, mobile: 03 Material & Detail, start of 04 | 851 × 1849 | AI-generated, supplied by the user; top-to-bottom segment. Design direction, not a pixel target: follow it, and propose fixes where the AI output is weak (user, 2026-12-01) | Yes: upscaled by the user from the AI output | 2026-12-01 |
| `home-mobile/04.png` | Home, mobile: 04 Featured frames, service strip | 440 × 956 | AI-generated, supplied by the user; top-to-bottom segment. Design direction, not a pixel target: follow it, and propose fixes where the AI output is weak (user, 2026-12-01) | Yes: upscaled by the user from the AI output | 2026-12-01 |
| `home-mobile/05.png` | Home, mobile: 05 Optician Endorsement, service strip, Footer | 919 × 1711 | AI-generated, supplied by the user; top-to-bottom segment. Design direction, not a pixel target: follow it, and propose fixes where the AI output is weak (user, 2026-12-01) | Yes: upscaled by the user from the AI output | 2026-12-01 |
| `404-desktop.png` | 404, desktop | 2048 × 3072 | AI-generated, supplied by the user. Fidelity target for the main content; its header and footer differ from the homepage and are not targets (user, 2026-12-02) | Yes: upscaled by the user from the AI output (user, 2026-12-02) | 2026-12-02 |
| `404-mobile/404-mobile.png` | 404, mobile | 1702 × 3696 | AI-generated, supplied by the user. Design direction, not a pixel target (user, 2026-12-02) | Yes: upscaled by the user from the AI output (user, 2026-12-02) | 2026-12-02 |
| `cart-desktop.png` | Cart, desktop | 1440 × 2160 | AI-generated, supplied by the user. Its role (fidelity target or direction) is decided by the cart batch | Yes: upscaled by the user from the AI output (user, 2026-12-02) | 2026-12-02 |
| `cart-mobile/cart-mobile.png` | Cart, mobile | 851 × 1849 | AI-generated, supplied by the user. Design direction, not a pixel target | Yes: upscaled by the user from the AI output (user, 2026-12-02) | 2026-12-02 |
