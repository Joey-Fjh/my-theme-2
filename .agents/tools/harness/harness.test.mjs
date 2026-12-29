import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
    decodeInput,
    globToRegExp,
    parseInput,
    prePushFailures,
    resolveRoot,
    runsGitPush,
    stylesheetOnly,
} from './core.mjs';
import { patchEdits } from '../../../.codex/codex-hook.mjs';
import {
    commitFailures,
    planFidelity,
    splitPlans,
    visualGlobs,
    worktreeFailures,
} from './fidelity-gate.mjs';
import { TOOL_ID, reportIntegrity, sha256, sourceHash, specLock } from '../fidelity/fidelity-core.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const HOOK = path.join(REPO, '.claude', 'claude-hook.mjs');
const RECORD_CHECK = path.join(HERE, 'record-check.mjs');
const DATE = '2026-10-20';
const PLAN_BODY =
    '**Status:** authorized.\n\n**Estimate:** 1 hour.\n**Checkpoint:** after task 1.\n**Bar:** must-fix: a failing validator.\n';

function runHook(event, payload, stateDir) {
    return spawnSync(process.execPath, [HOOK, event], {
        input: JSON.stringify(payload),
        encoding: 'utf8',
        env: { ...process.env, HARNESS_STATE_DIR: stateDir },
        windowsHide: true,
    });
}

function output(result) {
    assert.equal(result.status, 0, result.stderr);
    if (!result.stdout.trim()) return null;
    return JSON.parse(result.stdout);
}

// Every git command that writes a commit uses this identity: CI runners have none configured.
const GIT_ENV = {
    ...process.env,
    GIT_AUTHOR_DATE: '2026-10-20T12:00:00+08:00',
    GIT_COMMITTER_DATE: '2026-10-20T12:00:00+08:00',
    GIT_AUTHOR_NAME: 'test',
    GIT_AUTHOR_EMAIL: 'test@example.com',
    GIT_COMMITTER_NAME: 'test',
    GIT_COMMITTER_EMAIL: 'test@example.com',
};

function git(root, args) {
    const result = spawnSync('git', args, { cwd: root, encoding: 'utf8', windowsHide: true, env: GIT_ENV });
    assert.equal(result.status, 0, result.stderr || result.stdout);
}

function writeFiles(root, files) {
    for (const [relative, content] of Object.entries(files)) {
        const target = path.join(root, relative);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, content);
    }
}

function records(boardBody) {
    return {
        'docs/agent/board.md': `# Board\n\nLast updated: ${DATE}\n\n## Open decisions\n\n- None.\n\n## Evidence\n\n## Deferred ideas\n\n${boardBody || ''}`,
        'docs/agent/backlog.md': `# Backlog\n\nLast updated: ${DATE}\n\n## Area\n\n- Item. Source: test. Surface: none.\n`,
        'docs/agent/context.md': `# Context\n\nLast updated: ${DATE}\n\n## Batch Test\n\n${PLAN_BODY}`,
    };
}

function initRepo(files) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-'));
    writeFiles(root, files);
    git(root, ['init']);
    git(root, ['add', '.']);
    git(root, ['commit', '-m', 'init']);
    return root;
}

function removeRepo(root) {
    fs.rmSync(root, { recursive: true, force: true });
}

