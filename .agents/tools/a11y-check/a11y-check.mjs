#!/usr/bin/env node
/**
 * Accessibility check: runs axe-core (WCAG 2.0 to 2.2, levels A and AA) on the storefront pages
 * of the layout check and on the overlays listed under `states`.
 *
 *   npm.cmd run test:a11y [-- --page <key>]
 *
 * Needs `shopify theme dev` and Chrome. Optional env: LAYOUT_BASE_URL, STOREFRONT_PASSWORD.
 * Exits 1 on a violation, or when a page or overlay could not be checked. Automated rules find
 * only part of the problems: keyboard order, focus return and screen reader output stay manual.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { discoverPages, landingProblem, openPage } from '../layout-check/pages.mjs';
import { expectedDocumentStatus } from '../layout-check/run-rules.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '../../..');
const REPORT_DIR = path.join(ROOT, '.tmp-a11y-check');
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const WORKERS = 4;

/** Problems of a config: every state and exception must say what it is for. */
export function configProblems(config) {
    const problems = [];
    if (!Array.isArray(config.widths) || config.widths.length === 0) problems.push('widths must list a width');
    for (const [index, state] of (config.states || []).entries()) {
        if (!state.key || !state.page || !state.click || !state.waitFor || !state.width)
            problems.push(`states[${index}] needs key, page, width, click and waitFor`);
    }
    for (const [index, exception] of (config.exceptions || []).entries()) {
        if (!exception.rule || !exception.selector || !String(exception.reason || '').trim())
            problems.push(`exceptions[${index}] needs rule, selector and reason`);
    }
    return problems;
}

/** One entry per rule and element, with the runs it was seen in; excepted elements are dropped. */
export function collectIssues(runs, exceptions = []) {
    const issues = new Map();
    for (const { label, violations } of runs) {
        for (const { id, impact, help, nodes } of violations) {
            for (const node of nodes) {
                const selector = node.target.flat(Infinity).join(' ');
                if (exceptions.some((item) => item.rule === id && selector.startsWith(item.selector))) continue;
                const key = `${id}\0${selector}`;
                const issue = issues.get(key) || { rule: id, impact, help, selector, detail: node.failureSummary, seen: [] };
                issue.seen.push(label);
                issues.set(key, issue);
            }
        }
    }
    return [...issues.values()].sort((a, b) => a.rule.localeCompare(b.rule));
}

async function main() {
    const envPath = path.join(ROOT, '.env');
    if (fs.existsSync(envPath)) process.loadEnvFile(envPath);
    const read = (file) => JSON.parse(fs.readFileSync(path.join(HERE, file), 'utf8'));
    const config = read('a11y-check.config.json');
    const layout = read('../layout-check/layout-check.config.json');
    const problems = configProblems(config);
    if (problems.length) throw new Error(`Config error: ${problems.join('; ')}`);
    const baseUrl = process.env.LAYOUT_BASE_URL || layout.baseUrl;
    const pageFlag = process.argv.indexOf('--page');
    const only = pageFlag === -1 ? null : process.argv[pageFlag + 1];
    await fetch(baseUrl, { signal: AbortSignal.timeout(15000), redirect: 'manual' }).catch((error) => {
        throw new Error(`Cannot reach ${baseUrl} (${error.cause?.code || error.message}). Is shopify:dev running?`);
    });

    const axePath = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
    const browser = await chromium.launch({ channel: 'chrome', headless: true });
    try {
        const context = await browser.newContext({ reducedMotion: 'reduce' });
        await context.addInitScript((entries) => {
            for (const [key, value] of Object.entries(entries)) localStorage.setItem(key, value);
        }, layout.presetLocalStorage ?? {});
        const scout = await context.newPage();
        const pages = await discoverPages(scout, baseUrl, layout);
        await scout.close();

        const jobs = Object.keys(pages).flatMap((key) => config.widths.map((width) => ({ page: key, width })));
        jobs.push(...(config.states || []));
        const queue = jobs.filter((job) => !only || job.page === only);
        if (queue.length === 0) throw new Error(`No page "${only}". Pages: ${Object.keys(pages).join(', ')}`);
        const runs = [];
        const failed = [];
        const worker = async () => {
            for (let job = queue.shift(); job; job = queue.shift()) {
                const label = `${job.key || job.page} ${job.width}`;
                const page = await context.newPage();
                try {
                    if (!pages[job.page]) throw new Error(`unknown page "${job.page}"`);
                    await page.setViewportSize({ width: job.width, height: 900 });
                    const url = new URL(pages[job.page], baseUrl).href;
                    const response = await openPage(page, url, { waitUntil: 'load', timeout: 45000 });
                    const expected = expectedDocumentStatus(job.page);
                    if (response.status() !== expected) throw new Error(`HTTP ${response.status()}, expected ${expected}`);
                    await page.evaluate(() => document.fonts.ready);
                    if (job.click) {
                        await page.locator(job.click).first().click({ timeout: 10000 });
                        await page.locator(job.waitFor).first().waitFor({ state: 'visible', timeout: 10000 });
                    }
                    await page.waitForTimeout(400);
                    const elsewhere = landingProblem(url, page.url());
                    if (elsewhere) throw new Error(elsewhere);
                    await page.addScriptTag({ path: axePath });
                    const result = await page.evaluate(
                        (tags) => window.axe.run(document, { runOnly: tags, resultTypes: ['violations'] }),
                        TAGS,
                    );
                    if (result.passes.length === 0) throw new Error('axe checked nothing');
                    runs.push({ label, violations: result.violations });
                } catch (error) {
                    failed.push(`${label}: ${String(error.message).split('\n')[0]}`);
                } finally {
                    await page.close();
                }
            }
        };
        await Promise.all(Array.from({ length: WORKERS }, worker));

        const issues = collectIssues(runs, config.exceptions);
        fs.mkdirSync(REPORT_DIR, { recursive: true });
        fs.writeFileSync(path.join(REPORT_DIR, 'report.json'), `${JSON.stringify({ baseUrl, failed, issues }, null, 4)}\n`);
        for (const issue of issues) {
            console.log(`${issue.impact}  ${issue.rule}  ${issue.selector}`);
            console.log(`    ${issue.help} (${issue.seen.length} runs, first: ${issue.seen[0]})`);
        }
        for (const line of failed) console.error(`not checked: ${line}`);
        console.log(`${runs.length} runs checked, ${issues.length} issues, ${failed.length} not checked. Details: .tmp-a11y-check/report.json`);
        if (issues.length || failed.length) process.exitCode = 1;
    } finally {
        await browser.close();
    }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
    main().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });
}
