import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
    captureRegions,
    compareMeasure,
    designScale,
    designToLive,
    diffPixels,
    sha256,
    sourceHash,
    staleSources,
    validateSpec,
} from './fidelity-core.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.join(__dirname, '../../..');

function validSpec(overrides = {}) {
    return {
        batch: 'T1',
        url: '/',
        design: 'docs/design/example.jpg',
        frame: { selector: '.frame', designBox: [100, 50, 1100, 550] },
        compareWidths: [1440],
        sources: ['sections/hero.liquid'],
        ...overrides,
    };
}

test('validateSpec accepts a minimal spec', () => {
    assert.deepEqual(validateSpec(validSpec()), []);
});

test('validateSpec rejects missing and malformed fields', () => {
    const errors = validateSpec({
        url: 'no-slash',
        frame: { selector: '', designBox: [10, 10, 5, 20] },
        compareWidths: [],
        sources: [],
        pad: [1],
        maxDiffRatio: 2,
        masks: [{}],
        fills: [{ selector: '.x' }],
        measure: [{ name: 'a' }],
    });
    for (const needle of [
        'batch',
        'url',
        'design',
        'frame.selector',
        'frame.designBox',
        'compareWidths',
        'pad',
        'sources',
        'maxDiffRatio',
        'masks[0]',
        'fills[0]',
        'measure[0]',
    ]) {
        assert.ok(
            errors.some((e) => e.includes(needle)),
            `expected an error mentioning ${needle}`,
        );
    }
});

test('design boxes scale to live coordinates', () => {
    const frameBox = [100, 50, 1100, 550];
    const scale = designScale(frameBox, 500);
    assert.equal(scale, 0.5);
    assert.deepEqual(designToLive([300, 150, 500, 250], frameBox, { x: 10, y: 20 }, scale), {
        x: 110,
        y: 70,
        width: 100,
        height: 50,
    });
    const regions = captureRegions(frameBox, { x: 10, y: 20 }, scale, [20, 10]);
    assert.deepEqual(regions.design, [80, 40, 1120, 560]);
    assert.deepEqual(regions.live, { x: 0, y: 15, width: 520, height: 260 });
});

test('diffPixels counts luminance differences above the threshold, outside masks', () => {
    const w = 4;
    const h = 2;
    const a = new Uint8ClampedArray(w * h * 4).fill(255);
    const b = new Uint8ClampedArray(a);
    // Two pixels black in b: (0,0) and (3,1). (3,1) sits inside the mask.
    for (const [x, y] of [
        [0, 0],
        [3, 1],
    ]) {
        const i = (y * w + x) * 4;
        b[i] = b[i + 1] = b[i + 2] = 0;
    }
    // One pixel only slightly darker: below the threshold.
    b[4] = b[5] = b[6] = 230;
    const result = diffPixels(a, b, w, h, [{ x: 3, y: 1, width: 1, height: 1 }], 48);
    assert.equal(result.compared, 7);
    assert.equal(result.different, 1);
    assert.equal(result.ratio, 1 / 7);
    assert.equal(result.heat.length, w * h * 4);
});

test('diffPixels survives serialisation for the in-browser run', () => {
    const revived = new Function(`return (${diffPixels.toString()})`)();
    const a = new Uint8ClampedArray(16).fill(0);
    const b = new Uint8ClampedArray(16).fill(255);
    assert.equal(revived(a, b, 2, 2, [], 48).ratio, 1);
});

test('staleSources flags changed, missing and unlisted sources', () => {
    const files = { 'a.liquid': 'one', 'b.liquid': 'two' };
    const report = { sources: { 'a.liquid': sourceHash('one'), 'b.liquid': sourceHash('old') } };
    assert.equal(sourceHash('a\r\nb'), sourceHash('a\nb'));
    assert.notEqual(sourceHash('a'), sha256('b'));
    const read = (rel) => (rel in files ? files[rel] : null);
    assert.deepEqual(staleSources(report, read), ['b.liquid']);
    assert.deepEqual(staleSources({ sources: { 'gone.liquid': sourceHash('x') } }, read), [
        'gone.liquid',
    ]);
    assert.deepEqual(staleSources({ sources: {} }, read), ['(report lists no sources)']);
});