test('prompt emits the plan pointer once per session', () => {
    const root = initRepo({
        'docs/agent/context.md': `# Context\n\nLast updated: ${DATE}\n\n## Batch Demo\n\n**Status:** authorized.\n`,
        'docs/agent/board.md': `# Board\n\nLast updated: ${DATE}\n\n## Topics\n\n### Newer\n\nStatus: discussing · Opened: 2026-10-20 · Updated: 2026-10-22\n\n### Older\n\nStatus: awaiting user · Opened: 2026-10-01 · Updated: 2026-10-05\n`,
        'docs/agent/backlog.md': `# Backlog\n\nLast updated: ${DATE}\n\n## Area\n\n- Item. Source: test. Surface: none.\n`,
    });
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    try {
        const payload = { cwd: root, session_id: 'prompt' };
        const first = output(runHook('prompt', payload, stateDir));
        assert.match(first.hookSpecificOutput.additionalContext, /## Batch Demo/);
        assert.match(first.hookSpecificOutput.additionalContext, /\*\*Status:\*\* authorized/);
        assert.match(
            first.hookSpecificOutput.additionalContext,
            /board: 2 open topics; oldest updated 2026-10-05 \(Older\)\./,
        );
        assert.equal(output(runHook('prompt', payload, stateDir)), null);
    } finally {
        removeRepo(root);
        removeRepo(stateDir);
    }
});

test('pre asks for subagents, merchant edits, and merchant shell writes', () => {
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    const root = REPO;
    try {
        const ask = (toolName, toolInput) =>
            output(
                runHook(
                    'pre',
                    { cwd: root, session_id: 'pre', tool_name: toolName, tool_input: toolInput },
                    stateDir,
                ),
            );
        assert.equal(ask('Agent', { prompt: 'look' }).hookSpecificOutput.permissionDecision, 'ask');
        for (const filePath of [
            'templates/product.json',
            'config/settings_data.json',
            'sections\\header-group.json',
        ]) {
            const result = ask('Edit', { file_path: filePath });
            assert.equal(result.hookSpecificOutput.permissionDecision, 'ask', filePath);
        }
        for (const command of [
            'echo x > templates/index.json',
            'echo x>templates/index.json',
            "sed -i 's/a/b/' config/settings_data.json",
            'shopify theme pull',
            'Set-Content templates\\index.json -Value x',
            'Remove-Item -LiteralPath templates/index.json',
            'cp /tmp/x templates/index.json',
            "node -e \"fs.writeFileSync('templates/index.json','')\"",
            'git checkout HEAD -- templates/index.json',
            'git restore templates/index.json',
        ]) {
            const result = ask('Bash', { command });
            assert.equal(result?.hookSpecificOutput.permissionDecision, 'ask', command);
        }
        for (const command of [
            'cat templates/index.json',
            'git diff templates/index.json',
            'Get-Content templates/index.json',
            'cat templates/index.json > /tmp/x',
            'cp templates/index.json /tmp/x',
            'npm run lint 2>&1',
        ]) {
            assert.equal(ask('Bash', { command }), null, command);
        }
        assert.equal(ask('Edit', { file_path: 'sections/product.liquid' }), null);
        const absolute = path.join(REPO, 'templates', 'index.json');
        assert.equal(
            ask('Edit', { file_path: absolute }).hookSpecificOutput.permissionDecision,
            'ask',
        );
    } finally {
        removeRepo(stateDir);
    }
});

test('post points out lint:theme once for a liquid edit', () => {
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    const payload = {
        cwd: REPO,
        session_id: 'post',
        tool_name: 'Edit',
        tool_input: { file_path: 'sections/product.liquid', new_string: 'hello' },
    };
    try {
        const first = output(runHook('post', payload, stateDir));
        assert.match(first.hookSpecificOutput.additionalContext, /lint:theme/);
        assert.equal(output(runHook('post', payload, stateDir)), null);
    } finally {
        removeRepo(stateDir);
    }
});

test('a shell edit gives the same hint as an edit tool, once, in Claude and Codex', () => {
    const files = records();
    files['sections/demo.liquid'] = '<p>v1</p>\n';
    files['sections/dirty.liquid'] = '<p>v1</p>\n';
    for (const [hook, promptEvent, postEvent] of [
        [HOOK, 'prompt', 'post'],
        [CODEX_HOOK, 'prompt', 'postToolUse'],
    ]) {
        const root = initRepo(files);
        const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
        const run = (event) =>
            output(runAdapter(hook, event, { cwd: root, session_id: 'shell', tool_name: 'Bash', tool_input: { command: 'x' } }, stateDir));
        try {
            fs.writeFileSync(path.join(root, 'sections/dirty.liquid'), '<p>changed before the session</p>\n');
            run(promptEvent);
            assert.equal(run(postEvent), null, 'nothing changed since the session started');
            fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<p>version two</p>\n');
            assert.match(run(postEvent).hookSpecificOutput.additionalContext, /Route liquid matches sections\/demo\.liquid/);
            assert.equal(run(postEvent), null, 'once per session');
        } finally {
            removeRepo(root);
            removeRepo(stateDir);
        }
    }
});

test('stop is silent on an unchanged diff and blocks structural record failures', () => {
    const root = initRepo(records());
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    try {
        const payload = { cwd: root, session_id: 'stop' };
        assert.equal(output(runHook('stop', payload, stateDir)), null);
        const started = Date.now();
        assert.equal(output(runHook('stop', payload, stateDir)), null);
        assert.ok(Date.now() - started < 1000, 'unchanged stop exceeded 1s');

        // A content change inside an already-untracked directory must change the fingerprint.
        const nestedState = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
        const probe = path.join(root, 'scratch/nested/probe.txt');
        const storedFingerprint = () => {
            const [file] = fs.readdirSync(nestedState);
            return JSON.parse(fs.readFileSync(path.join(nestedState, file), 'utf8')).fingerprint;
        };
        writeFiles(root, { 'scratch/nested/probe.txt': 'one' });
        runHook('stop', { cwd: root, session_id: 'nested' }, nestedState);
        const before = storedFingerprint();
        fs.writeFileSync(probe, 'two');
        runHook('stop', { cwd: root, session_id: 'nested' }, nestedState);
        assert.notEqual(storedFingerprint(), before, 'nested untracked change was not seen');
        removeRepo(nestedState);

        // Non-ASCII paths (C-quoted by git without -z) must reach both the routes and the hash.
        const unicodeRoot = initRepo(records());
        const unicodeState = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
        try {
            const payload = { cwd: unicodeRoot, session_id: 'unicode' };
            output(runHook('stop', payload, unicodeState));
            writeFiles(unicodeRoot, { 'assets/测试.css': 'a {}' });
            const routed = output(runHook('stop', payload, unicodeState));
            assert.match(
                routed?.systemMessage || '',
                /test:layout/,
                'non-ASCII path missed its route',
            );
            fs.writeFileSync(path.join(unicodeRoot, 'assets/测试.css'), 'b {}');
            assert.notEqual(
                output(runHook('stop', payload, unicodeState)),
                null,
                'non-ASCII edit missed',
            );
        } finally {
            removeRepo(unicodeRoot);
            removeRepo(unicodeState);
        }

        const doneRoot = initRepo(records('**Done: sample\n'));
        const done = output(runHook('stop', { cwd: doneRoot, session_id: 'done' }, stateDir));
        assert.equal(done.decision, 'block');
        assert.match(done.reason, /completion record/);
        removeRepo(doneRoot);

        const backlogRoot = initRepo(records());
        fs.appendFileSync(path.join(backlogRoot, 'docs/agent/backlog.md'), '- missing labels\n');
        const backlog = output(
            runHook('stop', { cwd: backlogRoot, session_id: 'backlog' }, stateDir),
        );
        assert.equal(backlog.decision, 'block');
        assert.match(backlog.reason, /Source:/);
        removeRepo(backlogRoot);

        const activeRoot = initRepo(records('**Done: sample\n'));
        const active = runHook(
            'stop',
            { cwd: activeRoot, session_id: 'active', stop_hook_active: true },
            stateDir,
        );
        assert.equal(active.status, 0);
        assert.equal(active.stdout.trim(), '');
        assert.match(active.stderr, /completion record/);
        removeRepo(activeRoot);
    } finally {
        removeRepo(root);
        removeRepo(stateDir);
    }
});

test('malformed stdin fails open', () => {
    const result = spawnSync(process.execPath, [HOOK, 'pre'], {
        input: '{',
        encoding: 'utf8',
        windowsHide: true,
    });
    assert.equal(result.status, 0);
    assert.match(result.stderr, /harness: malformed stdin/);
});

test('routes.json matches package scripts, pointers, validation commands, and merchant paths', () => {
    const routes = JSON.parse(fs.readFileSync(path.join(HERE, 'routes.json'), 'utf8'));
    const pkg = JSON.parse(fs.readFileSync(path.join(REPO, 'package.json'), 'utf8'));
    const agents = fs.readFileSync(path.join(REPO, 'AGENTS.md'), 'utf8');
    const validators = routes.routes.flatMap((route) => route.validators);
    for (const script of validators) {
        assert.equal(typeof pkg.scripts[script], 'string', script);
    }
    for (const route of routes.routes) {
        for (const pointer of route.pointers) {
            assert.equal(fs.existsSync(path.join(REPO, pointer)), true, pointer);
        }
    }
    const table = agents
        .split('## Validation')[1]
        .split('## ')[0]
        .split('\n')
        .filter((line) => line.startsWith('|'));
    const commands = [...table.join('\n').matchAll(/npm\.cmd run ([a-z0-9:-]+)/g)].map(
        (match) => match[1],
    );
    // Release gates and the dev server are not path-driven, so no route owes them.
    const notRouted = new Set(['lint', 'test', 'shopify:dev']);
    for (const command of commands) {
        if (notRouted.has(command)) {
            assert.equal(validators.includes(command), false, command);
            continue;
        }
        assert.equal(validators.includes(command), true, command);
    }

    // Path → validators and tier, as the AGENTS.md Validation table and Review tiers say.
    const routesFor = (file) =>
        routes.routes.filter((route) => route.paths.some((glob) => globToRegExp(glob).test(file)));
    const tierOf = (file) =>
        routesFor(file)
            .filter((route) => !route.diff)
            .reduce((best, route) => (rank[route.tier] > rank[best] ? route.tier : best), 'Ship');
    const owed = (file) => new Set(routesFor(file).flatMap((route) => route.validators));
    const rank = { Ship: 1, Show: 2, Ask: 3 };
    assert.equal(tierOf('assets/base.css'), 'Show');
    assert.equal(tierOf('tailwind/tailwind.input.css'), 'Show');
    assert.equal(tierOf('locales/en.default.json'), 'Show');
    assert.equal(tierOf('sections/product.liquid'), 'Ask');
    assert.equal(tierOf('sections/hero.liquid'), 'Show');
    assert.equal(tierOf('AGENTS.md'), 'Show');
    assert.equal(tierOf('.agents/tools/harness/core.mjs'), 'Ask');
    assert.equal(tierOf('assets/cart.js'), 'Ask');
    assert.equal(tierOf('package.json'), 'Ask');
    assert.ok(owed('sections/product.liquid').has('lint:compat'));
    assert.ok(owed('assets/base.css').has('scan:compat'));
    assert.ok(!owed('package.json').has('lint') && !owed('package.json').has('test'));
    assert.ok(routesFor('blocks/text.liquid').some((route) => route.id === 'theme-blocks'));
    assert.equal(tierOf('blocks/text.liquid'), 'Show');
    assert.ok(routesFor('assets/motion-gsap.js').some((route) => route.id === 'gsap'));
    assert.ok(routesFor('DESIGN.md').some((route) => route.id === 'design'));
    assert.equal(tierOf('DESIGN.md'), 'Show');
    assert.ok(routesFor('docs/design/reference.md').some((route) => route.id === 'design'));
    assert.equal(tierOf('docs/design/reference.md'), 'Show');
    assert.equal(tierOf('.codex/config.toml'), 'Ask');
    const core = agents.split('## Core Rules')[1].split('## ')[0];
    const cited = [...core.matchAll(/^- `([^`]+)`/gm)].map((match) => match[1]);
    assert.ok(cited.length >= 3);
    for (const pathGlob of cited) {
        assert.equal(routes.merchant.includes(pathGlob), true, pathGlob);
    }
});

test('preapproved validators are read-only scripts allowed only by exact rules', () => {
    const { preapproved } = JSON.parse(fs.readFileSync(path.join(HERE, 'routes.json'), 'utf8'));
    const { scripts } = JSON.parse(fs.readFileSync(path.join(REPO, 'package.json'), 'utf8'));
    const expected = [...preapproved].sort();
    // A script that builds, rewrites, deploys or measures a running store is never preapproved,
    // checked through every npm script it runs.
    const pending = [...preapproved];
    while (pending.length) {
        const name = pending.pop();
        assert.equal(typeof scripts[name], 'string', name);
        assert.doesNotMatch(
            scripts[name],
            /--write|--fix|--cache|tailwindcss|svgo|shopify|layout-check|build:/,
            name,
        );
        pending.push(...[...scripts[name].matchAll(/npm run ([a-z0-9:-]+)/g)].map((m) => m[1]));
    }

    const claude = JSON.parse(fs.readFileSync(path.join(REPO, '.claude/settings.json'), 'utf8'));
    for (const tool of ['Bash', 'PowerShell']) {
        const listed = claude.permissions.allow
            .map((rule) => rule.match(new RegExp(`^${tool}\\(npm\\.cmd run ([^ )*]+)\\)$`)))
            .filter(Boolean)
            .map((match) => match[1]);
        assert.deepEqual(listed.sort(), expected, `.claude/settings.json ${tool}`);
    }
    assert.ok(
        claude.permissions.allow.every((rule) => /^(Bash|PowerShell)\(npm\.cmd run [^ )*]+\)$/.test(rule)),
        '.claude/settings.json allows only exact npm.cmd run rules',
    );

    // Codex rules match by prefix, so an entry would also allow
    // extra arguments, and several validators write files when given one
    // (`lint:theme -- --shrink-migration-baseline`). Codex gets no committed list.
    assert.equal(fs.existsSync(path.join(REPO, '.codex/rules')), false);
});

test('board topics need a status line with an allowed status and ordered dates', () => {
    const board = (topics) =>
        `# Board\n\nLast updated: ${DATE}\n\n## Topics\n\n${topics}\n`;
    const cases = [
        ['well-formed', '### A\n\nStatus: discussing · Opened: 2026-10-01 · Updated: 2026-10-02\n\nEvidence.\n', null],
        ['no status line', '### A\n\nEvidence first.\n', /topic "A": needs "Status:/],
        ['unknown status', '### A\n\nStatus: decided · Opened: 2026-10-01 · Updated: 2026-10-02\n', /status "decided"/],
        ['impossible date', '### A\n\nStatus: discussing · Opened: 2026-02-30 · Updated: 2026-02-30\n', /must be real dates/],
        ['dates reversed','### A\n\nStatus: awaiting user · Opened: 2026-10-05 · Updated: 2026-10-02\n', /older than Opened/],
    ];
    for (const [name, topics, failure] of cases) {
        const files = records();
        files['docs/agent/board.md'] = board(topics);
        const root = initRepo(files);
        try {
            const run = spawnSync(process.execPath, [RECORD_CHECK], {
                cwd: root,
                encoding: 'utf8',
                windowsHide: true,
            });
            if (failure) {
                assert.equal(run.status, 1, name);
                assert.match(run.stdout, failure, name);
            } else {
                assert.equal(run.status, 0, `${name}: ${run.stdout}`);
                assert.match(run.stdout, /board topics: 1/);
                assert.doesNotMatch(run.stdout, /words|baseline/);
            }
        } finally {
            removeRepo(root);
        }
    }
});

test('stop hints Show for a stylesheet-only Liquid diff and Ask for a markup diff in a buying file', () => {
    const liquid = '<div class="demo">Hi</div>\n\n{% stylesheet %}\n  .demo { color: red; }\n  .demo span { margin: 0; }\n{% endstylesheet %}\n';
    const schema = '[{ "name": "{% stylesheet %}" },\n{ "default": true },\n{ "name": "{% endstylesheet %}" }]\n';
    const files = records();
    files['sections/cart.liquid'] = liquid;
    files['config/settings_schema.json'] = schema;
    const root = initRepo(files);
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    const target = path.join(root, 'sections/cart.liquid');
    const tierOf = () =>
        output(runHook('stop', { cwd: root, session_id: 'tier' }, stateDir))?.systemMessage || '';
    try {
        tierOf();
        fs.writeFileSync(target, liquid.replace('red', 'blue'));
        assert.equal(stylesheetOnly(root, 'sections/cart.liquid'), true);
        assert.match(tierOf(), /Review tier: Show\./);

        fs.writeFileSync(target, liquid.replace('  .demo span { margin: 0; }\n', ''));
        assert.equal(stylesheetOnly(root, 'sections/cart.liquid'), true, 'removed line inside');

        fs.writeFileSync(target, liquid.replace('Hi', 'Hello').replace('red', 'blue'));
        assert.equal(stylesheetOnly(root, 'sections/cart.liquid'), false);
        assert.match(tierOf(), /Review tier: Ask\./);

        fs.writeFileSync(target, liquid.replace('{% endstylesheet %}\n', '{% endstylesheet %}\n<p></p>\n'));
        assert.equal(stylesheetOnly(root, 'sections/cart.liquid'), false, 'markup after the block');

        // Schema stays Ask even when its strings look like stylesheet tags.
        fs.writeFileSync(target, liquid);
        fs.writeFileSync(path.join(root, 'config/settings_schema.json'), schema.replace('true', 'false'));
        assert.equal(stylesheetOnly(root, 'config/settings_schema.json'), false, 'schema');
        assert.match(tierOf(), /Review tier: Ask\./);
    } finally {
        removeRepo(root);
        removeRepo(stateDir);
    }
});

test('backlog items need source and surface with or without group headings', () => {
    const cases = [
        ['flat labelled', '- Item. Source: test. Surface: none.\n', null],
        ['flat unlabelled', '- Item.\n', /backlog\.md:5: item needs Source: and Surface:/],
        ['grouped unlabelled', '## Area\n\n- Item.\n', /backlog\.md:7: item needs Source: and Surface:/],
    ];
    for (const [name, body, failure] of cases) {
        const files = records();
        files['docs/agent/backlog.md'] = `# Backlog\n\nLast updated: ${DATE}\n\n${body}`;
        const root = initRepo(files);
        try {
            const run = spawnSync(process.execPath, [RECORD_CHECK], {
                cwd: root,
                encoding: 'utf8',
                windowsHide: true,
            });
            if (failure) {
                assert.equal(run.status, 1, name);
                assert.match(run.stdout, failure, name);
            } else {
                assert.equal(run.status, 0, `${name}: ${run.stdout}`);
            }
        } finally {
            removeRepo(root);
        }
    }
});

test('context plans need estimate, checkpoint and bar fields', () => {
    const cases = [
        ['all fields', PLAN_BODY, null],
        ['no estimate', PLAN_BODY.replace(/\*\*Estimate:\*\*.*\n/, ''), /plan "Test" needs \*\*Estimate:\*\*/],
        ['no checkpoint', PLAN_BODY.replace(/\*\*Checkpoint:\*\*.*\n/, ''), /plan "Test" needs \*\*Checkpoint:\*\*/],
        ['empty bar', PLAN_BODY.replace(/\*\*Bar:\*\*.*\n/, '**Bar:**\n'), /plan "Test" needs \*\*Bar:\*\*/],
        ['empty estimate before a field', PLAN_BODY.replace(/\*\*Estimate:\*\*.*\n/, '**Estimate:**\n'), /plan "Test" needs \*\*Estimate:\*\*/],
        ['empty bar before a paragraph', PLAN_BODY.replace(/\*\*Bar:\*\*.*\n/, '**Bar:**  \n\nOutcome.\n'), /plan "Test" needs \*\*Bar:\*\*/],
    ];
    for (const [name, body, failure] of cases) {
        const files = records();
        files['docs/agent/context.md'] = `# Context\n\nLast updated: ${DATE}\n\n## Batch Test\n\n${body}`;
        const root = initRepo(files);
        try {
            const run = spawnSync(process.execPath, [RECORD_CHECK], {
                cwd: root,
                encoding: 'utf8',
                windowsHide: true,
            });
            if (failure) {
                assert.equal(run.status, 1, name);
                assert.match(run.stdout, failure, name);
            } else {
                assert.equal(run.status, 0, `${name}: ${run.stdout}`);
            }
        } finally {
            removeRepo(root);
        }
    }
});

test('plan headings and status lines also use the Plan and Status. forms', () => {
    const plan = PLAN_BODY.replace('**Status:**', '**Status.**');
    const parked = '**Status:** Parked — executed and reviewed; waiting for the commit.\n\n' + PLAN_BODY.replace(/\*\*Status:\*\*.*\n\n/, '');
    // Re-check F2: only a line starting `**Status:** Parked — ` (em dash) parks a plan.
    const nearMisses = [
        '**Status:** Parked - executed, waiting on review.',
        '**Status:** Parked – executed, waiting on review.',
        '**Status.** Parked — executed, waiting on review.',
        'In prose: **Status:** Parked — executed, waiting on review.',
    ].map((line) => `${line}\n\n${PLAN_BODY.replace(/\*\*Status:\*\*.*\n\n/, '')}`);
    // Review 3 F2: free wording with "executed" and "waiting" does not park a plan.
    const wording = '**Status:** Not yet executed, waiting for source data.\n\n' + PLAN_BODY.replace(/\*\*Status:\*\*.*\n\n/, '');
    const cases = [
        ['executed/waiting wording without the marker', `## Plan Done\n\n${wording}\n## Plan Next\n\n${plan}`, /2 plans under execution/],
        ...nearMisses.map((body, index) => [
            `near-miss marker ${index}`,
            `## Plan Done\n\n${body}\n## Plan Next\n\n${plan}`,
            /2 plans under execution/,
        ]),
        ['plan heading, all fields', `## Plan Test\n\n${plan}`, null],
        ['plan heading, no bar', `## Plan Test\n\n${plan.replace(/\*\*Bar:\*\*.*\n/, '')}`, /plan "Test" needs \*\*Bar:\*\*/],
        ['parked plan beside an active one', `## Plan Done\n\n${parked}\n## Plan Next\n\n${plan}`, null],
        ['two active plans', `## Plan One\n\n${plan}\n## Batch Two\n\n${PLAN_BODY}`, /2 plans under execution/],
    ];
    for (const [name, body, failure] of cases) {
        const files = records();
        files['docs/agent/context.md'] = `# Context\n\nLast updated: ${DATE}\n\n${body}`;
        const root = initRepo(files);
        try {
            const run = spawnSync(process.execPath, [RECORD_CHECK], {
                cwd: root,
                encoding: 'utf8',
                windowsHide: true,
            });
            if (failure) {
                assert.equal(run.status, 1, name);
                assert.match(run.stdout, failure, name);
            } else {
                assert.equal(run.status, 0, `${name}: ${run.stdout}`);
            }
        } finally {
            removeRepo(root);
        }
    }
});

test('prompt names a plan titled with Plan and its Status. line', () => {
    const files = records();
    files['docs/agent/context.md'] = `# Context\n\nLast updated: ${DATE}\n\n## Plan Demo\n\n**Status.** authorized.\n`;
    const root = initRepo(files);
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    try {
        const first = output(runHook('prompt', { cwd: root, session_id: 'plan-form' }, stateDir));
        assert.match(first.hookSpecificOutput.additionalContext, /## Plan Demo/);
        assert.match(first.hookSpecificOutput.additionalContext, /\*\*Status\.\*\* authorized/);
    } finally {
        removeRepo(root);
        removeRepo(stateDir);
    }
});

test('pre denies a git push when record checks or whitespace checks fail', () => {
    const root = initRepo(records());
    const remote = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-remote-'));
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    const push = () =>
        output(
            runHook(
                'pre',
                {
                    cwd: root,
                    session_id: 'push',
                    tool_name: 'Bash',
                    tool_input: { command: 'git push origin HEAD' },
                },
                stateDir,
            ),
        );
    try {
        git(remote, ['init', '--bare']);
        git(root, ['remote', 'add', 'origin', remote]);
        git(root, ['push', '-u', 'origin', 'HEAD']);
        assert.equal(push(), null, 'a clean push must pass');

        writeFiles(root, { 'notes.md': 'trailing space \n' });
        git(root, ['add', 'notes.md']);
        git(root, ['commit', '-m', 'whitespace']);
        const whitespace = push();
        assert.equal(whitespace.hookSpecificOutput.permissionDecision, 'deny');
        assert.match(whitespace.hookSpecificOutput.permissionDecisionReason, /git diff --check/);
        git(root, ['reset', '--hard', 'HEAD~1']);

        fs.appendFileSync(path.join(root, 'docs/agent/board.md'), '\n**Done: x**\n');
        git(root, ['commit', '-am', 'completion record']);
        const record = push();
        assert.equal(record.hookSpecificOutput.permissionDecision, 'deny');
        assert.match(record.hookSpecificOutput.permissionDecisionReason, /completion record/);
    } finally {
        removeRepo(root);
        removeRepo(remote);
        removeRepo(stateDir);
    }
});

test('runsGitPush recognises git push forms and ignores look-alikes', () => {
    for (const command of [
        'git push',
        'git push -u origin HEAD',
        'git -C D:/repo push',
        'git -C "dir with space" push',
        "git -C 'dir with space' push",
        'git -c x=y -C "C:\\My Repo" push origin HEAD',
        '& git push',
        'git.exe push origin main',
        '"C:\\Program Files\\Git\\cmd\\git.exe" push',
        '& "C:\\Program Files\\Git\\cmd\\git.exe" push',
        'git --no-pager push',
        'git -c core.quotepath=false push',
        'cd repo && git push',
        'npm test; git push origin HEAD',
    ]) {
        assert.equal(runsGitPush(command), true, command);
    }
    for (const command of [
        'echo git push',
        'git pushd',
        'git status',
        'git log --grep push',
        'Write-Output "git push"',
    ]) {
        assert.equal(runsGitPush(command), false, command);
    }
});

test('a git failure in the whitespace check fails open', () => {
    const root = initRepo(records());
    try {
        // A local upstream branch whose ref then points at a missing object: rev-parse may
        // still resolve it, and `git diff --check` fails with a fatal error and no report.
        git(root, ['branch', 'up']);
        git(root, ['branch', '--set-upstream-to=up']);
        fs.writeFileSync(path.join(root, '.git/refs/heads/up'), `${'1'.repeat(40)}\n`);
        assert.deepEqual(prePushFailures(root), []);
    } finally {
        removeRepo(root);
    }
});

const CODEX_HOOK = path.join(REPO, '.codex', 'codex-hook.mjs');

// Runs an adapter with a payload object, or with raw stdin bytes (Buffer or string).
function runAdapter(script, event, payload, stateDir) {
    const input =
        Buffer.isBuffer(payload) || typeof payload === 'string' ? payload : JSON.stringify(payload);
    return spawnSync(process.execPath, [script, event], {
        input,
        encoding: 'utf8',
        env: { ...process.env, HARNESS_STATE_DIR: stateDir },
        windowsHide: true,
    });
}

function utf16le(text, bom) {
    const body = Buffer.from(text, 'utf16le');
    return bom ? Buffer.concat([Buffer.from([0xff, 0xfe]), body]) : body;
}

function utf16be(text) {
    const le = Buffer.from(text, 'utf16le');
    const be = Buffer.alloc(le.length);
    for (let index = 0; index < le.length; index += 2) {
        be[index] = le[index + 1];
        be[index + 1] = le[index];
    }
    return Buffer.concat([Buffer.from([0xfe, 0xff]), be]);
}

const BOM = Buffer.from([0xef, 0xbb, 0xbf]);

// A clean repository with a pushed upstream, then a commit the record check rejects.
function repoWithFailingPush() {
    const root = initRepo(records());
    const remote = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-remote-'));
    git(remote, ['init', '--bare']);
    git(root, ['remote', 'add', 'origin', remote]);
    git(root, ['push', '-u', 'origin', 'HEAD']);
    fs.appendFileSync(path.join(root, 'docs/agent/board.md'), '\n**Done: x**\n');
    git(root, ['commit', '-am', 'completion record']);
    return { root, remote };
}

function patch(...lines) {
    return ['*** Begin Patch', ...lines, '*** End Patch', ''].join('\n');
}

const MERCHANT_PATCH = patch('*** Update File: templates/index.json', '@@', '-a', '+b');
const SNIPPET_PATCH = patch('*** Update File: snippets/loading.liquid', '@@', '-a', '+b');

test('core decodes hook stdin in UTF-8, UTF-8 with a BOM, and UTF-16', () => {
    const text = '{"a":"é"}';
    for (const [label, buffer] of [
        ['plain', Buffer.from(text)],
        ['utf8 bom', Buffer.concat([BOM, Buffer.from(text)])],
        ['utf16le bom', utf16le(text, true)],
        ['utf16le', utf16le(text, false)],
        ['utf16be bom', utf16be(text)],
    ]) {
        assert.deepEqual(parseInput(buffer), { a: 'é' }, label);
    }
    assert.deepEqual(parseInput(Buffer.alloc(0)), {});
    assert.deepEqual(parseInput(Buffer.from(' \r\n')), {});
    assert.throws(() => parseInput(Buffer.from('{')), /malformed stdin/);
    assert.equal(decodeInput(Buffer.concat([BOM, Buffer.from('{}')])), '{}');
    assert.equal(resolveRoot('/d:/repo').replace(/\\/g, '/').toLowerCase(), 'd:/repo');
});

test('core names no client field, tool or product', () => {
    const core = fs.readFileSync(path.join(HERE, 'core.mjs'), 'utf8');
    for (const name of [
        'tool_name',
        'tool_input',
        'hookSpecificOutput',
        'permissionDecision',
        'permission',
        'followup_message',
        'apply_patch',
        'StrReplace',
        'Bash',
        'Cursor',
        'Codex',
        'Claude',
    ]) {
        assert.equal(core.includes(name), false, name);
    }
});

test('guards deny empty stdin and a missing root; Claude stays fail-open', () => {
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    try {
        for (const stdin of ['', ' \r\n', '{}']) {
            const codex = output(runAdapter(CODEX_HOOK, 'preToolUse', stdin, stateDir));
            assert.equal(codex.hookSpecificOutput.permissionDecision, 'deny', JSON.stringify(stdin));
        }
        for (const [payload, reason] of [
            [{ cwd: REPO, tool_input: { command: 'git status' } }, /tool call has no name/],
            [{ cwd: REPO, tool_name: 'Bash' }, /Bash has no command/],
            [{ cwd: REPO, tool_name: 'Bash', tool_input: {} }, /Bash has no command/],
            ...[[], '   ', ['', ''], [null, null]].map((command) => [
                { cwd: REPO, tool_name: 'Bash', tool_input: { command } },
                /Bash has no command/,
            ]),
        ]) {
            const denied = output(runAdapter(CODEX_HOOK, 'preToolUse', payload, stateDir));
            assert.equal(denied?.hookSpecificOutput.permissionDecision, 'deny', JSON.stringify(payload));
            assert.match(denied.hookSpecificOutput.permissionDecisionReason, reason);
        }
        // A named tool the guard does not cover still runs.
        assert.equal(output(runAdapter(CODEX_HOOK, 'preToolUse', { cwd: REPO, tool_name: 'view_image' }, stateDir)), null);
        const codexPatch = { tool_name: 'apply_patch', tool_input: { command: SNIPPET_PATCH } };
        const codex = output(runAdapter(CODEX_HOOK, 'preToolUse', codexPatch, stateDir));
        assert.equal(codex.hookSpecificOutput.permissionDecision, 'deny');
        assert.match(codex.hookSpecificOutput.permissionDecisionReason, /no workspace root/);
        // Claude: empty stdin is a no-op, and the subagent reason is unchanged.
        assert.equal(output(runAdapter(HOOK, 'pre', '', stateDir)), null);
        const agent = output(runHook('pre', { tool_name: 'Agent', tool_input: {} }, stateDir));
        assert.equal(
            agent.hookSpecificOutput.permissionDecisionReason,
            'Agent tool spawns a subagent.',
        );
    } finally {
        removeRepo(stateDir);
    }
});

test('codex denies a failing git push', () => {
    const { root, remote } = repoWithFailingPush();
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    const command = 'git push origin HEAD';
    try {
        const codex = output(
            runAdapter(
                CODEX_HOOK,
                'preToolUse',
                { cwd: root, tool_name: 'Bash', tool_input: { command } },
                stateDir,
            ),
        );
        assert.equal(codex.hookSpecificOutput.permissionDecision, 'deny');
        assert.match(codex.hookSpecificOutput.permissionDecisionReason, /completion record/);
    } finally {
        removeRepo(root);
        removeRepo(remote);
        removeRepo(stateDir);
    }
});

test('codex stop: failures continue the turn once', () => {
    const root = initRepo(records());
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    const board = path.join(root, 'docs/agent/board.md');
    const codex = (extra) =>
        output(
            runAdapter(CODEX_HOOK, 'stop', { cwd: root, session_id: 'codex-stop', ...extra }, stateDir),
        );
    try {
        assert.equal(codex({}), null);
        fs.appendFileSync(board, '\n**Done: x**\n');
        fs.appendFileSync(board, '\n**Done: y**\n');
        const blocked = codex({});
        assert.equal(blocked.decision, 'block');
        assert.match(blocked.reason, /completion record/);
        fs.appendFileSync(board, '\n**Done: z**\n');
        assert.equal(codex({ stop_hook_active: true }), null);
    } finally {
        removeRepo(root);
        removeRepo(stateDir);
    }
});

test('codex apply_patch: every target is checked, asks become denies', () => {
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    const call = (event, toolName, commandText) =>
        output(
            runAdapter(
                CODEX_HOOK,
                event,
                {
                    cwd: REPO,
                    session_id: 'codex',
                    tool_name: toolName,
                    tool_input: { command: commandText },
                },
                stateDir,
            ),
        );
    const decision = (result) => result?.hookSpecificOutput.permissionDecision;
    try {
        const crlf = patch(
            '*** Add File: snippets/new file.liquid',
            '+hi',
            '*** Update File: snippets/a.liquid',
            '*** Move to: templates/x.json',
            '@@',
            '-a',
            '+b',
            '*** Delete File: snippets/old.liquid',
        ).replace(/\n/g, '\r\n');
        assert.deepEqual(
            patchEdits(crlf).map((edit) => edit.path),
            [
                'snippets/new file.liquid',
                'snippets/a.liquid',
                'templates/x.json',
                'snippets/old.liquid',
            ],
        );
        for (const text of [
            MERCHANT_PATCH,
            patch('*** Update File: snippets/a.liquid', '*** Move to: templates/x.json'),
            patch('*** Delete File: config/settings_data.json'),
            patch('*** Add File: snippets/ok.liquid', '+x', '*** Add File: sections/footer-group.json'),
            'not a patch',
        ]) {
            assert.equal(decision(call('preToolUse', 'apply_patch', text)), 'deny', text);
        }
        assert.equal(call('preToolUse', 'apply_patch', SNIPPET_PATCH), null);
        assert.equal(decision(call('preToolUse', 'Bash', 'shopify theme pull')), 'deny');
        assert.equal(call('preToolUse', 'Bash', 'git status'), null);
        const hint = call('postToolUse', 'apply_patch', SNIPPET_PATCH);
        assert.match(hint.hookSpecificOutput.additionalContext, /lint:theme/);
        assert.equal(decision(output(runAdapter(CODEX_HOOK, 'preToolUse', '{', stateDir))), 'deny');
        const payload = { cwd: REPO, tool_name: 'apply_patch', tool_input: { command: MERCHANT_PATCH } };
        const bom = Buffer.concat([BOM, Buffer.from(JSON.stringify(payload))]);
        assert.equal(decision(output(runAdapter(CODEX_HOOK, 'preToolUse', bom, stateDir))), 'deny');
        assert.equal(output(runAdapter(CODEX_HOOK, 'postToolUse', '{', stateDir)), null);
        const prompt = output(
            runAdapter(CODEX_HOOK, 'prompt', { cwd: REPO, session_id: 'codex' }, stateDir),
        );
        assert.match(prompt.hookSpecificOutput.additionalContext, /docs\/agent\/context\.md/);
    } finally {
        removeRepo(stateDir);
    }
});

const FIDELITY_GLOBS = visualGlobs(
    JSON.parse(fs.readFileSync(path.join(HERE, 'routes.json'), 'utf8')),
    globToRegExp,
);
const SPEC = 'docs/design/fidelity/T/spec.json';
const REPORT = 'docs/design/fidelity/T/report.json';
const ARTIFACT = 'docs/design/fidelity/T/w1440-live.jpg';
const DESIGN = 'docs/design/inputs/t.png';
const DESIGN_BYTES = Buffer.from('design image bytes');
const SPEC_TEXT = `{"batch":"T","design":"${DESIGN}","compareWidths":[1440],"sources":["sections/demo.liquid"]}`;
// The plan's field value for a spec, as npm.cmd run fidelity -- <spec> --lock prints it.
const LOCKED = (spec = SPEC, text = SPEC_TEXT) => `\`${spec}\` · lock \`${specLock(text)}\``;
// The other images a compare width writes; the live capture is ARTIFACT.
const OTHER_ARTIFACTS = ['design', 'side', 'overlay', 'diff'].map((kind) => `docs/design/fidelity/T/w1440-${kind}.jpg`);
const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x69, 0x6d, 0x67, 0xff, 0xd9]);

