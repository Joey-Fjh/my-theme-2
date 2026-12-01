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
// Exactly the AGENTS.md form: a line that starts `**Status:** Parked — ` (em dash). Other
// dashes, the `**Status.**` form, or the marker inside prose do not park a plan.
export const PARKED = /^\*\*Status:\*\* Parked — /m;

/** Include and exclude patterns of the routes with `fidelity: true`, as regular expressions. */
export function visualGlobs(routes, toRegExp) {
    const visual = (routes.routes || []).filter((route) => route.fidelity);
    return {
        include: visual.flatMap((route) => route.paths || []).map((pattern) => toRegExp(pattern)),
        exclude: visual.flatMap((route) => route.exclude || []).map((pattern) => toRegExp(pattern)),
    };
}

/** `globs` is visualGlobs output, or a plain list of include patterns. */
export function isVisual(relative, globs) {
    const slash = relative.replace(/\\/g, '/');
    const { include, exclude } = Array.isArray(globs) ? { include: globs, exclude: [] } : globs;
    return include.some((regex) => regex.test(slash)) && !exclude.some((regex) => regex.test(slash));
}

/**
 * Splits context.md into its plans (every level-2 heading). A plan is parked only when its
 * status line starts with the explicit marker `Parked —` (the AGENTS.md exception for plans
 * executed and waiting on verification the agent cannot perform); free wording such as "not yet
 * executed, waiting …" never parks a plan. record-check.mjs uses the same rule.
 */
