// Design fidelity gate. Visual source changes (routes.json routes with `fidelity: true`)
// need fidelity evidence: a report written by `npm.cmd run fidelity` that verifies against the
// current spec, every listed source and (locally) its image artifacts, or an explicit
// exemption with a reason.
//
// Two entry points share these rules:
// - `worktreeFailures` (the end-of-turn check in core.mjs, every client): the plan in
//   docs/agent/context.md must carry `**Fidelity:**` naming a spec, or `n/a — <reason>`.
// - `commitFailures` (lint:fidelity in CI, hook-independent): each commit that changes or
//   deletes a visual file must also write a report that verifies at that commit and covers the
//   changed files, or carry a `Fidelity: <reason>` trailer.
// The integrity hash and artifact hashes stop skipped, stale or hand-written evidence; they
// do not stop someone deliberately re-implementing the tool.
import fs from 'node:fs';
import path from 'node:path';
import { meaningfulReason, verifyReport } from '../fidelity/fidelity-core.mjs';

export const REPORT_GLOB = /^docs\/design\/fidelity\/[^/]+\/report\.json$/;
const FIELD = /^\*\*Fidelity:\*\*\s*(.+)$/m;
const EXEMPT = /^n\/?a\b\s*[—–-]*\s*(.*)$/i;
const SPEC_PATH = /`([^`]+\.json)`|(\S+\/spec\.json)/;

export function visualGlobs(routes, toRegExp) {
    return (routes.routes || [])
        .filter((route) => route.fidelity)
        .flatMap((route) => route.paths || [])
        .map((pattern) => toRegExp(pattern));
}

export function isVisual(relative, globs) {
    const slash = relative.replace(/\\/g, '/');
    return globs.some((regex) => regex.test(slash));
}

/**
 * Reads the plan's Fidelity field from context.md text.
 * Returns { hasPlan, field: null | { exempt: reason } | { spec: path } | { invalid: text } }.
 */
export function planFidelity(contextText) {
    if (!contextText || /^No plan under execution\.?\s*$/m.test(contextText)) {
        return { hasPlan: false, field: null };
    }
    const hasPlan = /^## .+$/m.test(contextText);
    const match = contextText.match(FIELD);
    if (!match) return { hasPlan, field: null };
    const value = match[1].trim();
    const exempt = value.match(EXEMPT);
    if (exempt) {
        const reason = exempt[1].trim();
        return { hasPlan, field: meaningfulReason(reason) ? { exempt: reason } : { invalid: value } };
    }
    const spec = value.match(SPEC_PATH);
    if (spec) return { hasPlan, field: { spec: (spec[1] || spec[2]).replace(/\\/g, '/') } };
    return { hasPlan, field: { invalid: value } };
}

/** True once the plan's execution log records any work. */
export function executionStarted(planText) {
    const log = planText.split(/^### Execution log\s*$/m)[1];
    if (log === undefined) return false;
    const body = log.split(/^## /m)[0].trim();
    return body !== '' && !/^Not started\.?$/i.test(body);
}

function readers(root) {
    const absolute = (relative) => path.join(root, relative);
    return {
        read: (relative) => (fs.existsSync(absolute(relative)) ? fs.readFileSync(absolute(relative), 'utf8') : null),
        readBinary: (relative) => (fs.existsSync(absolute(relative)) ? fs.readFileSync(absolute(relative)) : null),
    };
}

/** End-of-turn rule for the working tree. `changed` lists repo-relative changed files. */
export function worktreeFailures(root, changed, globs) {
    const visual = changed.filter((relative) => isVisual(relative, globs)).sort();
    if (visual.length === 0) return [];
    const listed = visual.join(', ');
    const { read, readBinary } = readers(root);
    const { hasPlan, field } = planFidelity(read('docs/agent/context.md'));
    if (!hasPlan) {
        return [
            `fidelity: visual files changed (${listed}) but docs/agent/context.md has no plan. Record the plan with a **Fidelity:** field (spec path, or n/a — reason).`,
        ];
    }
    if (!field) {
        return [
            `fidelity: visual files changed (${listed}); the plan needs a **Fidelity:** field naming its spec (docs/design/fidelity/<batch>/spec.json) or "n/a — reason".`,
        ];
    }
    if (field.invalid) {
        return [`fidelity: **Fidelity:** "${field.invalid}" names neither a spec.json path nor "n/a — <reason in words>".`];
    }
    if (field.exempt) return [];
    const specText = read(field.spec);
    if (specText === null) return [`fidelity: spec ${field.spec} does not exist.`];
    const reportDir = path.posix.dirname(field.spec);
    const reportPath = `${reportDir}/report.json`;
    const reportText = read(reportPath);
    const rerun = `Run npm.cmd run fidelity -- ${field.spec} and look at the overlays.`;
    if (reportText === null) return [`fidelity: no ${reportPath} yet. ${rerun}`];
    let report;
    try {
        report = JSON.parse(reportText);
    } catch {
        return [`fidelity: ${reportPath} is not valid JSON. ${rerun}`];
    }
    const failures = [];
    const uncovered = visual.filter((relative) => !(relative in (report.sources || {})));
    if (uncovered.length) {
        failures.push(`fidelity: ${uncovered.join(', ')} changed but ${field.spec} does not list them in "sources".`);
    }
    const problems = verifyReport(report, { specText, read, readBinary, reportDir, requireArtifacts: true });
    if (problems.length) failures.push(`fidelity: ${reportPath}: ${problems.join('; ')}. ${rerun}`);
    return failures;
}

/**
 * CI rule for one commit. `paths` are the commit's changed paths (merges: paths that differ
 * from every parent), `show(path)` returns the file text at the commit or null when it does not
 * exist there, `trailer` is the Fidelity trailer value ('' when absent).
 */
export function commitFailures({ sha, subject, paths, show, trailer }, globs) {
    const visual = paths.filter((relative) => isVisual(relative, globs));
    if (visual.length === 0) return [];
    const label = `${sha.slice(0, 10)} ${subject}`;
    if (trailer) {
        return meaningfulReason(trailer) ? [] : [`${label}: Fidelity trailer "${trailer}" gives no reason.`];
    }
    const covered = new Set();
    const problems = [];
    let verified = 0;
    for (const reportPath of paths.filter((relative) => REPORT_GLOB.test(relative))) {
        let report;
        try {
            report = JSON.parse(show(reportPath) || '');
        } catch {
            problems.push(`${reportPath} is not valid JSON`);
            continue;
        }
        const specPath = report.spec || `${path.posix.dirname(reportPath)}/spec.json`;
        const issues = verifyReport(report, { specText: show(specPath), read: show, requireArtifacts: false });
        if (issues.length) {
            problems.push(`${reportPath}: ${issues.join('; ')}`);
            continue;
        }
        verified += 1;
        for (const relative of Object.keys(report.sources || {})) covered.add(relative);
    }
    const missing = visual.filter((relative) =>
        // A deleted visual file cannot be hashed: any verified report in the commit covers it.
        show(relative) === null ? verified === 0 : !covered.has(relative),
    );
    if (missing.length === 0) return [];
    const detail = problems.length ? ` (${problems.join(' | ')})` : '';
    return [
        `${label}: ${missing.join(', ')} changed without fidelity evidence for this commit${detail}. Commit a docs/design/fidelity/<batch>/report.json from npm.cmd run fidelity against these files, or add a "Fidelity: <reason>" trailer.`,
    ];
}