// What `npm.cmd run fidelity` writes, built from the given file contents.
function toolReport(files) {
    const report = {
        tool: TOOL_ID,
        spec: SPEC,
        specHash: sourceHash(files[SPEC]),
        design: DESIGN,
        designHash: sha256(files[DESIGN] || DESIGN_BYTES),
        sources: Object.fromEntries(
            Object.keys(files)
                .filter((relative) => relative.endsWith('.liquid'))
                .map((relative) => [relative, sourceHash(files[relative])]),
        ),
        widths: [{ width: 1440, mode: 'compare', diffRatio: 0.05, comparedPixels: 100 }],
        artifacts: {
            'w1440-live.jpg': sha256(files[ARTIFACT] || JPEG),
            ...Object.fromEntries(OTHER_ARTIFACTS.map((file) => [path.posix.basename(file), sha256(JPEG)])),
        },
    };
    report.integrity = reportIntegrity(report);
    return JSON.stringify(report);
}

test('planFidelity reads the spec path, the exemption and malformed values', () => {
    assert.deepEqual(planFidelity('# Context\n\nNo plan under execution.\n'), {
        hasPlan: false,
        field: null,
    });
    assert.deepEqual(planFidelity('## X\n\n**Status:** on.\n'), { hasPlan: true, field: null });
    assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** \`${SPEC}\`\n`).field, { spec: SPEC });
    assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** ${LOCKED()}\n`).field, { spec: SPEC, lock: specLock(SPEC_TEXT) });
    assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** \`${SPEC}\` · lock ABCDEF0123456789\n`).field, {
        spec: SPEC,
        lock: 'abcdef0123456789',
    });
    // Too short to be a lock: the spec is read, the lock is not.
    assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** \`${SPEC}\` · lock \`abc123\`\n`).field, { spec: SPEC });
    // Review F4: a malformed token is no lock, never its valid prefix.
    const lock = specLock(SPEC_TEXT);
    assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** \`${SPEC}\` · lock \`${lock}zz\`\n`).field, { spec: SPEC });
    assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** \`${SPEC}\` · lock ${lock}zz\n`).field, { spec: SPEC });
    assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** \`${SPEC}\` · lock ${lock}.\n`).field, { spec: SPEC, lock });
    // Review 2 F4: any trailing token characters void a bare lock.
    for (const tail of ['_zz', '-zz', '.zz', 'g', '/x']) {
        assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** \`${SPEC}\` · lock ${lock}${tail}\n`).field, { spec: SPEC }, tail);
        assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** \`${SPEC}\` · lock \`${lock}${tail}\`\n`).field, { spec: SPEC }, `\`${tail}\``);
    }
    for (const end of ['', ' ', '. Re-locked after review.', ')', ';']) {
        assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** \`${SPEC}\` · lock ${lock}${end}\n`).field, { spec: SPEC, lock }, JSON.stringify(end));
    }
    // A "./" spelling names the same spec.
    assert.deepEqual(planFidelity(`## X\n\n**Fidelity:** \`./${SPEC}\` · lock \`${lock}\`\n`).field, { spec: SPEC, lock });
    assert.deepEqual(planFidelity('## X\n\n**Fidelity:** n/a — schema labels only\n').field, {
        exempt: 'schema labels only',
    });
    for (const value of ['n/a', 'n/a — —', 'n/a - .', 'later']) {
        assert.ok(planFidelity(`## X\n\n**Fidelity:** ${value}\n`).field.invalid, value);
    }
});

