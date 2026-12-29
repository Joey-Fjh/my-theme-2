// Pure helpers for the design fidelity tool: spec validation, design-to-live box mapping,
// pixel difference, and report freshness. No browser or file-system access here, so
// `fidelity.test.mjs` can cover every rule without a running storefront.
import crypto from 'node:crypto';

export const DEFAULT_DIFF_THRESHOLD = 48;

const BOX_KEYS = ['designBox'];
const SPACING_PROPERTY =
    /^(?:(?:row-|column-)?gap|(?:padding|margin)(?:-(?:top|right|bottom|left|(?:block|inline)(?:-start|-end)?))?)$/;

function snapRole(property) {
    if (property === 'font-size') return 'type';
    if (property === 'letter-spacing') return 'no role';
    if (typeof property === 'string' && SPACING_PROPERTY.test(property)) return 'spacing';
    return null;
}

function validateSnap(snap, label, errors) {
    if (!isPlainObject(snap)) {
        errors.push(`${label} must be an object with property and designPx`);
        return;
    }
    const unknown = Object.keys(snap).filter((key) => key !== 'property' && key !== 'designPx');
    if (unknown.length) errors.push(`${label} has unknown key(s): ${unknown.join(', ')}`);
    if (!snapRole(snap.property)) {
        errors.push(
            `${label}.property must be font-size, letter-spacing, gap, padding or margin (including longhands)`,
        );
        return;
    }
    if (!Number.isFinite(snap.designPx))
        errors.push(`${label}.designPx must be a finite number in design pixels`);
    else if (snap.designPx < 0 && !/^(margin|letter-spacing)/.test(snap.property))
        errors.push(`${label}.designPx cannot be negative for this property`);
}

export const OPEN_ACTIONS = ['click', 'hover', 'focus', 'press'];
const OPEN_ALLOWED_KEYS = new Set([...OPEN_ACTIONS, 'widths', 'waitFor']);

/** Returns `{ action, value }` for the action key on an `open` step, or null. */
export function openStepAction(step) {
    if (!isPlainObject(step)) return null;
    const action = OPEN_ACTIONS.find((key) => key in step);
    return action ? { action, value: step[action] } : null;
}

/** Returns `{ index, step }` entries from `steps` that apply at `width`, preserving original indices. */
export function openStepsForWidth(steps, width) {
    if (!Array.isArray(steps)) return [];
    const result = [];
    steps.forEach((step, index) => {
        if (!step.widths || step.widths.includes(width)) result.push({ index, step });
    });
    return result;
}

/** Formats the identifying prefix for an `open` step at a given width. */
export function openStepLabel(index, action, value, width) {
    return `open[${index}] (${action} "${value}") at ${width}px`;
}

/** Formats a fatal error message for an `open` step with its index, action, value, width and reason. */
export function openStepErrorMessage(index, action, value, width, reason) {
    return `${openStepLabel(index, action, value, width)}: ${reason}`;
}

/** First non-empty line of an Error or string, for compact fatal messages. */
export function firstErrorLine(error) {
    return String(error?.message || error || '')
        .split('\n')[0]
        .trim();
}

/** True when `target` is `activeElement` or contains it (mirrors the in-browser `focus` check). */
export function focusTargetHoldsFocus(target, activeElement) {
    if (!target || !activeElement) return false;
    return target === activeElement || (typeof target.contains === 'function' && target.contains(activeElement));
}

function isBox(value) {
    return (
        Array.isArray(value) &&
        value.length === 4 &&
        value.every((n) => Number.isFinite(n)) &&
        value[2] > value[0] &&
        value[3] > value[1]
    );
}

function isWidthList(value) {
    return (
        Array.isArray(value) && value.every((n) => Number.isInteger(n) && n >= 280 && n <= 3840)
    );
}

/**
 * Validates a fidelity spec. Returns a list of error strings (empty when valid).
 * A spec names one design region and the live element it maps to:
 *   batch, url, design, frame { selector, designBox [x0, y0, x1, y1] },
 *   compareWidths [..], captureWidths [..]?, pad [x, y]?, masks [..]?, fills [..]?,
 *   open [..]?, measure [..]?, sources [..], maxDiffRatio?
 */
