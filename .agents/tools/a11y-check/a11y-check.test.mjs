import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { handlePasswordPage, landingProblem, openPage } from '../layout-check/pages.mjs';
import { collectIssues, configProblems } from './a11y-check.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));

test('the committed config is valid, and incomplete entries are named', () => {
    assert.deepEqual(configProblems(JSON.parse(fs.readFileSync(path.join(HERE, 'a11y-check.config.json'), 'utf8'))), []);
    assert.equal(configProblems({ widths: [], states: [{ key: 'x' }], exceptions: [{ rule: 'label', selector: 'a' }] }).length, 3);
});

test('issues merge per rule and element, and an exception covers its own rule only', () => {
    const violation = (id, target) => ({ id, impact: 'serious', help: 'h', nodes: [{ target, failureSummary: 'f' }] });
    const runs = [
        { label: 'home 390', violations: [violation('label', ['#a']), violation('color-contrast', ['#a'])] },
        { label: 'home 1440', violations: [violation('label', ['#a']), violation('label', [['#host', '.b']])] },
    ];
    const all = collectIssues(runs);
    assert.deepEqual(all.map((issue) => [issue.rule, issue.selector, issue.seen.length]), [
        ['color-contrast', '#a', 1],
        ['label', '#a', 2],
        ['label', '#host .b', 1],
    ]);
    const excepted = collectIssues(runs, [{ rule: 'label', selector: '#a', reason: 'r' }]);
    assert.deepEqual(excepted.map((issue) => issue.rule), ['color-contrast', 'label']);
});

test('a page that ends elsewhere is not a checked page', () => {
    const cart = 'http://127.0.0.1:9292/cart';
    assert.equal(landingProblem(cart, 'http://127.0.0.1:9292/cart/?a=1#x'), null);
    assert.match(landingProblem(cart, 'http://127.0.0.1:9292/'), /ended on/);
    assert.match(landingProblem(cart, 'https://example.com/cart'), /ended on/);
    const search = 'http://127.0.0.1:9292/search?q=a';
    assert.equal(landingProblem(search, `${search}&type=product`), null);
    assert.match(landingProblem(search, 'http://127.0.0.1:9292/search'), /ended on/);
    assert.match(landingProblem(search, 'http://127.0.0.1:9292/search?q=b'), /ended on/);
});

test('the storefront password is entered once, a refused one stops the run', async () => {
    const pageAt = (after) => {
        let url = 'http://127.0.0.1:9292/password';
        return { url: () => url, fill: async () => {}, click: async () => void (url = after), waitForLoadState: async () => {} };
    };
    const saved = process.env.STOREFRONT_PASSWORD;
    process.env.STOREFRONT_PASSWORD = 'fixture';
    try {
        await assert.rejects(handlePasswordPage(pageAt('http://127.0.0.1:9292/password')), /did not accept/);
        const gated = pageAt('http://127.0.0.1:9292/');
        const opened = [];
        gated.goto = async (url) => opened.push(url);
        await openPage(gated, 'http://127.0.0.1:9292/collections/all');
        assert.equal(opened.length, 2, 'the requested page is opened again after the password');
    } finally {
        if (saved === undefined) delete process.env.STOREFRONT_PASSWORD;
        else process.env.STOREFRONT_PASSWORD = saved;
    }
});