test('fidelity gate: visual edits need a plan field and a verified current run', () => {
    const context = (field) =>
        `# Context\n\nLast updated: ${DATE}\n\n## Batch T\n\n${PLAN_BODY}${field ? `**Fidelity:** ${field}\n` : ''}`;
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'fidelity-gate-'));
    const gate = (changed = ['sections/demo.liquid']) => worktreeFailures(root, changed, FIDELITY_GLOBS);
    try {
        const files = {
            'sections/demo.liquid': '<div>v1</div>\n',
            [SPEC]: SPEC_TEXT,
            [ARTIFACT]: JPEG,
            [DESIGN]: DESIGN_BYTES,
        };
        writeFiles(root, files);
        writeFiles(root, Object.fromEntries(OTHER_ARTIFACTS.map((file) => [file, JPEG])));
        assert.deepEqual(gate(['docs/readme.md']), []);
        assert.deepEqual(gate(['assets/tailwind.output.css']), [], 'generated CSS is not a visual source');
        assert.deepEqual(gate(['assets/vendor-swiper.min.css']), [], 'vendor CSS is not a visual source');
        for (const shared of ['assets/base.css', 'tailwind/tailwind.input.css', 'locales/en.default.json', 'snippets/icons.liquid'])
            assert.deepEqual(gate([shared]), [], `${shared} is shared, not a section or block`);

        writeFiles(root, { 'docs/agent/context.md': '# Context\n\nNo plan under execution.\n' });
        assert.match(gate()[0], /no plan/);
        assert.deepEqual(gate(['sections/unlisted.liquid']), [], 'no spec lists it and no plan builds it');
        assert.deepEqual(
            worktreeFailures(root, ['sections/demo.liquid'], visualGlobs({ fidelityGate: { enabled: false, paths: ['sections/**'] } }, globToRegExp)),
            [],
            'the switch turns the gate off',
        );
        writeFiles(root, { 'docs/agent/context.md': context(null) });
        assert.match(gate()[0], /needs a \*\*Fidelity:\*\* field/);
        writeFiles(root, { 'docs/agent/context.md': context('n/a — —') });
        assert.match(gate()[0], /names neither/);
        writeFiles(root, { 'docs/agent/context.md': context('n/a — copy-only change') });
        assert.deepEqual(gate(), []);

        writeFiles(root, { 'docs/agent/context.md': context(LOCKED()) });
        assert.match(gate()[0], /no .*report\.json yet/);

        // Hand-written report with only the matching source hash.
        writeFiles(root, {
            [REPORT]: JSON.stringify({
                sources: { 'sections/demo.liquid': sourceHash(files['sections/demo.liquid']) },
            }),
        });
        assert.match(gate()[0], /not written by the fidelity tool/);

        writeFiles(root, { [REPORT]: toolReport(files) });
        assert.deepEqual(gate(), []);
        // CRLF in the working tree still matches.
        writeFiles(root, { 'sections/demo.liquid': '<div>v1</div>\r\n' });
        assert.deepEqual(gate(), []);

        writeFiles(root, { [SPEC]: '{"batch":"T","pad":[1,1]}' });
        assert.match(gate()[0], /spec changed/);
        writeFiles(root, { [SPEC]: files[SPEC], [ARTIFACT]: 'other image' });
        assert.match(gate()[0], /artifact w1440-live\.jpg does not match/);
        // A text file named .jpg whose hash the report lists.
        writeFiles(root, { [REPORT]: toolReport({ ...files, [ARTIFACT]: 'other image' }) });
        assert.match(gate()[0], /w1440-live\.jpg is not a JPEG/);
        writeFiles(root, { [REPORT]: toolReport(files), [ARTIFACT]: JPEG });
        // Malformed widths are a failure, not an exception.
        const malformed = JSON.parse(toolReport(files));
        malformed.widths = null;
        malformed.integrity = reportIntegrity(malformed);
        writeFiles(root, { [REPORT]: JSON.stringify(malformed) });
        assert.match(gate()[0], /widths is not a list/);
        writeFiles(root, { [REPORT]: toolReport(files) });

        // Review 2 F3: a parked, exempt plan ahead of the active spec plan does not exempt it.
        const parked = `## Batch P\n\n**Status:** Parked — executed, waiting on the user's browser pass.\n\n**Estimate:** 1 hour.\n**Checkpoint:** after task 1.\n**Bar:** must-fix: a failing validator.\n**Fidelity:** n/a — copy-only change\n\n`;
        const withParked = (activeField) =>
            `# Context\n\nLast updated: ${DATE}\n\n${parked}## Batch T\n\n${PLAN_BODY}**Fidelity:** ${activeField}\n`;
        writeFiles(root, { 'docs/agent/context.md': withParked(LOCKED()), 'sections/demo.liquid': '<div>v2</div>\n' });
        assert.match(gate()[0], /sources changed/);
        // Every plan parked: one exemption does not cover the other plan's spec.
        writeFiles(root, {
            'docs/agent/context.md': withParked(LOCKED()).replace(
                '## Batch T\n\n**Status:** authorized.',
                "## Batch T\n\n**Status:** Parked — executed, waiting on review.",
            ),
        });
        assert.ok(gate().length > 0, 'all parked, one with a spec');
        writeFiles(root, { 'sections/demo.liquid': files['sections/demo.liquid'] });
        assert.deepEqual(gate(), [], 'all parked, the spec report verifies');
        // Review 3 F2 inverse: a second, stale report listing the same file does not block when a
        // verified report covers it.
        const otherSpec = 'docs/design/fidelity/U/spec.json';
        const staleOther = JSON.parse(toolReport(files));
        staleOther.sources['sections/demo.liquid'] = sourceHash('old');
        writeFiles(root, {
            [otherSpec]: SPEC_TEXT,
            'docs/design/fidelity/U/report.json': JSON.stringify(staleOther),
            'docs/agent/context.md': withParked(LOCKED())
                .replace('**Status:** authorized.', '**Status:** Parked — executed, waiting on review.')
                .replace("**Fidelity:** n/a — copy-only change", `**Fidelity:** ${LOCKED(otherSpec)}`),
        });
        assert.deepEqual(gate(), [], 'all parked, one verified report and one stale');
        // Review 3 F2: "not yet executed, waiting" is not parked, so its exemption covers nothing.
        writeFiles(root, {
            'docs/agent/context.md': withParked(LOCKED()).replace(
                "Parked — executed, waiting on the user's browser pass.",
                'Not yet executed, waiting for source data.',
            ),
            'sections/demo.liquid': '<div>v2</div>\n',
        });
        assert.match(gate()[0], /sources changed/, 'wording without the marker');
        // Re-check F2: the spec plan with a near-miss marker stays active, so the other (active,
        // exempt) plan's exemption does not cover the edit.
        for (const marker of ['Parked - ', 'Parked – ', 'In prose: **Status:** Parked — ']) {
            const exemptActive = withParked(LOCKED())
                .replace("**Status:** Parked — executed, waiting on the user's browser pass.", '**Status:** authorized.')
                .replace('## Batch T\n\n**Status:** authorized.', `## Batch T\n\n**Status:** ${marker}executed, waiting on review.`);
            writeFiles(root, { 'docs/agent/context.md': exemptActive });
            assert.match(gate()[0] || '', /sources changed/, `near-miss marker "${marker}"`);
        }
        writeFiles(root, { 'docs/agent/context.md': withParked('`x`') });
        assert.ok(splitPlans(withParked('`x`'))[0].parked, 'the exact marker parks');
        writeFiles(root, { 'sections/demo.liquid': files['sections/demo.liquid'] });
        // Review 3 F3: a spec whose widths are not a list, and an exception inside the gate, are
        // gate failures, not hook errors.
        writeFiles(root, { 'docs/agent/context.md': context(LOCKED()), [SPEC]: '{"compareWidths":"1440"}' });
        assert.ok(gate().some((line) => /compareWidths is not a list/.test(line)));
        writeFiles(root, { [SPEC]: SPEC_TEXT });
        fs.rmSync(path.join(root, REPORT));
        fs.mkdirSync(path.join(root, REPORT));
        assert.match(gate()[0], /the gate could not check the evidence/);
        fs.rmSync(path.join(root, REPORT), { recursive: true });
        writeFiles(root, { [REPORT]: toolReport(files) });
        writeFiles(root, { 'docs/agent/context.md': context(LOCKED()) });

        writeFiles(root, { [ARTIFACT]: JPEG, 'sections/demo.liquid': '<div>v2</div>\n' });
        assert.match(gate()[0], /sources changed .*sections\/demo\.liquid/);

        writeFiles(root, {
            'sections/demo.liquid': files['sections/demo.liquid'],
            'sections/extra.liquid': 'x',
        });
        assert.ok(
            gate(['sections/demo.liquid', 'sections/extra.liquid']).some((line) =>
                /extra\.liquid changed but no verified report lists them/.test(line),
            ),
        );

        // FL1: a verified run still fails without a lock, or once the spec moves off the lock.
        assert.deepEqual(gate(), []);
        writeFiles(root, { 'docs/agent/context.md': context(`\`${SPEC}\``) });
        assert.ok(gate().some((line) => /without a lock/.test(line)), 'missing lock');
        writeFiles(root, { 'docs/agent/context.md': context(LOCKED(SPEC, '{"batch":"T","masks":[]}')) });
        assert.ok(gate().some((line) => /changed after plan "Batch T" locked it/.test(line)), 'mismatched lock');
        // The executor loosens the spec and re-runs: the report verifies, the lock still fails.
        const loosened = `{"batch":"T","design":"${DESIGN}","compareWidths":[1440],"masks":[{"selector":"body"}]}`;
        writeFiles(root, { 'docs/agent/context.md': context(LOCKED()), [SPEC]: loosened });
        writeFiles(root, { [REPORT]: toolReport({ ...files, [SPEC]: loosened }) });
        const loosenedGate = gate();
        assert.equal(loosenedGate.length, 1, loosenedGate.join('\n'));
        assert.match(loosenedGate[0], /changed after plan "Batch T" locked it/);
        writeFiles(root, { [SPEC]: SPEC_TEXT, [REPORT]: toolReport(files) });
        assert.deepEqual(gate(), []);
        // A swapped design image makes the report stale.
        writeFiles(root, { [DESIGN]: Buffer.from('another design') });
        assert.match(gate()[0], /design image docs\/design\/inputs\/t\.png changed after the report/);
        fs.rmSync(path.join(root, DESIGN));
        assert.match(gate()[0], /design image docs\/design\/inputs\/t\.png is missing/);
        writeFiles(root, { [DESIGN]: DESIGN_BYTES });
        assert.deepEqual(gate(), []);
    } finally {
        removeRepo(root);
    }
});