export function validateSpec(spec) {
    const errors = [];
    if (!spec || typeof spec !== 'object') return ['spec must be a JSON object'];
    if (typeof spec.batch !== 'string' || !spec.batch.trim()) errors.push('batch is required');
    if (typeof spec.url !== 'string' || !spec.url.startsWith('/'))
        errors.push('url must be a path starting with "/"');
    if (typeof spec.design !== 'string' || !spec.design.trim())
        errors.push('design (image path) is required');
    if (!spec.frame || typeof spec.frame.selector !== 'string' || !spec.frame.selector.trim())
        errors.push('frame.selector is required');
    if (!spec.frame || !isBox(spec.frame.designBox))
        errors.push('frame.designBox must be [x0, y0, x1, y1] with x1 > x0 and y1 > y0');
    if (!isWidthList(spec.compareWidths) || spec.compareWidths.length === 0)
        errors.push('compareWidths must list at least one width between 280 and 3840');
    if (spec.captureWidths !== undefined && !isWidthList(spec.captureWidths))
        errors.push('captureWidths must list widths between 280 and 3840');
    else if (isWidthList(spec.compareWidths) && Array.isArray(spec.captureWidths)) {
        const both = spec.captureWidths.filter((width) => spec.compareWidths.includes(width));
        // Both modes write w<width>-live.jpg, so one width cannot be in both lists.
        if (both.length) errors.push(`widths ${both.join(', ')} are in both compareWidths and captureWidths`);
    }
    if (
        spec.pad !== undefined &&
        !(Array.isArray(spec.pad) && spec.pad.length === 2 && spec.pad.every((n) => n >= 0))
    )
        errors.push('pad must be [x, y] in design pixels');
    if (!Array.isArray(spec.sources) || spec.sources.length === 0)
        errors.push('sources must list the repository files this evidence covers');
    if (
        spec.maxDiffRatio !== undefined &&
        !(Number.isFinite(spec.maxDiffRatio) && spec.maxDiffRatio > 0 && spec.maxDiffRatio < 1)
    )
        errors.push('maxDiffRatio must be a fraction between 0 and 1');
    for (const [key, list] of [
        ['masks', spec.masks],
        ['fills', spec.fills],
        ['measure', spec.measure],
    ]) {
        if (list === undefined) continue;
        if (!Array.isArray(list)) {
            errors.push(`${key} must be a list`);
            continue;
        }
        list.forEach((item, index) => {
            const label = `${key}[${index}]`;
            if (!item || typeof item !== 'object') {
                errors.push(`${label} must be an object`);
                return;
            }
            if (key === 'masks' && !item.selector && !isBox(item.designBox))
                errors.push(`${label} needs a selector or a designBox`);
            if (key === 'fills' && (typeof item.selector !== 'string' || !isBox(item.designBox)))
                errors.push(`${label} needs a selector and a designBox`);
            if (key === 'measure' && (typeof item.name !== 'string' || typeof item.selector !== 'string'))
                errors.push(`${label} needs a name and a selector`);
            if (key === 'measure' && item.text !== undefined && typeof item.text !== 'boolean')
                errors.push(`${label}.text must be true or false`);
            if (key === 'measure' && item.snap !== undefined)
                validateSnap(item.snap, `${label}.snap`, errors);
            for (const boxKey of BOX_KEYS) {
                if (item[boxKey] !== undefined && !isBox(item[boxKey]))
                    errors.push(`${label}.${boxKey} must be [x0, y0, x1, y1]`);
            }
        });
    }
    if (spec.open !== undefined) {
        if (!Array.isArray(spec.open)) {
            errors.push('open must be a list');
        } else {
            const specWidths = new Set([
                ...(Array.isArray(spec.compareWidths) ? spec.compareWidths : []),
                ...(Array.isArray(spec.captureWidths) ? spec.captureWidths : []),
            ]);
            spec.open.forEach((step, index) => {
                const label = `open[${index}]`;
                if (!isPlainObject(step)) {
                    errors.push(`${label} must be an object`);
                    return;
                }
                const unknown = Object.keys(step).filter((key) => !OPEN_ALLOWED_KEYS.has(key));
                if (unknown.length) errors.push(`${label} has unknown key(s): ${unknown.join(', ')}`);
                const actions = OPEN_ACTIONS.filter((key) => key in step);
                if (actions.length === 0) {
                    errors.push(`${label} must set one action (${OPEN_ACTIONS.join(', ')})`);
                } else if (actions.length > 1) {
                    errors.push(`${label} must set only one action, found ${actions.join(', ')}`);
                } else {
                    const action = actions[0];
                    if (typeof step[action] !== 'string' || !step[action].trim())
                        errors.push(`${label}.${action} must be a non-empty string`);
                }
                if (step.waitFor !== undefined && (typeof step.waitFor !== 'string' || !step.waitFor.trim()))
                    errors.push(`${label}.waitFor must be a non-empty string`);
                if (step.widths !== undefined) {
                    if (
                        !Array.isArray(step.widths) ||
                        step.widths.length === 0 ||
                        !step.widths.every((n) => Number.isInteger(n))
                    ) {
                        errors.push(`${label}.widths must be a non-empty list of widths`);
                    } else {
                        const outside = step.widths.filter((w) => !specWidths.has(w));
                        if (outside.length)
                            errors.push(
                                `${label}.widths contains width(s) not in compareWidths or captureWidths: ${outside.join(', ')}`,
                            );
                    }
                }
            });
        }
    }
    return errors;
}

