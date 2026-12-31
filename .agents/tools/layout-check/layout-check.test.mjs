import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test, before, after } from 'node:test';
import { chromium } from 'playwright-core';
import {
    baselineIdentityKey,
    compareToBaseline,
    consoleRuntimeSelector,
    globToRegExp,
    httpRuntimeSelector,
    isFailedLoadResourceConsoleMessage,
    runtimeMatchesUrlPattern,
    shouldIgnoreRequestFailure,
} from './runtime-keys.mjs';
import {
    expectedDocumentStatus,
    isArticlePath,
    isExcepted,
    pickArticleHref,
    pruneRefusalReason,
    validateConfig,
} from './run-rules.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURES_DIR = path.join(__dirname, 'fixtures');

let server;
let baseUrl;
let browser;
let context;
let page;

function getBrowserChecksSource() {
    let src = fs.readFileSync(path.join(__dirname, 'checks.mjs'), 'utf8');
    return src.replace(/^export /gm, '');
}

function startStaticServer() {
    return new Promise((resolve) => {
        server = http.createServer((req, res) => {
            const rel = decodeURIComponent(req.url.split('?')[0].replace(/^\//, '')) || 'index.html';
            const filePath = path.join(FIXTURES_DIR, rel);
            if (!filePath.startsWith(FIXTURES_DIR) || !fs.existsSync(filePath)) {
                res.writeHead(404);
                res.end('not found');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(fs.readFileSync(filePath));
        });
        server.listen(0, '127.0.0.1', () => {
            const { port } = server.address();
            baseUrl = `http://127.0.0.1:${port}`;
            resolve();
        });
    });
}

async function openFixture(name) {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(`${baseUrl}/${name}`, { waitUntil: 'load' });
    await page.evaluate(
        () =>
            new Promise((resolve) => {
                requestAnimationFrame(() => requestAnimationFrame(resolve));
            }),
    );
}

async function runCheck(fnName) {
    return page.evaluate(new Function(`${getBrowserChecksSource()}; return ${fnName}();`));
}

async function runLayoutChecks() {
    return page.evaluate(new Function(`${getBrowserChecksSource()}; return runLayoutChecksInPage();`));
}

function hasCheck(issues, check) {
    return issues.some((i) => i.check === check);
}

before(async () => {
    await startStaticServer();
    browser = await chromium.launch({ channel: 'chrome', headless: true });
    context = await browser.newContext({ reducedMotion: 'reduce' });
    page = await context.newPage();
});

after(async () => {
    await browser?.close();
    server?.close();
});

test('horizontal scroll positive and negative', async () => {
    await openFixture('horizontal-scroll-positive.html');
    let issues = await runCheck('checkHorizontalScroll');
    assert.ok(hasCheck(issues, 'horizontal-scroll'));

    await openFixture('horizontal-scroll-negative.html');
    issues = await runLayoutChecks();
    assert.equal(hasCheck(issues, 'horizontal-scroll'), false);
});

test('unclipped overflow positive and negative', async () => {
    await openFixture('unclipped-positive.html');
    let issues = await runCheck('checkUnclippedOverflow');
    assert.ok(hasCheck(issues, 'unclipped-overflow'));

    await openFixture('unclipped-negative.html');
    issues = await runCheck('checkUnclippedOverflow');
    assert.equal(issues.length, 0);
});

test('page margin positive and negative', async () => {
    await openFixture('page-margin-positive.html');
    let issues = await runCheck('checkPageMargin');
    assert.ok(hasCheck(issues, 'page-margin'));

    await openFixture('page-margin-negative.html');
    issues = await runCheck('checkPageMargin');
    assert.equal(issues.length, 0);
});

test('page margin ignores what a scrolling row hides and items that peek past the screen edge', async () => {
    await openFixture('page-margin-row-negative.html');
    assert.deepEqual(await runCheck('checkPageMargin'), []);
});

test('page margin still reports visible text in the margin of a row', async () => {
    await openFixture('page-margin-row-positive.html');
    const issues = await runCheck('checkPageMargin');
    for (const id of ['p-lone', 'p-inside', 'p-start', 'p-escape']) {
        assert.ok(issues.some((issue) => issue.selector.includes(id)), `${id}: ${JSON.stringify(issues)}`);
    }
    assert.equal(issues.length, 4);
});

test('explicit full section can reach the edges and switching to page restores the gutter check', async () => {
    await openFixture('page-margin-section-modes.html');
    assert.deepEqual(await runCheck('checkPageMargin'), []);

    await page.locator('#mode-frame').evaluate((frame) => { frame.dataset.sectionWidth = 'page'; });
    const issues = await runCheck('checkPageMargin');
    assert.equal(issues.length, 2, JSON.stringify(issues));
    assert.ok(issues.every((issue) => issue.check === 'page-margin'));

    await page.locator('#mode-frame').evaluate((frame) => { frame.dataset.sectionWidth = 'full'; });
    assert.deepEqual(await runCheck('checkPageMargin'), []);
});

test('a full frame does not exempt page siblings or ordinary page content', async () => {
    await openFixture('page-margin-section-modes.html');
    await page.evaluate(() => {
        document.querySelector('main').insertAdjacentHTML('beforeend', `
            <div class="section" data-section-id="page-sibling" data-section-width="page">
                <p id="page-sibling-text">Page sibling at the edge</p>
            </div>
            <p id="ordinary-text">Ordinary content at the edge</p>
        `);
    });
    const issues = await runCheck('checkPageMargin');
    const ids = await page.evaluate((findings) => findings.map((issue) => document.querySelector(issue.selector)?.id).sort(), issues);
    assert.deepEqual(ids, ['ordinary-text', 'page-sibling-text']);
});

test('missing, empty, unknown modes and non-frame full markers retain the gutter check', async () => {
    for (const mode of [null, '', 'wide', 'FULL']) {
        await openFixture('page-margin-section-modes.html');
        await page.locator('#mode-frame').evaluate((frame, value) => {
            if (value === null) frame.removeAttribute('data-section-width');
            else frame.setAttribute('data-section-width', value);
        }, mode);
        assert.equal((await runCheck('checkPageMargin')).length, 2, `mode: ${mode}`);
    }
    for (const attribute of ['class', 'data-section-id']) {
        await openFixture('page-margin-section-modes.html');
        await page.locator('#mode-frame').evaluate((frame, name) => frame.removeAttribute(name), attribute);
        assert.equal((await runCheck('checkPageMargin')).length, 2, `missing: ${attribute}`);
    }
});

test('the nearest section frame controls the gutter exemption in nested frames', async () => {
    for (const innerMode of [null, 'page', 'unknown', 'full']) {
        await openFixture('page-margin-section-modes.html');
        await page.locator('#mode-frame').evaluate((outer, mode) => {
            const inner = document.createElement('div');
            inner.className = 'section';
            inner.dataset.sectionId = 'nested-frame';
            if (mode !== null) inner.dataset.sectionWidth = mode;
            while (outer.firstChild) inner.append(outer.firstChild);
            outer.append(inner);
        }, innerMode);
        assert.equal((await runCheck('checkPageMargin')).length, innerMode === 'full' ? 0 : 2, `inner mode: ${innerMode}`);
    }
    await openFixture('page-margin-section-modes.html');
    await page.locator('#mode-frame').evaluate((outer) => {
        outer.dataset.sectionWidth = 'page';
        outer.insertAdjacentHTML('beforeend', `
            <div class="section" data-section-id="nested-full" data-section-width="full">
                <p id="nested-full-text">Nested full content</p>
            </div>
        `);
    });
    const issues = await runCheck('checkPageMargin');
    const ids = await page.evaluate((findings) => findings.map((issue) => document.querySelector(issue.selector)?.id).sort(), issues);
    assert.deepEqual(ids, ['mode-heading', 'mode-link']);
});

test('full sections still report overflow, clipped text and invalid tap targets', async () => {
    await openFixture('page-margin-section-modes.html');
    await page.locator('#mode-frame').evaluate((frame) => {
        frame.insertAdjacentHTML('beforeend', `
            <div id="wide-content" style="width:600px;height:32px">Overflow</div>
            <div id="clipped-content" style="width:100px;height:16px;overflow:hidden;white-space:nowrap">
                This text deliberately exceeds the clipping box.
            </div>
            <div style="display:flex;gap:0">
                <div role="button" tabindex="0" aria-label="First small target" style="width:12px;height:12px"></div>
                <div role="button" tabindex="0" aria-label="Second small target" style="width:12px;height:12px"></div>
            </div>
        `);
    });
    const issues = await runLayoutChecks();
    for (const check of ['horizontal-scroll', 'unclipped-overflow', 'clipped-text', 'tap-targets']) {
        assert.ok(hasCheck(issues, check), `${check}: ${JSON.stringify(issues)}`);
    }
    assert.equal(hasCheck(issues, 'page-margin'), false, JSON.stringify(issues));
});

test('full section mode does not bypass the page-margin token requirement', async () => {
    await openFixture('page-margin-section-modes.html');
    await page.evaluate(() => document.documentElement.style.setProperty('--page-margin', 'initial'));
    assert.deepEqual(await runCheck('checkPageMargin'), [
        { check: 'page-margin', selector: ':root', detail: 'page-margin-undefined' },
    ]);
    await page.evaluate(() => {
        document.documentElement.style.setProperty('--page-margin', '0px');
        document.querySelector('#mode-frame').dataset.sectionWidth = 'page';
    });
    assert.deepEqual(await runCheck('checkPageMargin'), []);
});

test('tap targets positive and negatives', async () => {
    await openFixture('tap-target-positive.html');
    let issues = await runCheck('checkTapTargets');
    assert.ok(hasCheck(issues, 'tap-targets'));

    await openFixture('tap-target-adjacent-large-positive.html');
    issues = await runCheck('checkTapTargets');
    assert.ok(hasCheck(issues, 'tap-targets'));

    await openFixture('tap-target-spacing-negative.html');
    issues = await runCheck('checkTapTargets');
    assert.equal(issues.length, 0);

    await openFixture('tap-target-inline-link-negative.html');
    issues = await runCheck('checkTapTargets');
    assert.equal(issues.length, 0);
});

test('clipped text positive and negative', async () => {
    await openFixture('clipped-text-positive.html');
    let issues = await runCheck('checkClippedText');
    assert.ok(hasCheck(issues, 'clipped-text'));

    await openFixture('clipped-text-negative.html');
    issues = await runCheck('checkClippedText');
    assert.equal(issues.length, 0);
});

test('screen-reader-only text is not clipped text; a plain 1px box still is', async () => {
    await openFixture('clipped-text-sr-only-negative.html');
    let issues = await runCheck('checkClippedText');
    assert.equal(issues.length, 0, JSON.stringify(issues));

    await openFixture('clipped-text-tiny-box-positive.html');
    issues = await runCheck('checkClippedText');
    assert.ok(hasCheck(issues, 'clipped-text'));

    await openFixture('clipped-text-positive.html');
    issues = await runCheck('checkClippedText');
    assert.ok(hasCheck(issues, 'clipped-text'));
});

test('review: text escaping a static clip box or through a fixed child is still reported', async () => {
    await openFixture('clipped-text-escaping-child-positive.html');
    const issues = await runCheck('checkClippedText');
    assert.equal(issues.filter((issue) => issue.check === 'clipped-text').length, 2, JSON.stringify(issues));
});

test('runtime module mount positive and negative', async () => {
    await openFixture('runtime-module-positive.html');
    let issues = await runCheck('checkModuleMountState');
    assert.ok(issues.some((i) => i.check === 'runtime'));

    await openFixture('runtime-module-negative.html');
    issues = await runCheck('checkModuleMountState');
    assert.equal(issues.length, 0);
});

test('runtime console error is detectable', async () => {
    const errors = [];
    page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
    });
    await openFixture('runtime-console-positive.html');
    assert.ok(errors.some((e) => e.includes('fixture-runtime-error')));
    page.removeAllListeners('console');
});

test('skipped inert and closed dialog', async () => {
    await openFixture('skipped-inert-negative.html');
    let issues = await runCheck('checkUnclippedOverflow');
    assert.equal(issues.length, 0);

    await openFixture('skipped-dialog-negative.html');
    issues = await runCheck('checkUnclippedOverflow');
    assert.equal(issues.length, 0);
});

const T1_UTILITY_CLASSES = [
    'w-full',
    'h-full',
    'mt-6',
    'grid-cols-1',
    'flex-col',
    'self-start',
    'border-t',
    'pe-0',
    'mx-auto',
    'mb-1',
    'space-y-6',
    'order-2',
    'inset-0',
    'pointer-events-none',
    'cursor-pointer',
    'overflow-x-auto',
];

test('stable selectors omit theme numeric IDs and utility classes', async () => {
    await openFixture('selector-stability.html');
    const selector = await page.evaluate(
        new Function(
            `${getBrowserChecksSource()}; const el = document.querySelector('p'); return stableSelector(el);`,
        ),
    );
    assert.ok(!/\d{6,}/.test(selector));
    for (const util of T1_UTILITY_CLASSES) {
        assert.ok(!selector.includes(`.${util}`), `selector must not include .${util}: ${selector}`);
    }
    assert.ok(selector.includes('template__scroll_categories_B8wjNV'));
});

test('V1 classes with utility syntax never enter selectors', async () => {
    await openFixture('selector-utility-syntax.html');
    const selector = await page.evaluate(
        new Function(
            `${getBrowserChecksSource()}; return stableSelector(document.querySelector('p'));`,
        ),
    );
    assert.ok(!/[[\]:/]/.test(selector.replace(/:nth-of-type\(\d+\)/g, '')), selector);
    assert.ok(!selector.includes('overscroll'), selector);
    assert.ok(selector.includes('.product__media'), selector);
});

test('V2 a peek inside a full-width clipping section is not reported', async () => {
    await openFixture('unclipped-fullwidth-clipper-negative.html');
    const issues = await runLayoutChecks();
    assert.equal(hasCheck(issues, 'unclipped-overflow'), false);
    assert.equal(hasCheck(issues, 'page-margin'), false);
});

test('V3 a zero page margin is valid; an undefined one is reported', async () => {
    await openFixture('page-margin-zero-negative.html');
    let issues = await runCheck('checkPageMargin');
    assert.equal(issues.length, 0);

    await openFixture('page-margin-undefined-positive.html');
    issues = await runCheck('checkPageMargin');
    assert.deepEqual(issues, [{ check: 'page-margin', selector: ':root', detail: 'page-margin-undefined' }]);
});

test('V4 adjacent 23.6px buttons are undersized', async () => {
    await openFixture('tap-target-subpixel-positive.html');
    const issues = await runCheck('checkTapTargets');
    assert.equal(issues.filter((i) => i.check === 'tap-targets').length, 2);
});

test('V5 one clipped edge does not hide the other', async () => {
    await openFixture('unclipped-one-edge-positive.html');
    const issues = await runCheck('checkUnclippedOverflow');
    // The 0…500px clipper overflows too; the child must be reported on its own unclipped right edge.
    assert.ok(
        issues.some((i) => i.check === 'unclipped-overflow' && i.selector.includes('.wide')),
        JSON.stringify(issues),
    );
});

test('stable selectors normalize derived element ids (T2)', async () => {
    await openFixture('selector-element-id.html');
    const selectors = await page.evaluate(
        new Function(`${getBrowserChecksSource()}; return {
      button: stableSelector(document.querySelector('button')),
      link: stableSelector(document.querySelector('a')),
    };`),
    );
    assert.ok(!/\d{6,}/.test(selectors.button));
    assert.ok(!/\d{6,}/.test(selectors.link));
    assert.ok(selectors.button.includes('featured-products-template__featured_products_qR6LKN-tab-2'));
    assert.ok(selectors.link.includes('blog-template__main-tab-1'));
});

test('runtime console errors are distinct baseline keys', async () => {
    const a = consoleRuntimeSelector('Failed to load resource: the server responded with a status of 400 ()');
    const b = consoleRuntimeSelector('Failed to load resource: the server responded with a status of 404 (Not Found)');
    assert.notEqual(a, b);
    assert.notEqual(baselineIdentityKey({ page: 'home', check: 'runtime', selector: a }), baselineIdentityKey({ page: 'home', check: 'runtime', selector: b }));

    const baseline = [{ page: 'home', check: 'runtime', selector: a, widths: '1440' }];
    const current = [
        { page: 'home', check: 'runtime', selector: a, widths: '1440' },
        { page: 'home', check: 'runtime', selector: b, widths: '1440' },
    ];
    const newIssues = compareToBaseline(current, baseline);
    assert.equal(newIssues.length, 1);
    assert.equal(newIssues[0].selector, b);
});

test('config URL patterns match full http runtime selectors', () => {
    const storefront = 'http://127.0.0.1:9292';
    const shopApp = {
        check: 'runtime',
        selector: httpRuntimeSelector('GET', 'https://shop.app/accounts/pre_auth', storefront),
    };
    const graphql = {
        check: 'runtime',
        selector: httpRuntimeSelector(
            'POST',
            'http://127.0.0.1:9292/api/2024-07/graphql.json',
            storefront,
        ),
    };
    const benign = {
        check: 'runtime',
        selector: httpRuntimeSelector('GET', 'https://example.com/foo', storefront),
    };

    assert.ok(runtimeMatchesUrlPattern(shopApp, '**://shop.app/**'));
    assert.ok(runtimeMatchesUrlPattern(graphql, '**/api/**/graphql.json'));
    assert.equal(runtimeMatchesUrlPattern(benign, '**://shop.app/**'), false);
    assert.equal(runtimeMatchesUrlPattern(benign, '**/api/**/graphql.json'), false);

    assert.ok(globToRegExp('**://shop.app/**').test(shopApp.selector));
});

test('S2 drops Failed to load resource console messages', () => {
    assert.ok(
        isFailedLoadResourceConsoleMessage(
            'Failed to load resource: the server responded with a status of 403 ()',
        ),
    );
    const kept = consoleRuntimeSelector('[shopify-account] Menu missing');
    assert.ok(!isFailedLoadResourceConsoleMessage('[shopify-account] Menu missing'));
    assert.ok(kept.startsWith('console:'));
});

test('S3 ignores net::ERR_ABORTED request failures', () => {
    assert.ok(shouldIgnoreRequestFailure('net::ERR_ABORTED'));
    assert.equal(shouldIgnoreRequestFailure('net::ERR_CONNECTION_REFUSED'), false);
});

test('prune-baseline refuses --page and --widths', () => {
    const repoRoot = path.resolve(__dirname, '../../..');
    const script = path.join(__dirname, 'layout-check.mjs');
    const withPage = spawnSync(process.execPath, [script, '--prune-baseline', '--page', 'home'], {
        cwd: repoRoot,
        encoding: 'utf8',
    });
    assert.notEqual(withPage.status, 0);
    assert.match(withPage.stderr + withPage.stdout, /--prune-baseline cannot be used with --page/);

    const withWidths = spawnSync(process.execPath, [script, '--prune-baseline', '--widths', '320'], {
        cwd: repoRoot,
        encoding: 'utf8',
    });
    assert.notEqual(withWidths.status, 0);
    assert.match(
        withWidths.stderr + withWidths.stdout,
        /--prune-baseline cannot be used with --page or --widths/,
    );
});

test('the locked-channel console exception matches that exact message only', () => {
    const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'layout-check.config.json'), 'utf8'));
    const message =
        '[shopify-account] Menu "customer-account-main-menu" not found in Storefront API. Falling back to default menu items.';
    const issue = (text, check = 'runtime') => ({ check, selector: consoleRuntimeSelector(text) });

    assert.equal(isExcepted(issue(message), config), true);
    assert.equal(isExcepted(issue(message, 'clipped-text'), config), false);
    for (const other of [
        message.replace('customer-account-main-menu', 'main-menu'),
        `${message} Extra`,
        '[shopify-account] Sign-in failed.',
        'Uncaught TypeError: x is not a function',
    ]) {
        assert.equal(isExcepted(issue(other), config), false, other);
    }
});