export function splitPlans(contextText) {
    return String(contextText || '')
        .split(/^## /m)
        .slice(1)
        .map((part) => ({
            title: part.split('\n', 1)[0].trim(),
            text: `## ${part}`,
            parked: PARKED.test(part),
        }));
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
    // An exception here is a gate failure, not a hook error, so it blocks a continued turn too.
    try {
        return checkWorktree(root, visual);
    } catch (error) {
        return [`fidelity: the gate could not check the evidence (${error.message}). Fix the spec or report, or re-run npm.cmd run fidelity.`];
    }
}

function checkWorktree(root, visual) {
    const listed = visual.join(', ');
    const { read, readBinary } = readers(root);
    const contextText = read('docs/agent/context.md');
    const plans = /^No plan under execution\.?\s*$/m.test(contextText || '') ? [] : splitPlans(contextText);
    if (plans.length === 0) {
        return [
            `fidelity: visual files changed (${listed}) but docs/agent/context.md has no plan. Record the plan with a **Fidelity:** field (spec path, or n/a — reason).`,
        ];
    }
    // The field that counts is the plan under execution's. When every plan is parked, the edit
    // may belong to any of them, so an exemption holds only if all of them are exempt.
    const active = plans.filter((plan) => !plan.parked);
    const targets = (active.length ? active : plans).map((plan) => ({
        title: plan.title,
        field: planFidelity(plan.text).field,
    }));
    const failures = [];
    for (const { title, field } of targets) {
        if (!field) {
            failures.push(
                `fidelity: visual files changed (${listed}); plan "${title}" needs a **Fidelity:** field naming its spec (docs/design/fidelity/<batch>/spec.json) or "n/a — reason".`,
            );
        } else if (field.invalid) {
            failures.push(
                `fidelity: plan "${title}" **Fidelity:** "${field.invalid}" names neither a spec.json path nor "n/a — <reason in words>".`,
            );
        }
    }
    if (failures.length) return failures;
    const specs = targets.filter(({ field }) => field.spec).map(({ field }) => field.spec);
    if (specs.length === 0) return [];

    const covered = new Set();
    const evidence = specs.map((spec) => ({ spec, ...specEvidence(spec, { read, readBinary }) }));
    for (const { sources, problems } of evidence) {
        if (problems.length === 0) for (const relative of sources) covered.add(relative);
    }
    const uncovered = visual.filter((relative) => !covered.has(relative));
    // One verified report covering every changed file is enough; other reports do not block.
    if (uncovered.length === 0) return [];
    for (const { spec, sources, problems } of evidence) {
        const relevant = specs.length === 1 || uncovered.some((relative) => sources.includes(relative));
        if (problems.length && relevant) {
            failures.push(`fidelity: ${problems.join('; ')}. Run npm.cmd run fidelity -- ${spec} and look at the overlays.`);
        }
    }
    failures.push(
        `fidelity: ${uncovered.join(', ')} changed but no verified report lists them in "sources" (${specs.join(', ')}).`,
    );
    return failures;
}

// Reads one spec's report and verifies it with its local artifacts.
// Returns { sources: [...listed source paths], problems: [...] }.
function specEvidence(spec, { read, readBinary }) {
    const specText = read(spec);
    if (specText === null) return { sources: [], problems: [`spec ${spec} does not exist`] };
    const reportDir = path.posix.dirname(spec);
    const reportPath = `${reportDir}/report.json`;
    const reportText = read(reportPath);
    if (reportText === null) return { sources: [], problems: [`no ${reportPath} yet`] };
    let report;
    try {
        report = JSON.parse(reportText);
    } catch {
        return { sources: [], problems: [`${reportPath} is not valid JSON`] };
    }
    const problems = verifyReport(report, { specText, read, readBinary, reportDir, requireArtifacts: true });
    const sources = report && typeof report.sources === 'object' && report.sources ? Object.keys(report.sources) : [];
    return { sources, problems: problems.length ? [`${reportPath}: ${problems.join('; ')}`] : [] };
}

/**
 * CI rule for one commit. `paths` are the commit's changed paths (merges: paths that differ
 * from every parent), `show(path)` returns the file text at the commit or null when it does not
 * exist there, `trailer` is the Fidelity trailer value ('' when absent).
 */
export function commitFailures({ sha, subject, paths, show, showParent = () => null, trailer }, globs) {
    const visual = paths.filter((relative) => isVisual(relative, globs));
    if (visual.length === 0) return [];
    const label = `${sha.slice(0, 10)} ${subject}`;
    if (trailer) {
        return meaningfulReason(trailer) ? [] : [`${label}: Fidelity trailer "${trailer}" gives no reason.`];
    }
    const covered = new Set();
    const coveredDeleted = new Set();
    const problems = [];
    for (const reportPath of paths.filter((relative) => REPORT_GLOB.test(relative))) {
        const result = verifiedSources(reportPath, show);
        if (result.problem) {
            problems.push(result.problem);
            continue;
        }
        for (const relative of Object.keys(result.sources)) covered.add(relative);
        // A deleted file cannot be hashed. It is covered by the batch that listed it: the report's
        // previous version must itself verify at the parent commit and name the file.
        const previous = verifiedSources(reportPath, showParent);
        if (!previous.problem) for (const relative of Object.keys(previous.sources)) coveredDeleted.add(relative);
    }
    const missing = visual.filter((relative) =>
        show(relative) === null ? !coveredDeleted.has(relative) : !covered.has(relative),
    );
    if (missing.length === 0) return [];
    const detail = problems.length ? ` (${problems.join(' | ')})` : '';
    return [
        `${label}: ${missing.join(', ')} changed without fidelity evidence for this commit${detail}. Commit a docs/design/fidelity/<batch>/report.json from npm.cmd run fidelity against these files, or add a "Fidelity: <reason>" trailer.`,
    ];
}

// Verifies the report at reportPath with `read` (one commit's file reader) and returns
// { sources } when it proves a run at that commit, or { problem }.
function verifiedSources(reportPath, read) {
    let report;
    try {
        report = JSON.parse(read(reportPath) || '');
    } catch {
        return { problem: `${reportPath} is not valid JSON` };
    }
    if (!report || typeof report !== 'object' || Array.isArray(report)) {
        return { problem: `${reportPath}: report was not written by the fidelity tool` };
    }
    const specPath = typeof report.spec === 'string' ? report.spec : `${path.posix.dirname(reportPath)}/spec.json`;
    const issues = verifyReport(report, { specText: read(specPath), read, requireArtifacts: false });
    return issues.length ? { problem: `${reportPath}: ${issues.join('; ')}` } : { sources: report.sources };
}