test('compareMeasure reports deltas against the scaled design box', () => {
    const frameBox = [100, 50, 1100, 550];
    const result = compareMeasure(
        { name: 'cta', designBox: [200, 450, 400, 500] },
        { x: 62, y: 230, width: 101, height: 25 },
        { x: 10, y: 20 },
        frameBox,
        0.5,
    );
    assert.deepEqual(result.design, { x: 50, y: 200, width: 100, height: 25 });
    assert.deepEqual(result.delta, { x: 2, y: 10, width: 1, height: 0 });
    assert.deepEqual(compareMeasure({ name: 'x' }, { x: 10, y: 20, width: 5, height: 5 }, { x: 0, y: 0 }, frameBox, 1), {
        name: 'x',
        live: { x: 10, y: 20, width: 5, height: 5 },
    });
});

test('fidelity CLI fails fast on an invalid spec and when the storefront is unreachable', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fidelity-'));
    const bad = path.join(dir, 'bad.json');
    fs.writeFileSync(bad, JSON.stringify({ batch: 'x' }));
    const invalid = spawnSync(process.execPath, ['.agents/tools/fidelity/fidelity.mjs', bad], {
        cwd: REPO_ROOT,
        encoding: 'utf8',
    });
    assert.equal(invalid.status, 1);
    assert.match(invalid.stderr, /Invalid spec/);

    const spec = path.join(dir, 'spec.json');
    fs.writeFileSync(
        spec,
        JSON.stringify(
            validSpec({
                design: 'docs/design/axis-layr-homepage-design.jpg',
                sources: ['package.json'],
            }),
        ),
    );
    const unreachable = spawnSync(process.execPath, ['.agents/tools/fidelity/fidelity.mjs', spec], {
        cwd: REPO_ROOT,
        encoding: 'utf8',
        env: { ...process.env, FIDELITY_BASE_URL: 'http://127.0.0.1:9' },
        timeout: 120000,
    });
    assert.equal(unreachable.status, 1);
    assert.match(unreachable.stderr, /Cannot reach/);
    assert.equal(fs.existsSync(path.join(dir, 'report.json')), false);
});

test('verifyReport accepts a real run and rejects forged, stale or edited evidence', async () => {
    const { TOOL_ID, reportIntegrity, verifyReport, meaningfulReason } = await import('./fidelity-core.mjs');
    const files = { 'spec.json': '{"x":1}', 'a.liquid': 'one', 'dir/w1440-live.jpg': Buffer.from('img') };
    const read = (rel) => (rel in files && typeof files[rel] === 'string' ? files[rel] : null);
    const readBinary = (rel) => (Buffer.isBuffer(files[rel]) ? files[rel] : null);
    const build = (overrides = {}) => {
        const report = {
            tool: TOOL_ID,
            specHash: sourceHash(files['spec.json']),
            sources: { 'a.liquid': sourceHash('one') },
            widths: [{ width: 1440, mode: 'compare', diffRatio: 0.05 }],
            artifacts: { 'w1440-live.jpg': sha256(files['dir/w1440-live.jpg']) },
            ...overrides,
        };
        report.integrity = reportIntegrity(report);
        return report;
    };
    const opts = { specText: files['spec.json'], read, readBinary, reportDir: 'dir', requireArtifacts: true };
    assert.deepEqual(verifyReport(build(), opts), []);
    // Hand-written: only a sources hash, no tool fields.
    assert.match(verifyReport({ sources: { 'a.liquid': sourceHash('one') } }, opts)[0], /not written by the fidelity tool/);
    // Edited after the run: integrity no longer matches.
    const edited = build();
    edited.widths[0].diffRatio = 0.001;
    assert.ok(verifyReport(edited, opts).some((p) => /integrity/.test(p)));
    // No compare width.
    assert.ok(verifyReport(build({ widths: [{ width: 375, mode: 'capture' }] }), opts).some((p) => /compare width/.test(p)));
    // Spec changed after the run.
    assert.ok(verifyReport(build(), { ...opts, specText: '{"x":2}' }).some((p) => /spec changed/.test(p)));
    // Any stale source, not just a changed one.
    assert.ok(verifyReport(build({ sources: { 'a.liquid': sourceHash('old') } }), opts).some((p) => /sources changed/.test(p)));
    // Artifacts must exist and match locally; CI skips them.
    assert.ok(verifyReport(build({ artifacts: { 'w1440-live.jpg': sha256('other') } }), opts).some((p) => /does not match/.test(p)));
    assert.ok(verifyReport(build({ artifacts: { 'gone.jpg': 'x' } }), opts).some((p) => /missing/.test(p)));
    assert.deepEqual(verifyReport(build({ artifacts: { 'gone.jpg': 'x' } }), { ...opts, requireArtifacts: false }), []);
    // Exemption reasons need words.
    assert.equal(meaningfulReason('— —'), false);
    assert.equal(meaningfulReason('schema labels only'), true);
    assert.equal(meaningfulReason('仅改文案'), true);
});