test('the shop.app framing exception matches that message only', () => {
    const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'layout-check.config.json'), 'utf8'));
    const message =
        'Framing \'https://shop.app/\' violates the following Content Security Policy directive: "frame-ancestors https://joey-new-store.myshopify.com https://joey-new-sto';
    const issue = (text, check = 'runtime') => ({ check, selector: consoleRuntimeSelector(text) });

    assert.equal(isExcepted(issue(message), config), true);
    assert.equal(isExcepted(issue(message, 'clipped-text'), config), false);
    for (const other of [
        message.replace('https://shop.app/', 'https://example.com/'),
        message.replace('frame-ancestors', 'frame-src'),
        "Refused to load the script 'https://shop.app/x.js'",
    ]) {
        assert.equal(isExcepted(issue(other), config), false, other);
    }
});

test('config exception without reason fails validation', () => {
    assert.throws(
        () => validateConfig({ exceptions: [{ selector: '#x', checks: ['page-margin'] }] }),
        /Config error: exception is missing a non-empty "reason"/,
    );
    assert.throws(
        () => validateConfig({ exceptions: [{ selector: '#x', checks: ['page-margin'], reason: '   ' }] }),
        /missing a non-empty "reason"/,
    );
});

test('config exception needs a checks array and a selector or urlPattern', () => {
    assert.throws(
        () => validateConfig({ exceptions: [{ selector: '#x', reason: 'r' }] }),
        /must include a checks array/,
    );
    assert.throws(
        () => validateConfig({ exceptions: [{ checks: ['runtime'], reason: 'r' }] }),
        /must include selector or urlPattern/,
    );
    assert.doesNotThrow(() =>
        validateConfig({ exceptions: [{ urlPattern: 'https://x/*', checks: ['runtime'], reason: 'r' }] }),
    );
    assert.doesNotThrow(() => validateConfig({ exceptions: [{ selector: '#x', checks: ['page-margin'], reason: 'r' }] }));
});

