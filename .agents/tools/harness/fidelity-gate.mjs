// Design fidelity gate, switched on by `fidelityGate.enabled` in routes.json. A changed file
// under `fidelityGate.paths` (sections and blocks) that a committed spec lists in `sources`
// needs fidelity evidence: a report written by `npm.cmd run fidelity` that verifies against the
// current spec, every listed source, the committed design image and (locally) its image
// artifacts, or an explicit exemption with a reason. The plan's `**Fidelity:**` field locks the
// spec (`lock <hex>`, a prefix of its source hash), so a spec loosened during the batch fails.
//
// Two entry points share these rules:
// - `worktreeFailures` (the end-of-turn check in core.mjs, every client): the plan in
//   docs/agent/context.md must carry `**Fidelity:**` naming a spec, or `n/a — <reason>`.
//   While the plan names a spec, every changed section and block counts, listed or not.
// - `commitFailures` (lint:fidelity in CI, hook-independent): each commit that changes or
//   deletes such a file must also write a report that verifies at that commit and covers the
//   changed files, or carry a `Fidelity: <reason>` trailer.
// The integrity hash and artifact hashes stop skipped, stale or hand-written evidence; they
// do not stop someone deliberately re-implementing the tool.
import fs from 'node:fs';
import path from 'node:path';
import { lockMatches, meaningfulReason, sourceHash, verifyReport } from '../fidelity/fidelity-core.mjs';

