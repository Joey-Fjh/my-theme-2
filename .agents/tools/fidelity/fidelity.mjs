#!/usr/bin/env node
/**
 * Design fidelity tool. Captures a live section from `shopify theme dev` and compares it with
 * the matching region of the design image.
 *
 *   npm.cmd run fidelity -- docs/design/fidelity/<batch>/spec.json [--out <dir>]
 *   npm.cmd run fidelity -- docs/design/fidelity/<batch>/spec.json --lock
 *
 * `--lock` prints the plan's `**Fidelity:**` line with the spec's lock and exits without a
 * browser; the gates fail once the spec no longer matches that lock.
 *
 * Writes next to the spec (or into --out, for read-only reviews that must not touch the
 * committed evidence): per compare width a live capture, the scaled design crop, a
 * side-by-side, a 50% overlay and a difference heat map (JPEG); per capture-only width a live
 * capture; plus report.json and report.md. The report records a hash of every spec source so
 * the harness can tell when the evidence is stale. Exits non-zero when the storefront cannot
 * be reached, a selector is missing, or (when the spec sets maxDiffRatio) a width exceeds it.
 *
 * Optional env: FIDELITY_BASE_URL (falls back to LAYOUT_BASE_URL, then the layout-check
 * config), STOREFRONT_PASSWORD. Images are decoded and compared inside the browser, so the
 * tool needs no image library beyond playwright-core.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, errors as playwrightErrors } from 'playwright-core';
import {
    DEFAULT_DIFF_THRESHOLD,
    captureRegions,
    compareMeasure,
    compareSnap,
    designScale,
    designToLive,
    diffPixels,
    fitRegions,
    firstErrorLine,
    openStepAction,
    openStepErrorMessage,
    openStepsForWidth,
    TOOL_ID,
    reportIntegrity,
    sha256,
    shouldUnlockPassword,
    snapCandidates,
    sourceHash,
    specLock,
    validateSpec,
} from './fidelity-core.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.join(__dirname, '../../..');
const ENV_PATH = path.join(REPO_ROOT, '.env');
if (fs.existsSync(ENV_PATH)) process.loadEnvFile(ENV_PATH);
const LAYOUT_CONFIG = path.join(REPO_ROOT, '.agents/tools/layout-check/layout-check.config.json');
const VIEWPORT_HEIGHT = 1000;
const OPEN_WAIT_TIMEOUT_MS = 5000;

class FatalError extends Error {}

function baseUrl() {
    if (process.env.FIDELITY_BASE_URL) return process.env.FIDELITY_BASE_URL;
    if (process.env.LAYOUT_BASE_URL) return process.env.LAYOUT_BASE_URL;
    return JSON.parse(fs.readFileSync(LAYOUT_CONFIG, 'utf8')).baseUrl;
}

function repoPath(relative) {
    return path.join(REPO_ROOT, relative);
}

function dataUrl(filePath, bytes = fs.readFileSync(filePath)) {
    const ext = path.extname(filePath).toLowerCase();
    const type = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
    return `data:${type};base64,${bytes.toString('base64')}`;
}

// Every image the tool writes is hashed into the report, so the gate can tell a real run
// from a hand-written report.
const ARTIFACTS = {};

function saveArtifact(filePath, buffer) {
    fs.writeFileSync(filePath, buffer);
    ARTIFACTS[path.basename(filePath)] = sha256(buffer);
}

function writeDataUrl(filePath, url) {
    saveArtifact(filePath, Buffer.from(url.split(',')[1], 'base64'));
}

async function unlockPassword(page, targetUrl) {
    if (!shouldUnlockPassword(targetUrl, page.url())) return;
    const password = process.env.STOREFRONT_PASSWORD;
    if (!password)
        throw new FatalError('Storefront password page detected. Set STOREFRONT_PASSWORD (never commit it).');
    await page.fill('input[name="password"]', password);
    await Promise.all([page.waitForNavigation(), page.press('input[name="password"]', 'Enter')]);
}

// One blank page does all image work: crop, scale, diff and compose, via canvas.
async function imaging(browser) {
    const page = await browser.newPage();
    await page.setContent('<!doctype html><title>fidelity imaging</title>');
    return page;
}

async function cropDesign(imagePage, designUrl, box, outWidth, outHeight) {
    return imagePage.evaluate(
        async ({ designUrl, box, outWidth, outHeight }) => {
            const img = new Image();
            img.src = designUrl;
            await img.decode();
            const canvas = document.createElement('canvas');
            canvas.width = outWidth;
            canvas.height = outHeight;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, outWidth, outHeight);
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, box[0], box[1], box[2] - box[0], box[3] - box[1], 0, 0, outWidth, outHeight);
            return canvas.toDataURL('image/jpeg', 0.9);
        },
        { designUrl, box, outWidth, outHeight },
    );
}

async function compose(imagePage, { liveUrl, designUrl, masks, threshold }) {
    return imagePage.evaluate(
        async ({ liveUrl, designUrl, masks, threshold, diffSource }) => {
            const diff = new Function(`return (${diffSource})`)();
            const load = async (src) => {
                const img = new Image();
                img.src = src;
                await img.decode();
                return img;
            };
            const [live, design] = await Promise.all([load(liveUrl), load(designUrl)]);
            const w = live.naturalWidth;
            const h = live.naturalHeight;
            const canvas = (cw, ch) => {
                const c = document.createElement('canvas');
                c.width = cw;
                c.height = ch;
                return c;
            };
            const pixels = (img) => {
                const c = canvas(w, h);
                const ctx = c.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                return ctx.getImageData(0, 0, w, h).data;
            };
            const result = diff(pixels(design), pixels(live), w, h, masks, threshold);

            const heat = canvas(w, h);
            heat.getContext('2d').putImageData(new ImageData(result.heat, w, h), 0, 0);

            const side = canvas(w * 2 + 12, h);
            const sctx = side.getContext('2d');
            sctx.fillStyle = '#e5484d';
            sctx.fillRect(0, 0, side.width, h);
            sctx.drawImage(design, 0, 0, w, h);
            sctx.drawImage(live, w + 12, 0, w, h);

            const overlay = canvas(w, h);
            const octx = overlay.getContext('2d');
            octx.drawImage(design, 0, 0, w, h);
            octx.globalAlpha = 0.5;
            octx.drawImage(live, 0, 0, w, h);

            return {
                compared: result.compared,
                different: result.different,
                ratio: result.ratio,
                side: side.toDataURL('image/jpeg', 0.82),
                overlay: overlay.toDataURL('image/jpeg', 0.82),
                heat: heat.toDataURL('image/jpeg', 0.82),
                live: (() => {
                    const c = canvas(w, h);
                    c.getContext('2d').drawImage(live, 0, 0);
                    return c.toDataURL('image/jpeg', 0.85);
                })(),
            };
        },
        { liveUrl, designUrl, masks, threshold, diffSource: diffPixels.toString() },
    );
}

async function runOpenSteps(page, spec, width) {
    const scheduled = openStepsForWidth(spec.open, width);
    if (scheduled.length === 0) return [];
    const ran = [];
    for (const { index, step } of scheduled) {
        const { action, value } = openStepAction(step);
        if (action === 'press') {
            try {
                await page.keyboard.press(value);
            } catch (error) {
                throw new FatalError(
                    openStepErrorMessage(index, action, value, width, `action failed (${firstErrorLine(error)})`),
                );
            }
        } else {
            let matches;
            try {
                matches = await page.locator(value).count();
            } catch (error) {
                throw new FatalError(
                    openStepErrorMessage(
                        index,
                        action,
                        value,
                        width,
                        `invalid selector "${value}" (${firstErrorLine(error)})`,
                    ),
                );
            }
            if (matches === 0)
                throw new FatalError(
                    openStepErrorMessage(index, action, value, width, `selector "${value}" matched nothing`),
                );
            let handle = null;
            try {
                handle = await page.locator(value).first().elementHandle({ timeout: OPEN_WAIT_TIMEOUT_MS });
                if (!handle) {
                    throw new FatalError(
                        openStepErrorMessage(index, action, value, width, `selector "${value}" matched nothing`),
                    );
                }
                if (action === 'click') await handle.click({ timeout: OPEN_WAIT_TIMEOUT_MS });
                else if (action === 'hover') await handle.hover({ timeout: OPEN_WAIT_TIMEOUT_MS });
                else if (action === 'focus') {
                    await handle.focus();
                    const holdsFocus = await handle.evaluate(
                        (el) => el === document.activeElement || el.contains(document.activeElement),
                    );
                    if (!holdsFocus) {
                        throw new FatalError(
                            openStepErrorMessage(
                                index,
                                action,
                                value,
                                width,
                                `target "${value}" did not receive focus`,
                            ),
                        );
                    }
                }
            } catch (error) {
                if (error instanceof FatalError) throw error;
                throw new FatalError(
                    openStepErrorMessage(index, action, value, width, `action failed (${firstErrorLine(error)})`),
                );
            } finally {
                if (handle) await handle.dispose();
            }
        }
        if (step.waitFor) {
            try {
                await page.locator(step.waitFor).first().waitFor({ state: 'visible', timeout: OPEN_WAIT_TIMEOUT_MS });
            } catch (error) {
                const isTimeout = error instanceof playwrightErrors.TimeoutError || error?.name === 'TimeoutError';
                const reason = isTimeout
                    ? `waitFor "${step.waitFor}" did not become visible within ${OPEN_WAIT_TIMEOUT_MS}ms`
                    : `waitFor "${step.waitFor}" failed (${firstErrorLine(error)})`;
                throw new FatalError(openStepErrorMessage(index, action, value, width, reason));
            }
        }
        const entry = { index, [action]: value };
        if (step.waitFor) entry.waitFor = step.waitFor;
        ran.push(entry);
    }
    return ran;
}

async function openSection(browser, url, width, spec, imagePage, designUrl) {
    const context = await browser.newContext({
        viewport: { width, height: VIEWPORT_HEIGHT },
        deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    try {
        await page.goto(url, { waitUntil: 'load', timeout: 45000 });
    } catch (error) {
        await context.close();
        throw new FatalError(`Cannot reach ${url} (${error.message.split('\n')[0]}). Is shopify:dev running?`);
    }
    await unlockPassword(page, url);
    await page.addStyleTag({
        content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}',
    });
    await page.evaluate(() => document.fonts.ready);
    const frameCount = await page.locator(spec.frame.selector).count();
    if (frameCount === 0) {
        await context.close();
        throw new FatalError(`frame.selector "${spec.frame.selector}" matched nothing at ${width}px`);
    }
    for (const fill of spec.fills || []) {
        const box = fill.designBox;
        const fillUrl = await cropDesign(imagePage, designUrl, box, box[2] - box[0], box[3] - box[1]);
        const applied = await page.evaluate(
            ({ selector, fillUrl }) => {
                const nodes = [...document.querySelectorAll(selector)];
                for (const node of nodes) {
                    node.innerHTML = '';
                    node.style.background = `url(${fillUrl}) center / cover no-repeat`;
                }
                return nodes.length;
            },
            { selector: fill.selector, fillUrl },
        );
        if (applied === 0) {
            await context.close();
            throw new FatalError(`fills selector "${fill.selector}" matched nothing at ${width}px`);
        }
    }
    let opened;
    try {
        opened = await runOpenSteps(page, spec, width);
    } catch (error) {
        await context.close();
        throw error;
    }
    await page.waitForTimeout(250);
    return { context, page, opened };
}

// With `text`, the box around the element's rendered text runs instead of its border box, so a
// wide element does not hide text that is too small.
async function pageRect(page, selector, property, text = false) {
    return page.evaluate(
        ({ selector, property, text }) => {
            const node = document.querySelector(selector);
            if (!node) return null;
            const textRect = () => {
                const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
                const range = document.createRange();
                const boxes = [];
                while (walker.nextNode()) {
                    if (!walker.currentNode.data.trim()) continue;
                    range.selectNodeContents(walker.currentNode);
                    boxes.push(...[...range.getClientRects()].filter((b) => b.width > 0 && b.height > 0));
                }
                if (!boxes.length) return null;
                const left = Math.min(...boxes.map((b) => b.left));
                const top = Math.min(...boxes.map((b) => b.top));
                return {
                    left,
                    top,
                    width: Math.max(...boxes.map((b) => b.right)) - left,
                    height: Math.max(...boxes.map((b) => b.bottom)) - top,
                };
            };
            const r = text ? textRect() : node.getBoundingClientRect();
            if (!r) return null;
            const rect = {
                x: r.left + scrollX,
                y: r.top + scrollY,
                width: r.width,
                height: r.height,
            };
            if (property) rect.computed = getComputedStyle(node).getPropertyValue(property);
            return rect;
        },
        { selector, property, text },
    );
}

async function readSnapScales(page, selector) {
    const config = repoPath(
        '.agents/skills/check-theme-architecture/scripts/theme-checks.config.json',
    );
    const { checks } = JSON.parse(fs.readFileSync(config, 'utf8'));
    const properties = await page.evaluate((selector) => {
        const style = getComputedStyle(document.querySelector(selector));
        return Object.fromEntries(
            [...style]
                .filter((name) => name.startsWith('--'))
                .map((name) => [name, style.getPropertyValue(name).trim()]),
        );
    }, selector);
    return page.evaluate(
        ({ selector, candidates }) => {
            const frame = document.querySelector(selector);
            const probes = [];
            const host = document.createElement('div');
            host.style.cssText =
                'position:fixed;inset:0;visibility:hidden;pointer-events:none;contain:strict';
            for (const [role, steps] of Object.entries(candidates)) {
                const property = role === 'type' ? 'font-size' : 'padding-left';
                for (const { name, value } of steps) {
                    const probe = document.createElement('span');
                    // An invalid declaration would otherwise contribute the property's default.
                    probe.style.setProperty(property, value, 'important');
                    if (!probe.style.getPropertyValue(property)) continue;
                    host.append(probe);
                    probes.push({ probe, property, role, name });
                }
            }
            const result = { type: [], spacing: [] };
            frame.append(host);
            try {
                for (const { probe, property, role, name } of probes) {
                    const computed = getComputedStyle(probe).getPropertyValue(property);
                    if (!computed.endsWith('px')) continue;
                    const px = Number(computed.slice(0, -2));
                    if (!Number.isFinite(px)) continue;
                    result[role].push({ name, px });
                }
                return result;
            } finally {
                host.remove();
            }
        },
        { selector, candidates: snapCandidates(properties, checks) },
    );
}

async function runCompare(browser, spec, width, outDir, imagePage, designUrl) {
    const { context, page, opened } = await openSection(browser, spec.url, width, spec, imagePage, designUrl);
    try {
        const frameBox = spec.frame.designBox;
        const frameRect = await pageRect(page, spec.frame.selector);
        const scale = designScale(frameBox, frameRect.width);
        const pageSize = await page.evaluate(() => ({
            width: document.documentElement.scrollWidth,
            height: document.documentElement.scrollHeight,
        }));
        const regions = captureRegions(frameBox, frameRect, scale, spec.pad || [0, 0]);
        const { design, live: clip, cut } = fitRegions(regions, pageSize, scale);
        const capture = await page.screenshot({ clip, fullPage: true, type: 'png' });
        const liveUrl = `data:image/png;base64,${capture.toString('base64')}`;
        const designCrop = await cropDesign(imagePage, designUrl, design, clip.width, clip.height);

        const masks = [];
        for (const mask of spec.masks || []) {
            if (mask.selector) {
                const rects = await page.evaluate((selector) => {
                    return [...document.querySelectorAll(selector)].map((n) => {
                        const r = n.getBoundingClientRect();
                        return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height };
                    });
                }, mask.selector);
                for (const r of rects) masks.push({ x: r.x - clip.x, y: r.y - clip.y, width: r.width, height: r.height });
            } else {
                const r = designToLive(mask.designBox, frameBox, frameRect, scale);
                masks.push({ x: r.x - clip.x, y: r.y - clip.y, width: r.width, height: r.height });
            }
        }

        const composed = await compose(imagePage, {
            liveUrl,
            designUrl: designCrop,
            masks,
            threshold: spec.diffThreshold ?? DEFAULT_DIFF_THRESHOLD,
        });
        if (composed.compared === 0) throw new FatalError(`The masks cover the whole region at ${width}px: nothing was compared.`);
        const prefix = path.join(outDir, `w${width}`);
        writeDataUrl(`${prefix}-live.jpg`, composed.live);
        writeDataUrl(`${prefix}-design.jpg`, designCrop);
        writeDataUrl(`${prefix}-side.jpg`, composed.side);
        writeDataUrl(`${prefix}-overlay.jpg`, composed.overlay);
        writeDataUrl(`${prefix}-diff.jpg`, composed.heat);

        const scales = spec.measure?.some((item) => item.snap)
            ? await readSnapScales(page, spec.frame.selector)
            : null;
        const measures = [];
        for (const item of spec.measure || []) {
            const rect = await pageRect(page, item.selector, item.snap?.property, item.text);
            if (!rect && item.text)
                throw new FatalError(`measure "${item.name}" (${item.selector}) shows no text at ${width}px`);
            const measure = rect
                ? compareMeasure(item, rect, frameRect, frameBox, scale)
                : { name: item.name, missing: true };
            if (item.snap)
                measure.snap = compareSnap(item.snap, scale, rect?.computed ?? null, scales);
            measures.push(measure);
        }
        const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        return {
            width,
            mode: 'compare',
            scale: +scale.toFixed(4),
            frame: { width: frameRect.width, height: frameRect.height },
            clip,
            ...(cut ? { cut } : {}),
            masks: masks.length,
            diffRatio: +composed.ratio.toFixed(4),
            comparedPixels: composed.compared,
            horizontalOverflow: overflow,
            ...(opened.length ? { open: opened } : {}),
            measures,
        };
    } finally {
        await context.close();
    }
}

async function runCapture(browser, spec, width, outDir, imagePage, designUrl) {
    const { context, page, opened } = await openSection(browser, spec.url, width, spec, imagePage, designUrl);
    try {
        const rect = await pageRect(page, spec.frame.selector);
        const pad = 24;
        const clip = {
            x: Math.max(0, Math.round(rect.x) - pad),
            y: Math.max(0, Math.round(rect.y) - pad),
            width: Math.min(Math.round(rect.width) + pad * 2, width),
            height: Math.round(rect.height) + pad * 2,
        };
        const capture = await page.screenshot({ clip, fullPage: true, type: 'jpeg', quality: 85 });
        saveArtifact(path.join(outDir, `w${width}-live.jpg`), capture);
        const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        const measures = [];
        for (const item of spec.measure || []) {
            const r = await pageRect(page, item.selector, undefined, item.text);
            measures.push(
                r
                    ? { name: item.name, live: { x: +(r.x - rect.x).toFixed(1), y: +(r.y - rect.y).toFixed(1), width: +r.width.toFixed(1), height: +r.height.toFixed(1) } }
                    : { name: item.name, missing: true },
            );
        }
        return {
            width,
            mode: 'capture',
            frame: { width: rect.width, height: rect.height },
            horizontalOverflow: overflow,
            ...(opened.length ? { open: opened } : {}),
            measures,
        };
    } finally {
        await context.close();
    }
}

function snapTable({ width, measures }) {
    const rows = measures.filter((measure) => measure.snap);
    if (!rows.length) return [];
    const lines = [
        `## Token snaps at ${width}`,
        '',
        'Residual is the scaled design value minus the step, as CSS pixels and a percentage of the design magnitude.',
        '',
        '| Element | Property | Live | Design (px) | Design (CSS px) | Snap (CSS px) | Residual (px) | Residual (%) |',
        '| --- | --- | --- | --- | --- | --- | --- | --- |',
    ];
    const display = (n) => (n == null ? '—' : +n.toFixed(4));
    for (const { name, snap } of rows) {
        const { property, live, designPx, designCssPx, nearest, role } = snap;
        const row = `| ${name} | ${property} | ${live ?? 'missing'} | ${designPx} | ${display(designCssPx)} |`;
        if (!nearest.length) {
            const reason = role === 'no role' ? role : 'no steps resolved';
            lines.push(`${row} ${reason} | — | — |`);
        }
        for (const step of nearest) {
            lines.push(
                `${row} ${step.name} (${display(step.px)}) | ${display(step.residualPx)} | ${display(step.residualPercent)} |`,
            );
        }
    }
    return [...lines, ''];
}

function writeMarkdown(file, report) {
    const lines = [
        `# Fidelity report — ${report.batch}`,
        '',
        `Generated ${report.generatedAt} from \`${report.spec}\` against \`${report.design}\` at ${report.baseUrl}${report.url}.`,
        '',
        `Spec hash \`${report.specHash}\`. Design image hash \`${report.designHash}\`.`,
        '',
        '| Width | Mode | Diff ratio | Frame (CSS px) | Horizontal overflow |',
        '| --- | --- | --- | --- | --- |',
        ...report.widths.map(
            (w) =>
                `| ${w.width} | ${w.mode} | ${w.diffRatio ?? '—'} | ${Math.round(w.frame.width)}×${Math.round(w.frame.height)} | ${w.horizontalOverflow ? 'yes' : 'no'} |`,
        ),
        '',
    ];
    const compare = report.widths.filter((w) => w.mode === 'compare');
    for (const w of compare) {
        if (w.cut)
            lines.push(
                `At ${w.width} the padded region leaves the page (CSS px: left ${w.cut.left}, top ${w.cut.top}, right ${w.cut.right}, bottom ${w.cut.bottom}). The same strip is cut from the design.`,
                '',
            );
        lines.push(...snapTable(w));
        const absent = w.measures.filter((m) => m.missing).map((m) => m.name);
        if (absent.length) lines.push(`Not measured at ${w.width} (element not on the page): ${absent.join(', ')}.`, '');
        const rows = w.measures.filter((m) => m.delta);
        if (!rows.length) continue;
        lines.push(`## Measured against the design at ${w.width}`, '', '| Element | Δx | Δy | Δwidth | Δheight |', '| --- | --- | --- | --- | --- |');
        for (const m of rows) lines.push(`| ${m.name}${m.text ? ' (text)' : ''} | ${m.delta.x} | ${m.delta.y ?? '—'} | ${m.delta.width} | ${m.delta.height ?? '—'} |`);
        lines.push('');
    }
    const withOpen = report.widths.filter((w) => w.open?.length);
    if (withOpen.length) {
        lines.push('## Open steps', '');
        for (const w of withOpen) {
            const summary = w.open
                .map((s) => {
                    const { action, value } = openStepAction(s);
                    return `open[${s.index}] ${action} \`${value}\`${s.waitFor ? ` (waitFor \`${s.waitFor}\`)` : ''}`;
                })
                .join('; ');
            lines.push(`- ${w.width}px: ${summary}`);
        }
        lines.push('');
    }
    if (report.maxDiffRatio !== undefined)
        lines.push(`Threshold: maxDiffRatio ${report.maxDiffRatio} — ${report.withinThreshold ? 'within' : 'EXCEEDED'}.`, '');
    lines.push(
        'The diff ratio is evidence, not a verdict: an AI or raster design differs from live rendering in fonts and antialiasing. Judge the overlays item by item against the inventory, and list what could not be matched.',
        '',
    );
    fs.writeFileSync(file, lines.join('\n'));
}

async function main() {
    const args = process.argv.slice(2);
    const outIndex = args.indexOf('--out');
    const outArg = outIndex === -1 ? null : args[outIndex + 1];
    if (outIndex !== -1 && !outArg) throw new FatalError('--out needs a directory');
    const specArg = args.find(
        (arg, index) => !arg.startsWith('--') && (outIndex === -1 || index !== outIndex + 1),
    );
    if (!specArg) throw new FatalError('Usage: npm.cmd run fidelity -- <path/to/spec.json> [--out <dir>] [--lock]');
    const specPath = path.resolve(REPO_ROOT, specArg);
    if (!fs.existsSync(specPath)) throw new FatalError(`Spec not found: ${specArg}`);
    // The spec and the design image are read once: the run uses these bytes and the report
    // hashes the same bytes, so a file swapped mid-run cannot be certified.
    const specText = fs.readFileSync(specPath, 'utf8');
    const spec = JSON.parse(specText);
    const errors = validateSpec(spec);
    if (errors.length) throw new FatalError(`Invalid spec:\n- ${errors.join('\n- ')}`);
    const designPath = repoPath(spec.design);
    if (!fs.existsSync(designPath)) throw new FatalError(`Design image not found: ${spec.design}`);
    const designBytes = fs.readFileSync(designPath);
    const sources = {};
    for (const relative of spec.sources) {
        const file = repoPath(relative);
        if (!fs.existsSync(file)) throw new FatalError(`Source not found: ${relative}`);
        sources[relative] = sourceHash(fs.readFileSync(file, 'utf8'));
    }
    const specRelative = path.relative(REPO_ROOT, specPath).replace(/\\/g, '/');
    if (args.includes('--lock')) {
        // The plan's field line: the coordinator records it when the spec is accepted.
        console.log(`**Fidelity:** \`${specRelative}\` · lock \`${specLock(specText)}\``);
        return;
    }

    const outDir = outArg ? path.resolve(REPO_ROOT, outArg) : path.dirname(specPath);
    fs.mkdirSync(outDir, { recursive: true });
    const base = baseUrl().replace(/\/$/, '');
    const url = `${base}${spec.url}`;
    const designUrl = dataUrl(designPath, designBytes);
    try {
        await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'manual' });
    } catch (error) {
        throw new FatalError(`Cannot reach ${url} (${error.cause?.code || error.message}). Is shopify:dev running?`);
    }
    const browser = await chromium.launch({ channel: 'chrome', headless: true });
    try {
        const imagePage = await imaging(browser);
        const widths = [];
        for (const width of spec.compareWidths) {
            widths.push(await runCompare(browser, { ...spec, url }, width, outDir, imagePage, designUrl));
            console.log(`compare ${width}: diff ${widths.at(-1).diffRatio}`);
            const absent = widths.at(-1).measures.filter((m) => m.missing).map((m) => m.name);
            if (absent.length) console.log(`  not measured: ${absent.join(', ')}`);
        }
        for (const width of spec.captureWidths || []) {
            widths.push(await runCapture(browser, { ...spec, url }, width, outDir, imagePage, designUrl));
            console.log(`capture ${width}: overflow ${widths.at(-1).horizontalOverflow ? 'yes' : 'no'}`);
        }
        const compareRatios = widths.filter((w) => w.mode === 'compare').map((w) => w.diffRatio);
        const report = {
            tool: TOOL_ID,
            batch: spec.batch,
            generatedAt: new Date().toISOString(),
            spec: specRelative,
            design: spec.design,
            designHash: sha256(designBytes),
            baseUrl: base,
            url: spec.url,
            diffThreshold: spec.diffThreshold ?? DEFAULT_DIFF_THRESHOLD,
            maxDiffRatio: spec.maxDiffRatio,
            withinThreshold:
                spec.maxDiffRatio === undefined ? undefined : compareRatios.every((r) => r <= spec.maxDiffRatio),
            specHash: sourceHash(specText),
            sources,
            artifacts: { ...ARTIFACTS },
            widths,
        };
        report.integrity = reportIntegrity(report);
        fs.writeFileSync(path.join(outDir, 'report.json'), `${JSON.stringify(report, null, 4)}\n`);
        writeMarkdown(path.join(outDir, 'report.md'), report);
        console.log(`Fidelity report written to ${path.relative(REPO_ROOT, outDir).replace(/\\/g, '/')}/report.md`);
        if (report.withinThreshold === false) {
            console.error(`Diff ratio exceeds maxDiffRatio ${spec.maxDiffRatio}.`);
            process.exitCode = 3;
        }
    } finally {
        await browser.close();
    }
}

main().catch((error) => {
    console.error(error instanceof FatalError ? error.message : error);
    process.exitCode = 1;
});