test('U2 article URL filter excludes tag listings and blog roots', () => {
    assert.equal(isArticlePath('/blogs/news/tagged/hydrating-moisturizers'), false);
    assert.equal(isArticlePath('/blogs/news/tagged'), false);
    assert.equal(isArticlePath('/blogs/news'), false);
    assert.equal(isArticlePath('/blogs/news/my-first-post'), true);
    assert.equal(isArticlePath('https://shop.example/blogs/news/my-first-post?x=1'), true);
    assert.equal(
        pickArticleHref(['/blogs/news', '/blogs/news/tagged/a', '/blogs/news/real-post']),
        '/blogs/news/real-post',
    );
    assert.equal(pickArticleHref(['/blogs/news/tagged/a']), null);
});

test('U3 prune refuses after new issues or document retries', () => {
    assert.equal(pruneRefusalReason({ newIssueCount: 0, documentRetries: 0 }), null);
    assert.match(pruneRefusalReason({ newIssueCount: 2, documentRetries: 0 }), /new issue/);
    assert.match(pruneRefusalReason({ newIssueCount: 0, documentRetries: 1 }), /retry/);
});

test('U3 expected document status is 404 only for not-found', () => {
    assert.equal(expectedDocumentStatus('not-found'), 404);
    assert.equal(expectedDocumentStatus('home'), 200);
});