test('fidelity gate: commits need a verified report for their own files, or a reasoned trailer', () => {
    const files = {
        'sections/demo.liquid': '<div>v1</div>\n',
        'snippets/other.liquid': 'o1',
        [SPEC]: SPEC_TEXT,
    };
    files[REPORT] = toolReport(files);
    const show = (map) => (relative) => (relative in map ? map[relative] : null);
    const commit = (paths, map, trailer = '', parent = {}) =>
        commitFailures(
            { sha: 'abcdef1234567', subject: 's', paths, show: show(map), showParent: show(parent), trailer },
            FIDELITY_GLOBS,
        );

    assert.deepEqual(commit(['docs/notes.md'], { 'docs/notes.md': 'x' }), []);
    assert.equal(commit(['sections/demo.liquid'], files).length, 1);
    assert.deepEqual(commit(['sections/demo.liquid'], files, 'schema labels only'), []);
    assert.equal(commit(['sections/demo.liquid'], files, '— —').length, 1, 'punctuation is not a reason');
    assert.deepEqual(commit(['sections/demo.liquid', REPORT], files), []);
    // A stale hash for any listed source fails, even when the changed file matches.
    assert.equal(
        commit(['sections/demo.liquid', REPORT], { ...files, 'snippets/other.liquid': 'o2' }).length,
        1,
    );
    // A spec changed after the run fails.
    assert.equal(commit(['sections/demo.liquid', REPORT], { ...files, [SPEC]: '{"batch":"T2"}' }).length, 1);
    // A hand-written report fails.
    const forged = {
        ...files,
        [REPORT]: JSON.stringify({
            sources: { 'sections/demo.liquid': sourceHash(files['sections/demo.liquid']) },
        }),
    };
    assert.equal(commit(['sections/demo.liquid', REPORT], forged).length, 1);
    // Deleting a visual file needs, in the commit, a verified report whose previous version
    // listed that file (its batch's report, re-run without it), or a trailer.
    assert.equal(commit(['sections/gone.liquid'], files).length, 1);
    // The parent commit: the file still exists and the batch's report was a real run over it.
    const parentFiles = { ...files, 'sections/gone.liquid': '<div>gone</div>\n' };
    delete parentFiles[REPORT];
    parentFiles[REPORT] = toolReport(parentFiles);
    assert.deepEqual(commit(['sections/gone.liquid', REPORT], files, '', parentFiles), []);
    // Review 3 F1 replay: a report-only parent commit slipped the path in with a bogus hash, and
    // the deletion restores the report. The parent version must verify at the parent, so it fails.
    const slipped = JSON.parse(files[REPORT]);
    slipped.sources['sections/gone.liquid'] = sourceHash('bogus');
    const replayParent = { ...parentFiles, [REPORT]: JSON.stringify(slipped) };
    assert.equal(commit(['sections/gone.liquid', REPORT], files, '', replayParent).length, 1, 'deletion replay');
    // Review 3 F3: a literal null report is a problem, not an exception.
    assert.equal(commit(['sections/demo.liquid', REPORT], { ...files, [REPORT]: 'null' }).length, 1);
    // A spec whose widths are not a list is a problem, not an exception.
    const stringWidths = { ...files, [SPEC]: '{"batch":"T","compareWidths":"1440"}' };
    assert.equal(commit(['sections/demo.liquid', REPORT], stringWidths).length, 1);
    // Review 2 F2: an unrelated report (it never listed the deleted file) does not cover it.
    assert.equal(commit(['sections/gone.liquid', REPORT], files, '', { [REPORT]: files[REPORT] }).length, 1);
    assert.equal(commit(['sections/gone.liquid', REPORT], files).length, 1, 'new report, no parent version');
    assert.deepEqual(commit(['sections/gone.liquid'], files, 'removed unused section'), []);
    assert.equal(commit(['sections/gone.liquid'], files, '。。。').length, 1, 'CJK punctuation is not a reason');
    // Shared styles need no evidence, and neither does a section no spec lists.
    assert.deepEqual(commit(['assets/new-section.css'], { 'assets/new-section.css': 'a{}' }), []);
    const unlisted = { sha: 'abcdef1234567', subject: 's', paths: ['sections/demo.liquid'], show: show(files), trailer: '' };
    assert.deepEqual(commitFailures({ ...unlisted, isListed: () => false }, FIDELITY_GLOBS), []);
    assert.equal(commitFailures({ ...unlisted, isListed: () => true }, FIDELITY_GLOBS).length, 1);

    // FL1: the committed design image must be the one the run read.
    const withImage = (bytes) =>
        commitFailures(
            {
                sha: 'abcdef1234567',
                subject: 's',
                paths: ['sections/demo.liquid', REPORT],
                show: show(files),
                showBinary: (relative) => (relative === DESIGN ? bytes : null),
                trailer: '',
            },
            FIDELITY_GLOBS,
        );
    assert.deepEqual(withImage(DESIGN_BYTES), []);
    assert.match(withImage(Buffer.from('another design'))[0] || '', /design image .* changed after the report/);
    assert.match(withImage(null)[0] || '', /design image .* is missing/);
    // A report without a design hash fails in CI too.
    const unhashed = JSON.parse(files[REPORT]);
    delete unhashed.designHash;
    unhashed.integrity = reportIntegrity(unhashed);
    assert.equal(commit(['sections/demo.liquid', REPORT], { ...files, [REPORT]: JSON.stringify(unhashed) }).length, 1);
    // The commit's context.md locks the spec: a matching lock passes, a loosened spec fails.
    const planWith = (field) => `# Context\n\n## Batch T\n\n${PLAN_BODY}**Fidelity:** ${field}\n`;
    assert.deepEqual(commit(['sections/demo.liquid', REPORT], { ...files, 'docs/agent/context.md': planWith(LOCKED()) }), []);
    const loosened = { ...files, [SPEC]: `{"batch":"T","design":"${DESIGN}","compareWidths":[1440],"masks":[{"selector":"body"}]}` };
    loosened[REPORT] = toolReport(loosened);
    assert.deepEqual(commit(['sections/demo.liquid', REPORT], loosened), [], 'no plan lock: the report alone verifies');
    const lockFail = commit(['sections/demo.liquid', REPORT], { ...loosened, 'docs/agent/context.md': planWith(LOCKED()) });
    assert.equal(lockFail.length, 1);
    assert.match(lockFail[0], /does not match the plan's lock/);
    // FL1 review F2: a looser spec under another name in the same batch folder, with the locked
    // spec left untouched, does not escape the lock.
    const LOOSER = 'docs/design/fidelity/T/looser.json';
    const sideSpec = { ...files, [LOOSER]: loosened[SPEC], 'docs/agent/context.md': planWith(LOCKED()) };
    const sideReport = JSON.parse(toolReport({ ...files, [SPEC]: loosened[SPEC] }));
    sideReport.spec = LOOSER;
    sideReport.integrity = reportIntegrity(sideReport);
    sideSpec[REPORT] = JSON.stringify(sideReport);
    const sideFail = commit(['sections/demo.liquid', REPORT, LOOSER], sideSpec);
    assert.equal(sideFail.length, 1, 'alternate spec in the locked folder');
    assert.match(sideFail[0], /report ran docs\/design\/fidelity\/T\/looser\.json, the plan locks docs\/design\/fidelity\/T\/spec\.json/);
    // Review 2 F2: the lock follows the spec, not the report's folder. A report written elsewhere
    // (--out) that ran the loosened locked spec, and a plan spelling the path with "./".
    const OUT_REPORT = 'docs/design/fidelity/AL-OUT/report.json';
    const outReport = JSON.parse(toolReport(loosened));
    const outFail = commit(['sections/demo.liquid', OUT_REPORT], {
        ...loosened,
        [OUT_REPORT]: JSON.stringify(outReport),
        'docs/agent/context.md': planWith(LOCKED()),
    });
    assert.equal(outFail.length, 1, 'report written outside the locked folder');
    assert.match(outFail[0], /does not match the plan's lock/);
    const dotPlan = planWith(LOCKED(`./${SPEC}`));
    assert.match(commit(['sections/demo.liquid', REPORT, LOOSER], { ...sideSpec, 'docs/agent/context.md': dotPlan })[0] || '', /the plan locks docs\/design\/fidelity\/T\/spec\.json/);
    assert.match(commit(['sections/demo.liquid', REPORT], { ...loosened, 'docs/agent/context.md': dotPlan })[0] || '', /does not match the plan's lock/);
    assert.deepEqual(commit(['sections/demo.liquid', REPORT], { ...files, 'docs/agent/context.md': dotPlan }), [], './ spelling of a matching lock');
    // A report from another folder that ran an unlocked spec fails too.
    const otherOut = JSON.parse(toolReport(files));
    otherOut.spec = 'docs/design/fidelity/AL-OUT/spec.json';
    otherOut.integrity = reportIntegrity(otherOut);
    assert.match(
        commit(['sections/demo.liquid', OUT_REPORT], {
            ...files,
            'docs/design/fidelity/AL-OUT/spec.json': SPEC_TEXT,
            [OUT_REPORT]: JSON.stringify(otherOut),
            'docs/agent/context.md': planWith(LOCKED()),
        })[0] || '',
        /report ran docs\/design\/fidelity\/AL-OUT\/spec\.json, the plan locks/,
    );
    // Without a plan lock the same alternate-spec report still verifies on its own terms.
    assert.deepEqual(commit(['sections/demo.liquid', REPORT, LOOSER], { ...sideSpec, 'docs/agent/context.md': '# Context\n\nNo plan under execution.\n' }), []);
});

test('fidelity gate: a pre-FL1 parent report still covers a deleted file (review F3)', () => {
    const files = { 'sections/demo.liquid': '<div>v1</div>\n', [SPEC]: SPEC_TEXT };
    files[REPORT] = toolReport(files);
    const show = (map) => (relative) => (relative in map ? map[relative] : null);
    const parentFiles = { ...files, 'sections/gone.liquid': '<div>gone</div>\n' };
    // What the tool wrote before FL1: `design` without `designHash`, integrity over the old fields.
    const legacy = JSON.parse(toolReport(parentFiles));
    delete legacy.designHash;
    legacy.integrity = reportIntegrity(legacy);
    parentFiles[REPORT] = JSON.stringify(legacy);
    const run = (parent) =>
        commitFailures(
            {
                sha: 'abcdef1234567',
                subject: 's',
                paths: ['sections/gone.liquid', REPORT],
                show: show(files),
                showParent: show(parent),
                showBinary: (relative) => (relative === DESIGN ? DESIGN_BYTES : null),
                showParentBinary: (relative) => (relative === DESIGN ? DESIGN_BYTES : null),
                trailer: '',
            },
            FIDELITY_GLOBS,
        );
    assert.deepEqual(run(parentFiles), [], 'legacy parent report');
    // The current commit's own report still needs the design hash.
    const unhashedNow = JSON.parse(files[REPORT]);
    delete unhashedNow.designHash;
    unhashedNow.integrity = reportIntegrity(unhashedNow);
    assert.equal(
        commitFailures(
            {
                sha: 'abcdef1234567',
                subject: 's',
                paths: ['sections/gone.liquid', REPORT],
                show: show({ ...files, [REPORT]: JSON.stringify(unhashedNow) }),
                showParent: show(parentFiles),
                trailer: '',
            },
            FIDELITY_GLOBS,
        ).length,
        1,
        'legacy is accepted for the parent only',
    );
    // A parent report that does carry a design hash is still checked against the parent image.
    const hashedParent = { ...parentFiles, [REPORT]: toolReport({ ...files, 'sections/gone.liquid': '<div>gone</div>\n' }) };
    assert.deepEqual(run(hashedParent), []);
    const swappedParent = commitFailures(
        {
            sha: 'abcdef1234567',
            subject: 's',
            paths: ['sections/gone.liquid', REPORT],
            show: show(files),
            showParent: show(hashedParent),
            showBinary: (relative) => (relative === DESIGN ? DESIGN_BYTES : null),
            showParentBinary: (relative) => (relative === DESIGN ? Buffer.from('another design') : null),
            trailer: '',
        },
        FIDELITY_GLOBS,
    );
    assert.equal(swappedParent.length, 1);
});

test('lint:fidelity walks real commits, including merge conflict resolutions', () => {
    const files = records();
    files['sections/demo.liquid'] = '<div>v1</div>\n';
    files['sections/unlisted.liquid'] = '<div>v1</div>\n';
    files[SPEC] = SPEC_TEXT;
    const root = initRepo(files);
    const guard = path.join(REPO, '.agents', 'tools', 'fidelity-guard.mjs');
    const run = (range) =>
        spawnSync(process.execPath, [guard, '--range', range], {
            cwd: root,
            encoding: 'utf8',
            windowsHide: true,
        });
    const head = () =>
        spawnSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).stdout.trim();
    try {
        git(root, ['branch', '-M', 'main']);
        const base = head();
        fs.writeFileSync(path.join(root, 'sections/unlisted.liquid'), '<div>v2</div>\n');
        git(root, ['commit', '-am', 'section without a spec']);
        let result = run(`${base}..HEAD`);
        assert.equal(result.status, 0, result.stderr);
        // Dropping the file from the spec in the same commit does not escape the guard.
        writeFiles(root, { 'sections/demo.liquid': '<div>v2</div>\n', [SPEC]: SPEC_TEXT.replace('demo', 'other') });
        git(root, ['commit', '-am', 'visual with a loosened spec']);
        assert.equal(run(`${base}..HEAD`).status, 1, 'the parent spec still lists the file');
        // Another spelling of the path in the spec, or a spec that is not JSON, does not escape it.
        for (const spec of ['{"sources":["./sections/demo.liquid"]}', '{"sources":[\n']) {
            git(root, ['reset', '--hard', base]);
            writeFiles(root, { [SPEC]: spec });
            git(root, ['commit', '-am', 'spec']);
            const parent = head();
            fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div>v2</div>\n');
            git(root, ['commit', '-am', 'visual without evidence']);
            assert.equal(run(`${parent}..HEAD`).status, 1, spec);
        }
        git(root, ['reset', '--hard', base]);
        fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div>v2</div>\n');
        git(root, ['commit', '-am', 'visual without evidence']);
        result = run(`${base}..HEAD`);
        assert.equal(result.status, 1, result.stdout);
        assert.match(result.stderr, /sections\/demo\.liquid changed without fidelity evidence/);

        git(root, ['reset', '--hard', base]);
        fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div>v2</div>\n');
        git(root, ['commit', '-am', 'visual tweak\n\nFidelity: copy-only change, no design target']);
        assert.equal(run(`${base}..HEAD`).status, 0);

        // A merge whose conflict resolution edits a visual file is judged on that resolution.
        git(root, ['checkout', '-b', 'side', base]);
        fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div>side</div>\n');
        git(root, ['commit', '-am', 'side\n\nFidelity: side change for the merge test']);
        git(root, ['checkout', 'main']);
        const merge = spawnSync('git', ['merge', 'side', '-m', 'merge'], {
            cwd: root,
            encoding: 'utf8',
            windowsHide: true,
            env: GIT_ENV,
        });
        assert.equal(merge.status, 1, merge.stderr);
        assert.match(merge.stdout, /CONFLICT/);
        fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div>resolved differently</div>\n');
        git(root, ['add', '-A']);
        git(root, ['commit', '--no-edit']);
        result = run(`${base}..HEAD`);
        assert.equal(result.status, 1, result.stdout);
        assert.match(result.stderr, /sections\/demo\.liquid changed without fidelity evidence/);

        // FL1: the guard reads the committed design image as bytes.
        git(root, ['reset', '--hard', base]);
        const evidence = { 'sections/demo.liquid': '<div>v3</div>\n', [SPEC]: SPEC_TEXT, [DESIGN]: DESIGN_BYTES };
        writeFiles(root, { ...evidence, [REPORT]: toolReport(evidence) });
        git(root, ['add', '-A']);
        git(root, ['commit', '-m', 'visual with evidence']);
        result = run(`${base}..HEAD`);
        assert.equal(result.status, 0, result.stderr);
        // The same evidence with another spelling of the source path.
        for (const spelled of ['sections/./demo.liquid', 'sections\\demo.liquid']) {
            git(root, ['reset', '--hard', base]);
            const report = JSON.parse(toolReport(evidence));
            report.sources = { [spelled]: report.sources['sections/demo.liquid'] };
            report.integrity = reportIntegrity(report);
            writeFiles(root, { ...evidence, [REPORT]: JSON.stringify(report) });
            git(root, ['add', '-A']);
            git(root, ['commit', '-m', 'visual with evidence, other spelling']);
            result = run(`${base}..HEAD`);
            assert.equal(result.status, 0, result.stderr);
        }
        // The design image is replaced while the report still names the old one.
        const mark = head();
        writeFiles(root, { [DESIGN]: Buffer.from('another design'), 'sections/demo.liquid': '<div>v4</div>\n' });
        writeFiles(root, { [REPORT]: toolReport({ ...evidence, 'sections/demo.liquid': '<div>v4</div>\n' }) });
        git(root, ['add', '-A']);
        git(root, ['commit', '-m', 'visual after a design swap']);
        result = run(`${mark}..HEAD`);
        assert.equal(result.status, 1, result.stdout);
        assert.match(result.stderr, /design image docs\/design\/inputs\/t\.png changed after the report/);
    } finally {
        removeRepo(root);
    }
});

test('stop catches a second visual edit after a continuation, without looping', () => {
    const files = records();
    files['sections/demo.liquid'] = '<div class="demo">v1</div>\n';
    files[SPEC] = SPEC_TEXT;
    const root = initRepo(files);
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    try {
        const payload = { cwd: root, session_id: 'fidelity' };
        fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div class="demo">v2</div>\n');
        const first = output(runHook('stop', payload, stateDir));
        assert.equal(first?.decision, 'block', JSON.stringify(first));
        assert.match(first.reason, /fidelity: .*needs a \*\*Fidelity:\*\* field/);
        // Continued turn, unchanged worktree: no repeat block.
        const unchanged = output(runHook('stop', { ...payload, stop_hook_active: true }, stateDir));
        assert.notEqual(unchanged?.decision, 'block');
        // Continued turn, another visual edit, still no evidence: blocked again.
        fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div class="demo">v3</div>\n');
        const again = output(runHook('stop', { ...payload, stop_hook_active: true }, stateDir));
        assert.equal(again?.decision, 'block', JSON.stringify(again));
    } finally {
        removeRepo(root);
        removeRepo(stateDir);
    }
});

const GEMINI_HOOK = path.join(REPO, '.agents', 'gemini-hook.mjs');

function runGemini(event, payload, stateDir) {
    const result = spawnSync(process.execPath, [GEMINI_HOOK, event], {
        input: payload === null ? '' : JSON.stringify(payload),
        encoding: 'utf8',
        env: { ...process.env, HARNESS_STATE_DIR: stateDir },
        windowsHide: true,
    });
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout || '{}');
}

test('gemini adapter maps pre, session start, stop and errors onto Antigravity decisions', () => {
    const hooks = JSON.parse(fs.readFileSync(path.join(REPO, '.agents', 'hooks.json'), 'utf8'));
    for (const event of ['SessionStart', 'PreInvocation', 'PreToolUse', 'Stop']) assert.ok(hooks.harness[event], event);
    assert.equal(hooks.harness.PostToolUse, undefined, 'PostToolUse output cannot carry hints');
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    const files = records();
    files['sections/demo.liquid'] = '<div class="demo">v1</div>\n';
    files[SPEC] = SPEC_TEXT;
    const root = initRepo(files);
    try {
        const base = { workspacePaths: [root], conversationId: 'gem' };
        const pre = (toolCall) => runGemini('preToolUse', { ...base, toolCall }, stateDir).decision;
        assert.equal(
            pre({ name: 'write_to_file', args: { TargetFile: path.join(root, 'templates/index.json') } }),
            'force_ask',
        );
        // Tool names and argument observed in the Antigravity session on Windows (2026-12-01).
        for (const name of ['write_file', 'edit_file']) {
            assert.equal(
                pre({ name, args: { Path: path.join(root, 'templates/index.json') } }),
                'force_ask',
                `${name} with Path to a merchant file`,
            );
            assert.equal(pre({ name, args: {} }), 'deny', `${name} without a target`);
        }
        const matcher = new RegExp(`^(?:${hooks.harness.PreToolUse[0].matcher})$`);
        for (const name of ['run_command', 'write_file', 'edit_file']) assert.match(name, matcher);
        // Antigravity runs hook commands from .agents/, so commands name the adapter relative to it.
        for (const event of ['SessionStart', 'PreInvocation', 'PreToolUse', 'Stop']) {
            const entries = hooks.harness[event].flatMap((entry) => entry.hooks || [entry]);
            for (const { command } of entries) assert.match(command, /^node gemini-hook\.mjs \w+$/, event);
        }
        assert.equal(pre({ name: 'run_command', args: { CommandLine: 'git status' } }), 'allow');
        assert.equal(pre({ name: 'view_file', args: { AbsolutePath: path.join(root, 'README.md') } }), 'allow');
        assert.equal(pre({ name: 'write_to_file', args: {} }), 'deny', 'matched tool without a target');
        assert.equal(pre({ name: 'run_command', args: {} }), 'deny', 'matched tool without a command');
        assert.equal(pre({ name: 'run_command', args: { CommandLine: '   ' } }), 'deny', 'blank command');
        assert.equal(runGemini('preToolUse', base, stateDir).decision, 'deny', 'no tool call');
        assert.equal(runGemini('preToolUse', null, stateDir).decision, 'deny', 'empty stdin');

        const started = runGemini('sessionStart', base, stateDir);
        assert.equal(typeof started.injectSteps[0].systemMessage.systemMessage, 'string');
        // PreInvocation: silent without a change, then one hint for a changed file.
        assert.deepEqual(runGemini('preInvocation', base, stateDir), {});
        fs.writeFileSync(path.join(root, 'sections/hint.liquid'), '<p>new</p>\n');
        const hinted = runGemini('preInvocation', base, stateDir);
        assert.match(hinted.injectSteps[0].systemMessage.systemMessage, /Route liquid matches sections\/hint\.liquid.*MCP: shopify-dev-mcp/);
        assert.deepEqual(runGemini('preInvocation', base, stateDir), {}, 'no repeat');
        fs.rmSync(path.join(root, 'sections/hint.liquid'));

        assert.equal(runGemini('stop', base, stateDir).decision, 'stop');
        fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div class="demo">v2</div>\n');
        const blocked = runGemini('stop', base, stateDir);
        assert.equal(blocked.decision, 'continue');
        assert.match(blocked.reason, /fidelity:/);
        assert.equal(runGemini('stop', base, stateDir).decision, 'stop', 'unchanged worktree does not loop');
        fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div class="demo">v3</div>\n');
        assert.equal(runGemini('stop', base, stateDir).decision, 'continue', 'a further edit is caught again');

        // Review 2 F5: continuationActive maps like stop_hook_active. A continued turn with only
        // a record failure stops; a further visual edit in it still continues.
        fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div class="demo">v1</div>\n');
        fs.writeFileSync(path.join(root, 'docs/agent/context.md'), '# Context\n\n## Batch Broken\n\nNo fields.\n');
        const continued = { ...base, continuationActive: true };
        assert.equal(runGemini('stop', continued, stateDir).decision, 'stop', 'record failure only');
        fs.writeFileSync(path.join(root, 'sections/demo.liquid'), '<div class="demo">v4</div>\n');
        assert.equal(runGemini('stop', continued, stateDir).decision, 'continue', 'gate failure in a continued turn');

        // A Stop that cannot run its checks continues the turn, but not a continued one.
        assert.equal(runGemini('stop', { conversationId: 'gem', workspacePaths: [] }, stateDir).decision, 'continue');
        assert.equal(
            runGemini('stop', { conversationId: 'gem', workspacePaths: [], continuationActive: true }, stateDir).decision,
            'stop',
        );
    } finally {
        removeRepo(root);
        removeRepo(stateDir);
    }
});

test('lint:records requires the report once a fidelity plan has execution entries', () => {
    const plan = (log, field = LOCKED(SPEC, '{}')) =>
        `# Context\n\nLast updated: ${DATE}\n\n## Batch T\n\n${PLAN_BODY}**Fidelity:** ${field}\n\n### Execution log\n\n${log}\n`;
    for (const [log, ok] of [
        ['Not started.', true],
        ['- Built the section.', false],
    ]) {
        const files = records();
        files[SPEC] = '{}';
        files['docs/agent/context.md'] = plan(log);
        const root = initRepo(files);
        try {
            const run = spawnSync(process.execPath, [RECORD_CHECK], {
                cwd: root,
                encoding: 'utf8',
                windowsHide: true,
            });
            assert.equal(run.status, ok ? 0 : 1, `${log}: ${run.stdout}`);
            if (!ok) assert.match(run.stdout, /has execution entries but no .*report\.json/);
        } finally {
            removeRepo(root);
        }
    }
    // FL1: a spec field needs a lock, and the spec must still match it.
    for (const [field, pattern] of [
        [`\`${SPEC}\``, /has no lock/],
        [LOCKED(SPEC, '{"loosened":true}'), /changed after the plan locked it/],
    ]) {
        const files = records();
        files[SPEC] = '{}';
        files['docs/agent/context.md'] = plan('Not started.', field);
        const root = initRepo(files);
        try {
            const run = spawnSync(process.execPath, [RECORD_CHECK], { cwd: root, encoding: 'utf8', windowsHide: true });
            assert.equal(run.status, 1, run.stdout);
            assert.match(run.stdout, pattern);
        } finally {
            removeRepo(root);
        }
    }
});

test('a Stop with readable input that cannot run its checks continues the turn once in Claude and Codex', () => {
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    try {
        for (const script of [HOOK, CODEX_HOOK]) {
            // Not a Git repository: the input is read, the check cannot run.
            const payload = { cwd: stateDir, session_id: 's' };
            const blocked = output(runAdapter(script, 'stop', payload, stateDir));
            assert.equal(blocked?.decision, 'block', path.basename(script));
            assert.match(blocked.reason, /not a git repository/i);
            // In a continued turn an error lets the turn stop, so it cannot loop.
            const continued = output(
                runAdapter(script, 'stop', { ...payload, stop_hook_active: true }, stateDir),
            );
            assert.equal(continued, null, path.basename(script));
        }
    } finally {
        removeRepo(stateDir);
    }
});

test('a Stop whose input cannot be read never blocks, in all three clients', () => {
    const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'harness-state-'));
    try {
        for (const [script, allowed] of [
            [HOOK, null],
            [CODEX_HOOK, null],
            [GEMINI_HOOK, { decision: 'stop' }],
        ]) {
            for (const [stdin, reason] of [
                ['{', /malformed stdin/],
                ['', /empty stdin/],
                ['[1]', /empty stdin/],
            ]) {
                // Twice in a row: a client that repeats the bad input must not loop.
                for (const attempt of [1, 2]) {
                    const label = `${path.basename(script)} ${JSON.stringify(stdin)} attempt ${attempt}`;
                    const result = runAdapter(script, 'stop', stdin, stateDir);
                    assert.deepEqual(output(result), allowed, label);
                    assert.match(result.stderr, reason, label);
                }
            }
        }
    } finally {
        removeRepo(stateDir);
    }
});