/** Scale from design pixels to CSS pixels for a live frame of `liveWidth`. */
export function designScale(designBox, liveWidth) {
    return liveWidth / (designBox[2] - designBox[0]);
}

/** Only the configured scales supply candidates. The lint allows additional CSS inputs. */
export function snapCandidates(properties, checks) {
    const names = Object.keys(properties)
        .filter((name) => properties[name])
        .sort();
    function steps({ scales }) {
        const patterns = scales.map((pattern) => pattern.split('*'));
        return names
            .filter((name) =>
                patterns.some(
                    ([prefix, suffix]) =>
                        name.startsWith(prefix) &&
                        name.endsWith(suffix) &&
                        name.length > prefix.length + suffix.length,
                ),
            )
            .map((name) => ({ name, value: properties[name] }));
    }
    return {
        type: steps(checks['stylesheet-font-size']),
        spacing: steps(checks['stylesheet-spacing']),
    };
}

/** Keep coincident steps and both sides of a midpoint, each with its own signed residual. */
export function nearestSteps(designCssPx, steps) {
    if (!steps.length) return [];
    const distance = ({ px }) => Math.abs(designCssPx - px);
    const min = Math.min(...steps.map(distance));
    const epsilon = Number.EPSILON * Math.max(1, Math.abs(designCssPx), min) * 4;
    return steps
        .filter((step) => distance(step) <= min + epsilon)
        .map(({ name, px }) => {
            const residualPx = designCssPx - px;
            return {
                name,
                px,
                residualPx,
                residualPercent:
                    designCssPx === 0 ? null : (residualPx / Math.abs(designCssPx)) * 100,
            };
        });
}

/** Snap the scaled design target independently of what the live element currently uses. */
export function compareSnap(snap, scale, live, scales) {
    const role = snapRole(snap.property);
    const designCssPx = snap.designPx * scale;
    const nearest = nearestSteps(designCssPx, scales[role] ?? []);
    return {
        property: snap.property,
        designPx: snap.designPx,
        designCssPx,
        live,
        ...(role === 'no role' ? { role } : {}),
        nearest,
    };
}

/**
 * Maps a design-space box to live page coordinates, given the frame's design box, the
 * live frame rect ({ x, y }) and the scale.
 */
export function designToLive(box, frameBox, frameRect, scale) {
    return {
        x: frameRect.x + (box[0] - frameBox[0]) * scale,
        y: frameRect.y + (box[1] - frameBox[1]) * scale,
        width: (box[2] - box[0]) * scale,
        height: (box[3] - box[1]) * scale,
    };
}

/** The capture region: the frame plus `pad` design pixels on each side, in both spaces. */
export function captureRegions(frameBox, frameRect, scale, pad = [0, 0]) {
    const [padX, padY] = pad;
    const design = [frameBox[0] - padX, frameBox[1] - padY, frameBox[2] + padX, frameBox[3] + padY];
    const live = designToLive(design, frameBox, frameRect, scale);
    return {
        design,
        live: {
            x: Math.round(live.x),
            y: Math.round(live.y),
            width: Math.round(live.width),
            height: Math.round(live.height),
        },
    };
}

/**
 * Cuts the capture region to what the live page can show and takes the same strip off the design
 * crop, so both sides keep one scale. `page` is { width, height } in CSS pixels. Returns
 * { design, live, cut } where `cut` is the strip per side in CSS pixels, or null when nothing
 * is cut.
 */
