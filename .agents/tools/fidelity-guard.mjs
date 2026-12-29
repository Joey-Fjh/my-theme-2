#!/usr/bin/env node
// Fails when a commit in the range changes a section or block that a fidelity spec lists
// (`fidelityGate` in routes.json, which can switch the guard off) without fidelity evidence for
// that commit: a docs/design/fidelity/<batch>/report.json changed in the same commit whose
// recorded source hashes match the commit's files, or a non-empty `Fidelity: <reason>` trailer. Hook-independent backstop for every
// client. Usage: node .agents/tools/fidelity-guard.mjs [--range <a>..<b>]
// With no --range, reads GITHUB_EVENT_NAME and GITHUB_EVENT_PATH like lint:merchant.
// Commits reachable from routes.json `fidelityGuardFrom` predate the rule and are skipped.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { commitFailures, normalizeRepoPath, specSources, visualGlobs } from './harness/fidelity-gate.mjs';
import { globToRegExp } from './harness/core.mjs';
import { rangeFromGithubEvent } from './merchant-guard.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROUTES_PATH = path.join(HERE, 'harness', 'routes.json');
const TRAILER_LINE = /^Fidelity:\s*(.*)$/;

function runGit(root, args, input, { allowFail = false } = {}) {
    const env = { ...process.env };
    delete env.GIT_DIR;
    delete env.GIT_WORK_TREE;
    delete env.GIT_INDEX_FILE;
    const result = spawnSync('git', args, {
        cwd: root,
        encoding: 'utf8',
        windowsHide: true,
        env,
        input,
        maxBuffer: 64 * 1024 * 1024,
    });
    if (result.error) throw new Error(`git ${args[0]} failed to start (${result.error.message})`);
    if (result.status !== 0) {
        if (allowFail) return null;
        const detail = (result.stderr || result.stdout || 'unknown error').trim().split('\n')[0];
        throw new Error(`git ${args[0]} failed (${detail})`);
    }
    return result.stdout;
}

// `git show <rev>` as bytes (the committed design image); null when the path does not exist.
function showBinary(root, rev) {
    const env = { ...process.env };
    delete env.GIT_DIR;
    delete env.GIT_WORK_TREE;
    delete env.GIT_INDEX_FILE;
    const result = spawnSync('git', ['show', rev], { cwd: root, windowsHide: true, env, maxBuffer: 256 * 1024 * 1024 });
    if (result.error) throw new Error(`git show failed to start (${result.error.message})`);
    return result.status === 0 ? result.stdout : null;
}

function hasCommit(root, sha) {
    return runGit(root, ['cat-file', '-e', `${sha}^{commit}`], undefined, { allowFail: true }) !== null;
}

function listCommits(root, range, since) {
    // Merges are included; their paths are the combined diff (files that differ from every
    // parent), so conflict resolutions are judged and clean merges add nothing.
    const args = ['log', '-z', '--format=%H%x00%s%x00%B', range];
    if (since && hasCommit(root, since)) args.push('--not', since);
    const parts = runGit(root, args).split('\0');
    const commits = [];
    for (let index = 0; index + 2 < parts.length; index += 3) {
        const sha = parts[index].trim();
        if (!sha) continue;
        commits.push({ sha, subject: parts[index + 1], body: parts[index + 2] });
    }
    return commits;
}

// The files listed by the specs at `rev`, or null when a spec there is not valid JSON. One
// `git grep` prints every spec line as "<rev>:<path>\0<line>"; it exits 1 when there is no spec.
function listedAt(root, rev) {
    const args = ['grep', '-z', '-e', '', rev, '--', ':(glob)docs/design/fidelity/*/spec.json'];
    const output = runGit(root, args, undefined, { allowFail: true });
    const specs = new Map();
    for (const line of (output || '').split('\n')) {
        const cut = line.indexOf('\0');
        if (cut === -1) continue;
        const name = line.slice(0, cut);
        specs.set(name, `${specs.get(name) || ''}${line.slice(cut + 1)}\n`);
    }
    try {
        return new Set([...specs.values()].flatMap(specSources));
    } catch {
        return null;
    }
}

// Whether a spec at the commit or its parent lists the file. Both count, so a commit cannot
// escape by dropping the file from its spec. An unreadable spec counts as listing every file.
function specLister(root, sha) {
    let listed;
    return (relative) => {
        listed ??= [sha, `${sha}^`].map((rev) => listedAt(root, rev));
        return listed.some((sources) => sources === null || sources.has(relative));
    };
}

function listPaths(root, sha) {
    return runGit(root, ['diff-tree', '-z', '-c', '--root', '--no-commit-id', '--name-only', '-r', sha])
        .split('\0')
        .filter(Boolean);
}

function trailerReason(root, body) {
    const stdout = runGit(root, ['interpret-trailers', '--parse'], body);
    for (const line of stdout.split(/\r?\n/)) {
        const match = TRAILER_LINE.exec(line);
        if (match && match[1].trim() !== '') return match[1].trim();
    }
    return '';
}

export function collectFidelityViolations(root, range) {
    const routes = JSON.parse(fs.readFileSync(ROUTES_PATH, 'utf8'));
    const globs = visualGlobs(routes, globToRegExp);
    const failures = [];
    for (const commit of listCommits(root, range, routes.fidelityGuardFrom)) {
        // Git knows one spelling of a path; a spec may use another ("./", "\\"). The first parent
        // (none for a root commit) ties a deleted file to its batch's report.
        const at = (rev, relative) => `${rev}:${normalizeRepoPath(relative)}`;
        const parent = `${commit.sha}^`;
        const showText = (rev) => (relative) => runGit(root, ['show', at(rev, relative)], undefined, { allowFail: true });
        const showBytes = (rev) => (relative) => showBinary(root, at(rev, relative));
        failures.push(
            ...commitFailures(
                {
                    sha: commit.sha,
                    subject: commit.subject,
                    paths: listPaths(root, commit.sha),
                    show: showText(commit.sha),
                    showParent: showText(parent),
                    showBinary: showBytes(commit.sha),
                    showParentBinary: showBytes(parent),
                    trailer: trailerReason(root, commit.body),
                    isListed: specLister(root, commit.sha),
                },
                globs,
            ),
        );
    }
    return failures;
}

function parseRange(argv) {
    const index = argv.indexOf('--range');
    if (index === -1) return null;
    const value = argv[index + 1];
    if (!value || value.startsWith('-') || !value.includes('..')) {
        throw new Error('lint:fidelity: --range needs <a>..<b>');
    }
    return value;
}

function rangeFromEnv(root) {
    const eventName = process.env.GITHUB_EVENT_NAME;
    const eventPath = process.env.GITHUB_EVENT_PATH;
    if (!eventName || !eventPath) {
        throw new Error('lint:fidelity needs --range <a>..<b>, or GITHUB_EVENT_NAME and GITHUB_EVENT_PATH.');
    }
    return rangeFromGithubEvent(eventName, JSON.parse(fs.readFileSync(eventPath, 'utf8')), (sha) =>
        hasCommit(root, sha),
    );
}

function main() {
    try {
        const range = parseRange(process.argv) || rangeFromEnv(process.cwd());
        if (range === null) {
            console.log('Fidelity guard passed: the push deletes a ref.');
            return;
        }
        const failures = collectFidelityViolations(process.cwd(), range);
        if (failures.length > 0) {
            console.error(failures.join('\n'));
            process.exit(1);
        }
        console.log('Fidelity guard passed.');
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) main();
