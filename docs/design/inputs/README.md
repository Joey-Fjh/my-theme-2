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
| `home-desktop.png` | Home, desktop | 1642 × 3832 | AI-generated homepage image, supplied by the user (file dated 2026-11-24) | Unconfirmed: original export or an upscale of the 548 × 1280 copy; treat 1 px detail as approximate until confirmed | 2026-12-01 |
