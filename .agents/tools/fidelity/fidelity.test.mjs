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
    compareSnap,
    designScale,
    designToLive,
    diffPixels,
    fitRegions,
    firstErrorLine,
    focusTargetHoldsFocus,
    nearestSteps,
    openStepAction,
    openStepErrorMessage,
    openStepLabel,
    openStepsForWidth,
    sha256,
    shouldUnlockPassword,
    snapCandidates,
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

test('validateSpec rejects a width in both compareWidths and captureWidths', () => {
    // Review 3 F4: both modes write w<width>-live.jpg.
    const errors = validateSpec(validSpec({ compareWidths: [1440], captureWidths: [1440, 375] }));
    assert.ok(errors.some((error) => /1440 are in both/.test(error)), errors.join('\n'));
    assert.deepEqual(validateSpec(validSpec({ compareWidths: [1440], captureWidths: [375] })), []);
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

test('validateSpec accepts optional snaps with or without design boxes', () => {
    const item = { name: 'item', selector: '.item' };
    const measure = [
        item,
        { ...item, snap: { property: 'font-size', designPx: 16.5 }, designBox: [0, 0, 30, 40] },
        ...[
            'gap',
            'row-gap',
            'column-gap',
            'padding-left',
            'padding-block',
            'padding-inline-end',
        ].map((property) => ({ ...item, snap: { property, designPx: 0 } })),
        { ...item, snap: { property: 'margin-block-start', designPx: -2 } },
        { ...item, snap: { property: 'letter-spacing', designPx: -0.1 } },
    ];
    assert.deepEqual(validateSpec(validSpec({ measure })), []);
});

test('validateSpec identifies malformed snaps by measure index', () => {
    const item = { name: 'item', selector: '.item' };
    for (const snap of [
        null,
        [],
        'gap',
        {},
        { designPx: 12 },
        { property: 'font-size' },
        { property: ['gap'], designPx: 1 },
        { property: 'width', designPx: 12 },
        { property: 'padding-start', designPx: 12 },
        { property: 'margin-foo', designPx: 12 },
        { property: 'padding', designPx: '12px' },
        { property: 'gap', designPx: null },
        { property: 'gap', designPx: Infinity },
        { property: 'font-size', designPx: NaN },
        { property: 'font-size', designPx: -1 },
        { property: 'padding-top', designPx: -1 },
        { property: 'gap', designPx: -1 },
        { property: 'gap', designPx: 3, unit: 'em' },
    ]) {
        const errors = validateSpec(validSpec({ measure: [item, { ...item, snap }] }));
        assert.ok(
            errors.some((e) => e.startsWith('measure[1].snap')),
            JSON.stringify(snap),
        );
    }
});

test('nearestSteps keeps all ties and signs the residual relative to the design', () => {
    const steps = [
        { name: 'far', px: 2 },
        { name: 'low', px: 9 },
        { name: 'high', px: 11 },
        { name: 'also low', px: 9 },
    ];
    assert.deepEqual(nearestSteps(10, steps), [
        { name: 'low', px: 9, residualPx: 1, residualPercent: 10 },
        { name: 'high', px: 11, residualPx: -1, residualPercent: -10 },
        { name: 'also low', px: 9, residualPx: 1, residualPercent: 10 },
    ]);
    assert.deepEqual(nearestSteps(0, steps), [
        { name: 'far', px: 2, residualPx: -2, residualPercent: null },
    ]);
    assert.deepEqual(nearestSteps(10, []), []);
    const fraction = [
        { name: 'a', px: 0.1 },
        { name: 'b', px: 0.3 },
    ];
    assert.equal(nearestSteps(0.2, fraction).length, 2);
    assert.equal(nearestSteps(0.200001, fraction).length, 1);
});

test('snapCandidates excludes floors, page and section padding even for an exact match', () => {
    const config = path.join(
        REPO_ROOT,
        '.agents/skills/check-theme-architecture/scripts/theme-checks.config.json',
    );
    const { checks } = JSON.parse(fs.readFileSync(config, 'utf8'));
    const properties = {
        '--type-step-2': '25px',
        '--font-heading-floor-3': '27px',
        '--page-margin': '27px',
        '--section-padding-top': '27px',
        '--spacing-step-xl': '30px',
    };
    const { type, spacing } = snapCandidates(properties, checks);
    assert.deepEqual(type, [{ name: '--type-step-2', value: '25px' }]);
    assert.deepEqual(spacing, [{ name: '--spacing-step-xl', value: '30px' }]);
    for (const steps of [type, spacing]) {
        const measured = steps.map(({ name, value }) => ({ name, px: Number.parseFloat(value) }));
        assert.notEqual(nearestSteps(27, measured)[0].px, 27);
    }
});

test('snapCandidates uses the supplied scales', () => {
    const checks = {
        'stylesheet-font-size': { scales: ['--size-*'] },
        'stylesheet-spacing': { scales: ['--space-*'] },
    };
    const candidates = snapCandidates(
        {
            '--size-title': '3rem',
            '--type-step-0': '16px',
            '--space-a': '1.5rem',
            '--spacing-step-s': '2vw',
        },
        checks,
    );
    assert.deepEqual(candidates, {
        type: [{ name: '--size-title', value: '3rem' }],
        spacing: [{ name: '--space-a', value: '1.5rem' }],
    });
});

test('a spacing snap reports only the measurement, tied steps and residuals', () => {
    const spacing = [
        { name: 'small', px: 9, value: '0.9rem' },
        { name: 'medium', px: 11, value: '1.1rem' },
    ];
    const row = compareSnap({ property: 'gap', designPx: 20 }, 0.5, '12px', { spacing });
    assert.deepEqual(row, {
        property: 'gap',
        designPx: 20,
        designCssPx: 10,
        live: '12px',
        nearest: [
            { name: 'small', px: 9, residualPx: 1, residualPercent: 10 },
            { name: 'medium', px: 11, residualPx: -1, residualPercent: -10 },
        ],
    });
});

test('compareSnap scales the design before selecting from the correct live scale', () => {
    const scales = {
        type: [
            { name: 'small', px: 12 },
            { name: 'large', px: 24 },
        ],
        spacing: [{ name: 'gap', px: 11 }],
    };
    const snap = { property: 'font-size', designPx: 22 };
    const scale = designScale([100, 0, 1100, 200], 500);
    const small = compareSnap(snap, scale, '24px', scales);
    assert.equal(small.designPx, 22);
    assert.equal(small.designCssPx, 11);
    assert.equal(small.live, '24px');
    assert.equal(small.nearest[0].name, 'small');
    assert.equal(small.nearest[0].residualPx, -1);
    assert.equal(compareSnap(snap, 1, '24px', scales).nearest[0].name, 'large');
    const gap = compareSnap({ property: 'gap', designPx: 24 }, scale, '8px 16px', scales);
    assert.equal(gap.live, '8px 16px');
    assert.equal(gap.nearest[0].name, 'gap');
    const tracking = compareSnap(
        { property: 'letter-spacing', designPx: 1 },
        scale,
        'normal',
        scales,
    );
    assert.equal(tracking.role, 'no role');
    assert.deepEqual(tracking.nearest, []);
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

test('fitRegions cuts the same strip from the design and the live page, keeping one scale', () => {
    const regions = captureRegions([100, 0, 500, 200], { x: 16, y: 10 }, 0.5, [91, 0]);
    const inside = fitRegions(regions, { width: 2000, height: 2000 }, 0.5);
    assert.deepEqual(inside.cut, { left: 29, top: 0, right: 0, bottom: 0 });
    const both = fitRegions(regions, { width: 230, height: 100 }, 0.5);
    assert.equal(both.live.x, 0);
    assert.equal(both.live.width, 230);
    assert.equal(both.live.height, 90);
    assert.ok(Math.abs((both.design[2] - both.design[0]) * 0.5 - both.live.width) <= 1);
    assert.ok(Math.abs((both.design[3] - both.design[1]) * 0.5 - both.live.height) <= 1);
    const fits = captureRegions([0, 0, 100, 100], { x: 50, y: 50 }, 1, [10, 10]);
    assert.equal(fitRegions(fits, { width: 500, height: 500 }, 1).cut, null);
});

test('a text measure compares x and width only, and text must be a boolean', () => {
    const item = { name: 'Label', selector: '.a', text: true, designBox: [0, 0, 100, 20] };
    const result = compareMeasure(item, { x: 0, y: 5, width: 91, height: 30 }, { x: 0, y: 0 }, [0, 0, 400, 200], 1);
    assert.deepEqual(result.delta, { x: 0, width: -9 });
    assert.ok(validateSpec({ measure: [{ ...item, text: 'yes' }] }).some((error) => /text must be true or false/.test(error)));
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

test('fidelity CLI fails fast on an invalid spec and when the storefront is unreachable', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fidelity-'));
    const bad = path.join(dir, 'bad.json');
    fs.writeFileSync(bad, JSON.stringify({ batch: 'x' }));
    const invalid = spawnSync(process.execPath, ['.agents/tools/fidelity/fidelity.mjs', bad], {
        cwd: REPO_ROOT,
        encoding: 'utf8',
    });
    assert.equal(invalid.status, 1);
    assert.match(invalid.stderr, /Invalid spec/);

    // Design images are Git-ignored, so the test brings its own: a repo-relative fixture under a
    // `.tmp-*` folder (ignored by Git and Shopify), since the spec's design path is repo-relative.
    const fixtureDir = fs.mkdtempSync(path.join(REPO_ROOT, '.tmp-fidelity-test-'));
    try {
        fs.writeFileSync(path.join(fixtureDir, 'design.jpg'), Buffer.from([0xff, 0xd8, 0xff, 0xd9]));
        const spec = path.join(dir, 'spec.json');
        fs.writeFileSync(
            spec,
            JSON.stringify(
                validSpec({
                    design: `${path.basename(fixtureDir)}/design.jpg`,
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

        // FL1: --lock prints the plan line without reaching the storefront or opening a browser.
        const { specLock, lockMatches } = await import('./fidelity-core.mjs');
        const locked = spawnSync(process.execPath, ['.agents/tools/fidelity/fidelity.mjs', spec, '--lock'], {
            cwd: REPO_ROOT,
            encoding: 'utf8',
            env: { ...process.env, FIDELITY_BASE_URL: 'http://127.0.0.1:9' },
        });
        assert.equal(locked.status, 0, locked.stderr);
        const lock = specLock(fs.readFileSync(spec, 'utf8'));
        assert.match(locked.stdout, new RegExp(`^\\*\\*Fidelity:\\*\\* \`[^\`]+spec\\.json\` · lock \`${lock}\`\\s*$`));
        assert.equal(lock.length, 16);
        assert.equal(lockMatches(lock, sourceHash(fs.readFileSync(spec, 'utf8'))), true);
        assert.equal(lockMatches(lock.toUpperCase(), sourceHash(fs.readFileSync(spec, 'utf8'))), true);
        assert.equal(lockMatches(lock, sourceHash('{"other":1}')), false);
        assert.equal(lockMatches(lock.slice(0, 8), sourceHash(fs.readFileSync(spec, 'utf8'))), false, 'too short');
        assert.equal(fs.existsSync(path.join(dir, 'report.json')), false);
    } finally {
        fs.rmSync(fixtureDir, { recursive: true, force: true });
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('verifyReport accepts a real run and rejects forged, stale or edited evidence', async () => {
    const { TOOL_ID, reportIntegrity, verifyReport, meaningfulReason, widthArtifacts } = await import(
        './fidelity-core.mjs'
    );
    const jpeg = (tag) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.from(tag), Buffer.from([0xff, 0xd9])]);
    const names = [...widthArtifacts(1440, 'compare'), ...widthArtifacts(375, 'capture')];
    const files = {
        'spec.json': '{"design":"d.png","compareWidths":[1440],"captureWidths":[375]}',
        'a.liquid': 'one',
        'd.png': Buffer.from('design image bytes'),
    };
    for (const name of names) files[`dir/${name}`] = jpeg(name);
    const read = (rel) => (rel in files && typeof files[rel] === 'string' ? files[rel] : null);
    const readBinary = (rel) => (Buffer.isBuffer(files[rel]) ? files[rel] : null);
    const allArtifacts = Object.fromEntries(names.map((name) => [name, sha256(files[`dir/${name}`])]));
    const build = (overrides = {}) => {
        const report = {
            tool: TOOL_ID,
            specHash: sourceHash(files['spec.json']),
            design: 'd.png',
            designHash: files['d.png'] ? sha256(files['d.png']) : undefined,
            sources: { 'a.liquid': sourceHash('one') },
            widths: [
                { width: 1440, mode: 'compare', diffRatio: 0.05, comparedPixels: 100 },
                { width: 375, mode: 'capture' },
            ],
            artifacts: { ...allArtifacts },
            ...overrides,
        };
        report.integrity = reportIntegrity(report);
        return report;
    };
    const opts = { specText: files['spec.json'], read, readBinary, reportDir: 'dir', requireArtifacts: true };
    assert.deepEqual(verifyReport(build(), opts), []);
    // Review 2 F1: a report trimmed to fewer widths than the spec asks for, in CI as well.
    const oneWidth = build({ widths: [{ width: 1440, mode: 'compare', diffRatio: 0.05, comparedPixels: 100 }] });
    assert.ok(verifyReport(oneWidth, opts).some((p) => /width 375 is missing/.test(p)));
    assert.ok(verifyReport(oneWidth, { ...opts, requireArtifacts: false }).some((p) => /width 375 is missing/.test(p)));
    // A run that compared nothing: every pixel masked.
    assert.equal(diffPixels(new Uint8ClampedArray(4), new Uint8ClampedArray(4), 1, 1, [{ x: 0, y: 0, width: 1, height: 1 }], 48).compared, 0);
    for (const comparedPixels of [0, undefined]) {
        const masked = build({ widths: [{ width: 1440, mode: 'compare', diffRatio: 0, comparedPixels }, { width: 375, mode: 'capture' }] });
        assert.ok(verifyReport(masked, opts).some((p) => /compared no pixels/.test(p)));
    }
    // A text measure without a result.
    const textSpec = JSON.stringify({ ...JSON.parse(files['spec.json']), measure: [{ name: 'Label', selector: '.a', text: true }] });
    const measured = (measures) =>
        verifyReport(
            build({
                specHash: sourceHash(textSpec),
                widths: [{ width: 1440, mode: 'compare', diffRatio: 0.05, comparedPixels: 100, measures }, { width: 375, mode: 'capture' }],
            }),
            { ...opts, specText: textSpec },
        );
    assert.deepEqual(measured([{ name: 'Label', live: { x: 0, y: 0, width: 9, height: 9 } }]), []);
    for (const measures of [undefined, [], [{ name: 'Label', missing: true }]]) {
        assert.ok(measured(measures).some((p) => /did not measure the text "Label"/.test(p)));
    }
    // A width without its artifacts listed.
    const { ['w1440-overlay.jpg']: _overlay, ...noOverlay } = allArtifacts;
    assert.ok(verifyReport(build({ artifacts: noOverlay }), { ...opts, requireArtifacts: false }).some((p) => /w1440-overlay\.jpg/.test(p)));
    // A text file named .jpg, even with a matching hash.
    files['dir/w375-live.jpg'] = Buffer.from('plain text');
    const textJpeg = build({ artifacts: { ...allArtifacts, 'w375-live.jpg': sha256(files['dir/w375-live.jpg']) } });
    assert.ok(verifyReport(textJpeg, opts).some((p) => /w375-live\.jpg is not a JPEG/.test(p)));
    files['dir/w375-live.jpg'] = jpeg('w375-live.jpg');
    // Malformed shapes are problems, not exceptions.
    for (const widths of [null, {}, 'x', [null]]) {
        assert.ok(verifyReport(build({ widths }), opts).some((p) => /widths is not a list/.test(p)));
    }
    assert.ok(verifyReport(build({ sources: ['a.liquid'] }), opts).some((p) => /sources is not an object/.test(p)));
    assert.ok(verifyReport(build({ artifacts: null }), opts).some((p) => /artifacts is not an object/.test(p)));
    // Hand-written: only a sources hash, no tool fields.
    assert.match(verifyReport({ sources: { 'a.liquid': sourceHash('one') } }, opts)[0], /not written by the fidelity tool/);
    // Edited after the run: integrity no longer matches.
    const edited = build();
    edited.widths[0].diffRatio = 0.001;
    assert.ok(verifyReport(edited, opts).some((p) => /integrity/.test(p)));
    // No compare width.
    assert.ok(
        verifyReport(build({ widths: [{ width: 1440, mode: 'capture' }, { width: 375, mode: 'capture' }] }), opts).some(
            (p) => /compare width/.test(p),
        ),
    );
    // Spec changed after the run.
    assert.ok(verifyReport(build(), { ...opts, specText: '{"x":2}' }).some((p) => /spec changed/.test(p)));
    // Any stale source, not just a changed one.
    assert.ok(verifyReport(build({ sources: { 'a.liquid': sourceHash('old') } }), opts).some((p) => /sources changed/.test(p)));
    // Artifacts must exist and match locally; CI skips them.
    assert.ok(verifyReport(build({ artifacts: { 'w1440-live.jpg': sha256('other') } }), opts).some((p) => /does not match/.test(p)));
    assert.ok(verifyReport(build({ artifacts: { 'gone.jpg': 'x' } }), opts).some((p) => /missing/.test(p)));
    assert.deepEqual(
        verifyReport(build({ artifacts: { ...allArtifacts, 'gone.jpg': 'x' } }), { ...opts, requireArtifacts: false }),
        [],
    );
    // FL1: the design image is part of the evidence.
    const { designHash: _hash, ...noDesignHash } = build();
    noDesignHash.integrity = reportIntegrity(noDesignHash);
    assert.ok(verifyReport(noDesignHash, opts).some((p) => /no design image hash/.test(p)), 'missing design hash');
    assert.ok(
        verifyReport(noDesignHash, { ...opts, readBinary: undefined, requireArtifacts: false }).some((p) => /no design image hash/.test(p)),
        'missing design hash without a binary reader',
    );
    const designBytes = files['d.png'];
    files['d.png'] = Buffer.from('design image bytes, edited');
    assert.ok(verifyReport(build({ designHash: sha256(designBytes) }), opts).some((p) => /d\.png changed after the report/.test(p)), 'changed design image');
    delete files['d.png'];
    assert.ok(verifyReport(build({ designHash: sha256(designBytes) }), opts).some((p) => /d\.png is missing/.test(p)), 'missing design image');
    files['d.png'] = designBytes;
    // The spec renamed its design after the run, or the report names another image.
    const renamed = '{"design":"other.png","compareWidths":[1440],"captureWidths":[375]}';
    assert.ok(verifyReport(build({ specHash: sourceHash(renamed) }), { ...opts, specText: renamed }).some((p) => /spec names other\.png/.test(p)), 'renamed design');
    assert.ok(verifyReport(build({ design: 'x.png' }), opts).some((p) => /report compares x\.png/.test(p)), 'report names another image');
    const noDesign = '{"compareWidths":[1440],"captureWidths":[375]}';
    assert.ok(verifyReport(build({ specHash: sourceHash(noDesign) }), { ...opts, specText: noDesign }).some((p) => /spec names no design/.test(p)));
    // The integrity hash covers the design hash.
    const swapped = build();
    swapped.designHash = sha256('other');
    assert.ok(verifyReport(swapped, opts).some((p) => /integrity/.test(p)));
    // Exemption reasons need words.
    assert.equal(meaningfulReason('— —'), false);
    assert.equal(meaningfulReason('。。。'), false);
    assert.equal(meaningfulReason('、、、！！'), false);
    assert.equal(meaningfulReason('schema labels only'), true);
    assert.equal(meaningfulReason('仅改文案'), true);
});

test('shouldUnlockPassword skips unlock for /password targets and requires it on redirects', () => {
    // Target is /password: no unlock and no STOREFRONT_PASSWORD needed.
    assert.equal(shouldUnlockPassword('http://127.0.0.1:9292/password', 'http://127.0.0.1:9292/password'), false);
    assert.equal(shouldUnlockPassword('/password', 'http://127.0.0.1:9292/password'), false);
    assert.equal(shouldUnlockPassword('/password?view=alt', 'http://127.0.0.1:9292/password?view=alt'), false);
    // Non-password target redirected to /password: unlock required.
    assert.equal(shouldUnlockPassword('http://127.0.0.1:9292/', 'http://127.0.0.1:9292/password'), true);
    assert.equal(shouldUnlockPassword('/', 'http://127.0.0.1:9292/password'), true);
    // Exact path check, not substring: a page containing "password" in its path still unlocks when redirected.
    assert.equal(
        shouldUnlockPassword('http://127.0.0.1:9292/pages/password-help', 'http://127.0.0.1:9292/password'),
        true,
    );
    // Normal unlocked page: no unlock needed.
    assert.equal(shouldUnlockPassword('http://127.0.0.1:9292/', 'http://127.0.0.1:9292/'), false);
});

test('validateSpec validates open steps and openStepsForWidth filters by width', () => {
    const valid = validSpec({
        compareWidths: [1440],
        captureWidths: [375],
        open: [
            { click: '.menu-trigger', widths: [1440], waitFor: '.menu-panel' },
            { hover: '.menu-item', widths: [1440] },
            { focus: '.search-input' },
            { press: 'ArrowDown', widths: [1440, 375] },
        ],
    });
    assert.deepEqual(validateSpec(valid), []);

    // Non-list open.
    assert.ok(validateSpec(validSpec({ open: {} })).some((e) => /open must be a list/.test(e)));

    // Step with no action.
    const noAction = validateSpec(validSpec({ open: [{ waitFor: '.panel' }] }));
    assert.ok(noAction.some((e) => /open\[0\].*one action/.test(e)), noAction.join('\n'));

    // Step with two actions.
    const twoActions = validateSpec(validSpec({ open: [{ click: '.a', hover: '.b' }] }));
    assert.ok(twoActions.some((e) => /open\[0\].*only one action/.test(e)), twoActions.join('\n'));

    // Non-string selector and empty string.
    const nonString = validateSpec(validSpec({ open: [{ click: 42 }, { press: '   ' }, { click: '.a', waitFor: 99 }] }));
    assert.ok(nonString.some((e) => /open\[0\]\.click/.test(e)), nonString.join('\n'));
    assert.ok(nonString.some((e) => /open\[1\]\.press/.test(e)), nonString.join('\n'));
    assert.ok(nonString.some((e) => /open\[2\]\.waitFor/.test(e)), nonString.join('\n'));

    // Unknown key.
    const unknownKey = validateSpec(validSpec({ open: [{ click: '.a', delay: 200 }] }));
    assert.ok(unknownKey.some((e) => /open\[0\].*unknown key.*delay/.test(e)), unknownKey.join('\n'));

    // Widths outside the spec's compareWidths / captureWidths.
    const badWidths = validateSpec(
        validSpec({
            compareWidths: [1440],
            captureWidths: [375],
            open: [{ click: '.a', widths: [1024] }],
        }),
    );
    assert.ok(badWidths.some((e) => /open\[0\]\.widths.*1024/.test(e)), badWidths.join('\n'));

    // Width filter selects matching widths and preserves original indices.
    const steps = [
        { click: '.desktop-only', widths: [1440], waitFor: '.panel' },
        { focus: '.always' },
    ];
    const at1440 = openStepsForWidth(steps, 1440);
    assert.deepEqual(
        at1440.map((entry) => entry.index),
        [0, 1],
    );
    const at375 = openStepsForWidth(steps, 375);
    assert.deepEqual(
        at375.map((entry) => entry.index),
        [1],
    );
    assert.deepEqual(openStepAction(steps[0]), { action: 'click', value: '.desktop-only' });
    assert.deepEqual(openStepsForWidth(undefined, 1440), []);
});

test('open step error formatting and focusTargetHoldsFocus helpers', () => {
    assert.equal(openStepLabel(0, 'focus', 'head', 1440), 'open[0] (focus "head") at 1440px');
    assert.equal(
        openStepErrorMessage(2, 'press', 'NotAKeyFX1', 375, 'action failed (Unknown key: "NotAKeyFX1")'),
        'open[2] (press "NotAKeyFX1") at 375px: action failed (Unknown key: "NotAKeyFX1")',
    );
    assert.equal(firstErrorLine(new Error('first line\nsecond line')), 'first line');
    assert.equal(firstErrorLine('  only line  '), 'only line');
    assert.equal(firstErrorLine(null), '');

    const child = {};
    const container = { contains: (node) => node === child };
    const other = { contains: () => false };
    assert.equal(focusTargetHoldsFocus(container, container), true);
    assert.equal(focusTargetHoldsFocus(container, child), true);
    assert.equal(focusTargetHoldsFocus(container, other), false);
    assert.equal(focusTargetHoldsFocus(null, child), false);
    assert.equal(focusTargetHoldsFocus(container, null), false);
});