export const REPORT_GLOB = /^docs\/design\/fidelity\/[^/]+\/report\.json$/;
const FIELD = /^\*\*Fidelity:\*\*\s*(.+)$/m;
const EXEMPT = /^n\/?a\b\s*[—–-]*\s*(.*)$/i;
const SPEC_PATH = /`([^`]+\.json)`|(\S+\/spec\.json)/;
// `lock <hex>` after the spec path: a prefix of the spec's source hash (npm.cmd run fidelity -- <spec> --lock).
// The whole token must be hex: `abc…zz` or abc…zz is no lock, never its valid prefix.
// A bare lock ends at whitespace, the line end, or closing punctuation followed by either.
const LOCK = /\block\s+(?:`([0-9a-f]{12,64})`|([0-9a-f]{12,64})(?=$|\s|[.,;:)](?:\s|$)))/im;

/** Repository path in one spelling: forward slashes, no leading `./`, no `..` or `.` segments. */
export function normalizeRepoPath(relative) {
    return path.posix.normalize(String(relative).replace(/\\/g, '/')).replace(/^(?:\.\/)+/, '');
}
// Exactly the AGENTS.md form: a line that starts `**Status:** Parked — ` (em dash). Other
// dashes, the `**Status.**` form, or the marker inside prose do not park a plan.
export const PARKED = /^\*\*Status:\*\* Parked — /m;

/** Patterns of the files the gate watches; empty when `fidelityGate.enabled` is not true. */
export function visualGlobs(routes, toRegExp) {
    const gate = routes.fidelityGate;
    return gate?.enabled === true ? (gate.paths || []).map((pattern) => toRegExp(pattern)) : [];
}

export function isVisual(relative, globs) {
    const slash = relative.replace(/\\/g, '/');
    return globs.some((regex) => regex.test(slash));
}

const SPEC_ROOT = 'docs/design/fidelity';

/** The files a spec's text lists in `sources`, in one spelling. Throws when it is not JSON. */
export function specSources(specText) {
    const { sources } = JSON.parse(specText);
    return Array.isArray(sources) ? sources.map(normalizeRepoPath) : [];
}

// Source paths of every spec in the working tree. An unreadable spec throws, and the caller
// reports it as a gate failure.
function listedSources(root) {
    const folder = path.join(root, SPEC_ROOT);
    if (!fs.existsSync(folder)) return new Set();
    return new Set(
        fs.readdirSync(folder).flatMap((batch) => {
            const file = path.join(folder, batch, 'spec.json');
            if (!fs.existsSync(file)) return [];
            return specSources(fs.readFileSync(file, 'utf8'));
        }),
    );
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
    if (spec) {
        const field = { spec: normalizeRepoPath(spec[1] || spec[2]) };
        const lock = value.match(LOCK);
        if (lock) field.lock = (lock[1] || lock[2]).toLowerCase();
        return { hasPlan, field };
    }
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

function checkWorktree(root, candidates) {
    const { read, readBinary } = readers(root);
    const contextText = read('docs/agent/context.md');
    const plans = /^No plan under execution\.?\s*$/m.test(contextText || '') ? [] : splitPlans(contextText);
    // A file no spec lists has no design to be measured against, unless the plan under
    // execution builds against one.
    const building = plans.some((plan) => !plan.parked && planFidelity(plan.text).field?.spec);
    const sourcesOfSpecs = building ? null : listedSources(root);
    const visual = building ? candidates : candidates.filter((relative) => sourcesOfSpecs.has(relative));
    if (visual.length === 0) return [];
    const listed = visual.join(', ');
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
    // The spec is fixed when the plan is accepted: a spec edited during the batch (a looser mask,
    // a dropped measure) no longer matches the plan's lock. Reported after the evidence problems.
    const lockFailures = [];
    for (const { title, field } of targets.filter(({ field }) => field.spec)) {
        const specText = read(field.spec);
        if (!field.lock) {
            lockFailures.push(
                `fidelity: plan "${title}" **Fidelity:** names ${field.spec} without a lock. The coordinator records the line printed by npm.cmd run fidelity -- ${field.spec} --lock.`,
            );
        } else if (specText !== null && !lockMatches(field.lock, sourceHash(specText))) {
            lockFailures.push(
                `fidelity: ${field.spec} changed after plan "${title}" locked it (lock ${field.lock}). A spec change goes back to the coordinator, who re-locks the plan.`,
            );
        }
    }

    const covered = new Set();
    const evidence = specs.map((spec) => ({ spec, ...specEvidence(spec, { read, readBinary }) }));
    for (const { sources, problems } of evidence) {
        if (problems.length === 0) for (const relative of sources) covered.add(relative);
    }
    const uncovered = visual.filter((relative) => !covered.has(relative));
    // One verified report covering every changed file is enough; other reports do not block.
    if (uncovered.length === 0) return lockFailures;
    for (const { spec, sources, problems } of evidence) {
        const relevant = specs.length === 1 || uncovered.some((relative) => sources.includes(relative));
        if (problems.length && relevant) {
            failures.push(`fidelity: ${problems.join('; ')}. Run npm.cmd run fidelity -- ${spec} and look at the overlays.`);
        }
    }
    failures.push(
        `fidelity: ${uncovered.join(', ')} changed but no verified report lists them in "sources" (${specs.join(', ')}).`,
    );
    return [...failures, ...lockFailures];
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
    const sources = report && typeof report.sources === 'object' && report.sources ? Object.keys(report.sources).map(normalizeRepoPath) : [];
    return { sources, problems: problems.length ? [`${reportPath}: ${problems.join('; ')}`] : [] };
}

/**
 * CI rule for one commit. `paths` are the commit's changed paths (merges: paths that differ
 * from every parent), `show(path)` returns the file text at the commit or null when it does not
 * exist there, `trailer` is the Fidelity trailer value ('' when absent). `showBinary` and
 * `showParentBinary` return a file's bytes (the committed design image); when given, the image
 * must still hash to the report's `designHash`. A report whose spec a plan in that commit's
 * context.md locks must match the lock. `isListed(path)` says whether a spec at the commit or
 * its parent lists the file; a file no spec lists needs no evidence.
 */
export function commitFailures(
    { sha, subject, paths, show, showParent = () => null, showBinary, showParentBinary, trailer, isListed = () => true },
    globs,
) {
    const visual = paths.filter((relative) => isVisual(relative, globs));
    if (visual.length === 0) return [];
    const label = `${sha.slice(0, 10)} ${subject}`;
    if (trailer) {
        return meaningfulReason(trailer) ? [] : [`${label}: Fidelity trailer "${trailer}" gives no reason.`];
    }
    const locks = planLocks(show('docs/agent/context.md'));
    const covered = new Set();
    const coveredDeleted = new Set();
    const problems = [];
    for (const reportPath of paths.filter((relative) => REPORT_GLOB.test(relative))) {
        const result = verifiedSources(reportPath, show, showBinary, locks);
        if (result.problem) {
            problems.push(result.problem);
            continue;
        }
        for (const relative of Object.keys(result.sources)) covered.add(normalizeRepoPath(relative));
        // A deleted file cannot be hashed. It is covered by the batch that listed it: the report's
        // previous version must itself verify at the parent commit and name the file.
        // The parent report was written under the rules of its own commit: a pre-FL1 report has
        // no design hash, and that alone does not void its coverage of a deleted file.
        const previous = verifiedSources(reportPath, showParent, showParentBinary, new Map(), { legacyDesign: true });
        if (!previous.problem) for (const relative of Object.keys(previous.sources)) coveredDeleted.add(normalizeRepoPath(relative));
    }
    const missing = visual
        .filter((relative) =>
            show(relative) === null ? !coveredDeleted.has(relative) : !covered.has(relative),
        )
        .filter((relative) => isListed(relative));
    if (missing.length === 0) return [];
    const detail = problems.length ? ` (${problems.join(' | ')})` : '';
    return [
        `${label}: ${missing.join(', ')} changed without fidelity evidence for this commit${detail}. Commit a docs/design/fidelity/<batch>/report.json from npm.cmd run fidelity against these files, or add a "Fidelity: <reason>" trailer.`,
    ];
}

// Normalized spec path -> lock for every plan in a context.md text that names a locked spec.
// While any plan locks a spec, every report in the commit must have run a locked spec, wherever
// the report was written (--out) and whatever name an alternate spec has.
function planLocks(contextText) {
    const locks = new Map();
    if (!contextText) return locks;
    for (const plan of splitPlans(contextText)) {
        const { field } = planFidelity(plan.text);
        if (field?.spec && field.lock) locks.set(field.spec, field.lock);
    }
    return locks;
}

// Verifies the report at reportPath with `read` (one commit's file reader) and returns
// { sources } when it proves a run at that commit, or { problem }.
function verifiedSources(reportPath, read, readBinary, locks = new Map(), { legacyDesign = false } = {}) {
    let report;
    try {
        report = JSON.parse(read(reportPath) || '');
    } catch {
        return { problem: `${reportPath} is not valid JSON` };
    }
    if (!report || typeof report !== 'object' || Array.isArray(report)) {
        return { problem: `${reportPath}: report was not written by the fidelity tool` };
    }
    const specPath = normalizeRepoPath(
        typeof report.spec === 'string' ? report.spec : `${path.posix.dirname(reportPath)}/spec.json`,
    );
    const issues = verifyReport(report, {
        specText: read(specPath),
        read,
        readBinary,
        requireArtifacts: false,
        legacyDesign,
    });
    if (locks.size > 0) {
        const lock = locks.get(normalizeRepoPath(specPath));
        if (lock === undefined) issues.push(`report ran ${specPath}, the plan locks ${[...locks.keys()].join(', ')}`);
        else if (!lockMatches(lock, report.specHash)) issues.push(`spec does not match the plan's lock ${lock}`);
    }
    return issues.length ? { problem: `${reportPath}: ${issues.join('; ')}` } : { sources: report.sources };
}