export function fitRegions({ design, live }, page, scale) {
    const left = Math.max(0, -live.x);
    const top = Math.max(0, -live.y);
    const right = Math.max(0, live.x + live.width - page.width);
    const bottom = Math.max(0, live.y + live.height - page.height);
    if (!(left || top || right || bottom)) return { design, live, cut: null };
    return {
        design: [
            design[0] + left / scale,
            design[1] + top / scale,
            design[2] - right / scale,
            design[3] - bottom / scale,
        ],
        live: {
            x: live.x + left,
            y: live.y + top,
            width: live.width - left - right,
            height: live.height - top - bottom,
        },
        cut: { left, top, right, bottom },
    };
}

/**
 * Pixel difference between two RGBA buffers of the same size. `masks` are rectangles in the
 * buffer's own pixel space ({ x, y, width, height }) that are excluded. A pixel counts as
 * different when its luminance differs by more than `threshold` (0-255).
 * Also returns `heat`, an RGBA buffer (red where different, faded original elsewhere).
 * Serialisable: `fidelity.mjs` runs this same function inside the browser via toString().
 */
export function diffPixels(a, b, width, height, masks, threshold) {
    const heat = new Uint8ClampedArray(width * height * 4);
    let compared = 0;
    let different = 0;
    const inMask = (x, y) =>
        masks.some((m) => x >= m.x && x < m.x + m.width && y >= m.y && y < m.y + m.height);
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            const la = 0.299 * a[i] + 0.587 * a[i + 1] + 0.114 * a[i + 2];
            const lb = 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2];
            if (inMask(x, y)) {
                heat[i] = heat[i + 1] = heat[i + 2] = 235;
                heat[i + 3] = 255;
                continue;
            }
            compared++;
            const delta = Math.abs(la - lb);
            if (delta > threshold) {
                different++;
                heat[i] = 230;
                heat[i + 1] = 30;
                heat[i + 2] = 30;
            } else {
                const faded = 200 + lb * 0.2;
                heat[i] = heat[i + 1] = heat[i + 2] = faded;
            }
            heat[i + 3] = 255;
        }
    }
    return { compared, different, ratio: compared ? different / compared : 0, heat };
}

export function sha256(text) {
    return crypto.createHash('sha256').update(text).digest('hex');
}

// Source fingerprint: line endings normalised, so a Windows checkout (CRLF) and the Git blob
// (LF) of the same file hash alike.
export function sourceHash(text) {
    return sha256(String(text).replace(/\r\n/g, '\n'));
}

/**
 * Report freshness: every listed source must still hash to what the report recorded.
 * `readFile(relative)` returns the file's current text or null when it is missing.
 * Returns a list of stale or missing source paths.
 */
export function staleSources(report, readFile) {
    const stale = [];
    const recorded = report?.sources || {};
    const names = Object.keys(recorded);
    if (names.length === 0) return ['(report lists no sources)'];
    for (const relative of names) {
        const text = readFile(relative);
        if (text === null || sourceHash(text) !== recorded[relative]) stale.push(relative);
    }
    return stale;
}

export const TOOL_ID = 'fidelity/1';

/** Hex characters of the spec's source hash that a plan records as its lock. */
export const LOCK_LENGTH = 16;

/** The lock a plan records for a spec: a prefix of the spec's source hash. */
export function specLock(specText) {
    return sourceHash(specText).slice(0, LOCK_LENGTH);
}

/** True when `lock` (12 to 64 hex characters) is a prefix of `specHash`. */
export function lockMatches(lock, specHash) {
    return (
        typeof lock === 'string' &&
        typeof specHash === 'string' &&
        /^[0-9a-f]{12,64}$/i.test(lock) &&
        specHash.startsWith(lock.toLowerCase())
    );
}

// The report must compare the design image the spec names, and that image must still be the
// one the run read. `readBinary` is optional: without it only the recorded fields are checked.
function designProblems(report, spec, readBinary) {
    if (!isPlainObject(spec)) return [];
    if (typeof spec.design !== 'string' || !spec.design.trim()) return ['spec names no design image'];
    const problems = [];
    if (report.design !== spec.design)
        problems.push(`report compares ${report.design || 'no design image'}, the spec names ${spec.design}`);
    if (typeof report.designHash !== 'string') {
        problems.push('report has no design image hash (re-run npm.cmd run fidelity)');
    } else if (readBinary && report.design === spec.design) {
        const buffer = readBinary(spec.design);
        if (!buffer) problems.push(`design image ${spec.design} is missing`);
        else if (sha256(buffer) !== report.designHash)
            problems.push(`design image ${spec.design} changed after the report was taken`);
    }
    return problems;
}

function canonical(value) {
    if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
    if (value && typeof value === 'object') {
        return `{${Object.keys(value)
            .sort()
            .filter((key) => value[key] !== undefined)
            .map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`)
            .join(',')}}`;
    }
    return JSON.stringify(value);
}

/**
 * Integrity hash over the fields a report proves: tool id, spec hash, source hashes, the
 * per-width results and the artifact hashes. The tool writes it; the gates recompute it, so a
 * hand-edited report (changed hashes, dropped widths) no longer verifies. This guards against
 * skipped or stale runs, not against someone deliberately re-implementing the tool.
 */
export function reportIntegrity(report) {
    return sha256(
        canonical({
            tool: report.tool,
            specHash: report.specHash,
            // Covered together; a pre-FL1 report (no designHash) keeps its original integrity hash.
            design: report.designHash === undefined ? undefined : report.design,
            designHash: report.designHash,
            sources: report.sources,
            widths: report.widths,
            artifacts: report.artifacts,
        }),
    );
}

// Letters only (Unicode \p{L}), so punctuation such as "—" or "。" never counts.
const REASON = /\p{L}{3,}|\p{Script=Han}{2,}/u;

/** An exemption reason must say something: a word of three letters, or two Han characters. */
export function meaningfulReason(text) {
    return REASON.test(String(text || ''));
}

/**
 * Verifies a report against the current spec and sources. `read(relative)` returns text or
 * null; `readBinary(relative)` returns a Buffer or null (artifacts, relative to the report
 * directory `reportDir`). With `requireArtifacts`, every listed artifact must exist and match
 * (local runs; CI has no captures because they stay out of Git). The design image is committed
 * under docs/design/inputs/, so whenever `readBinary` is given (locally and in CI) it must still
 * hash to the report's `designHash`.
 * Returns a list of problems (empty when the report proves a current run).
 */
export function verifyReport(report, { specText, read, readBinary, reportDir, requireArtifacts, legacyDesign = false }) {
    if (!isPlainObject(report) || report.tool !== TOOL_ID) return ['report was not written by the fidelity tool'];
    const shape = [];
    if (!Array.isArray(report.widths) || !report.widths.every(isPlainObject)) shape.push('widths is not a list of results');
    if (!isPlainObject(report.sources)) shape.push('sources is not an object');
    if (!isPlainObject(report.artifacts)) shape.push('artifacts is not an object');
    if (shape.length) return shape.map((problem) => `report ${problem}`);

    const problems = [];
    if (report.integrity !== reportIntegrity(report)) problems.push('report integrity does not verify (edited by hand?)');
    let spec = null;
    if (specText === null || specText === undefined) problems.push('spec is missing');
    else {
        if (report.specHash !== sourceHash(specText)) problems.push('spec changed after the report was taken');
        try {
            spec = JSON.parse(specText);
        } catch {
            problems.push('spec is not valid JSON');
        }
    }
    const compare = report.widths.filter((w) => w.mode === 'compare');
    if (compare.length === 0 || compare.some((w) => typeof w.diffRatio !== 'number'))
        problems.push('report has no compare width with a measured diff ratio');
    for (const { width, comparedPixels } of compare) {
        if (!(comparedPixels > 0)) problems.push(`width ${width} compared no pixels (are the masks covering everything?)`);
    }
    // `legacyDesign` (only for a parent commit's report in the deletion rule) accepts a report
    // written before design hashing; a report that carries the fields is still checked.
    const legacy = legacyDesign && report.designHash === undefined;
    if (spec) problems.push(...widthProblems(report, spec), ...(legacy ? [] : designProblems(report, spec, readBinary)));
    const stale = staleSources(report, read);
    if (stale.length) problems.push(`sources changed after the report was taken: ${stale.join(', ')}`);
    if (requireArtifacts) {
        const artifacts = Object.entries(report.artifacts);
        if (artifacts.length === 0) problems.push('report lists no artifacts');
        for (const [name, hash] of artifacts) {
            const buffer = readBinary(`${reportDir}/${name}`);
            if (!buffer) problems.push(`artifact ${name} is missing`);
            else if (sha256(buffer) !== hash) problems.push(`artifact ${name} does not match the report`);
            else if (!isJpeg(buffer)) problems.push(`artifact ${name} is not a JPEG`);
        }
    }
    return problems;
}

function isPlainObject(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

/** A JPEG starts with the SOI marker (FF D8 FF) and ends with EOI (FF D9). */
export function isJpeg(buffer) {
    const n = buffer.length;
    return n >= 5 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff && buffer[n - 2] === 0xff && buffer[n - 1] === 0xd9;
}

/** Artifact names the tool writes for one width (see fidelity.mjs). */
export function widthArtifacts(width, mode) {
    const kinds = mode === 'compare' ? ['live', 'design', 'side', 'overlay', 'diff'] : ['live'];
    return kinds.map((kind) => `w${width}-${kind}.jpg`);
}

// Every width the spec asks for must be in the report with its mode and its artifacts listed,
// so a run cut short, or a report trimmed to one width, does not verify.
function widthProblems(report, spec) {
    const problems = [];
    if (!isPlainObject(spec)) return ['spec is not an object'];
    if (!Array.isArray(spec.compareWidths)) problems.push('spec compareWidths is not a list');
    if (spec.captureWidths !== undefined && !Array.isArray(spec.captureWidths))
        problems.push('spec captureWidths is not a list');
    if (problems.length) return problems;
    const wanted = [
        ...(spec.compareWidths || []).map((width) => [width, 'compare']),
        ...(spec.captureWidths || []).map((width) => [width, 'capture']),
    ];
    for (const [width, mode] of wanted) {
        const result = report.widths.find((w) => w.width === width);
        if (!result) {
            problems.push(`width ${width} is missing from the report`);
            continue;
        }
        if (result.mode !== mode) problems.push(`width ${width} was run as ${result.mode}, the spec asks for ${mode}`);
        if (mode === 'compare' && typeof result.diffRatio !== 'number') problems.push(`width ${width} has no diff ratio`);
        const missing = widthArtifacts(width, mode).filter((name) => !(name in report.artifacts));
        if (missing.length) problems.push(`width ${width} lists no ${missing.join(', ')}`);
        if (mode === 'compare') problems.push(...textProblems(result, spec));
    }
    return problems;
}

// A text measure exists to prove the size of the text, so one without a result proves nothing.
// The tool writes one result per `measure` item, in the spec's order.
function textProblems({ width, measures }, spec) {
    if (!Array.isArray(spec.measure)) return [];
    return spec.measure.flatMap((item, index) => {
        if (!item?.text) return [];
        const result = Array.isArray(measures) ? measures[index] : undefined;
        return result?.name === item.name && result.live ? [] : [`width ${width} did not measure the text "${item.name}"`];
    });
}

/**
 * Measured box of a live element relative to the frame, compared with its design box. A text
 * measure compares x and width only: the live height is the line box, the design's is the ink.
 */
export function compareMeasure(item, liveRect, frameRect, frameBox, scale) {
    const live = {
        x: +(liveRect.x - frameRect.x).toFixed(1),
        y: +(liveRect.y - frameRect.y).toFixed(1),
        width: +liveRect.width.toFixed(1),
        height: +liveRect.height.toFixed(1),
    };
    if (!item.designBox) return { name: item.name, live };
    const expected = designToLive(item.designBox, frameBox, { x: 0, y: 0 }, scale);
    const target = {
        x: +expected.x.toFixed(1),
        y: +expected.y.toFixed(1),
        width: +expected.width.toFixed(1),
        height: +expected.height.toFixed(1),
    };
    const delta = {
        x: +(live.x - target.x).toFixed(1),
        y: +(live.y - target.y).toFixed(1),
        width: +(live.width - target.width).toFixed(1),
        height: +(live.height - target.height).toFixed(1),
    };
    if (item.text) {
        delete delta.y;
        delete delta.height;
    }
    return { name: item.name, live, design: target, delta, ...(item.text ? { text: true } : {}) };
}

/**
 * Whether the fidelity tool should attempt to unlock a storefront password gate.
 * Skips unlock when the spec's target pathname is `/password` (exact path), and requires
 * unlock when a non-password target lands on a password page.
 */
export function shouldUnlockPassword(targetUrl, currentUrl) {
    const targetPath = new URL(targetUrl, 'http://localhost').pathname.replace(/\/+$/, '') || '/';
    if (targetPath === '/password') return false;
    const currentPath = new URL(currentUrl, 'http://localhost').pathname;
    return currentPath.includes('password');
}
