#!/usr/bin/env node
// Gemini (Antigravity) hook adapter: maps Antigravity hook events onto the harness core and
// the core's decisions onto Antigravity's hook output. No rule logic lives here.
// Antigravity reads workspace hooks from .agents/hooks.json (antigravity.google/docs/hooks),
// so this adapter lives in .agents/ rather than a client folder. Payloads arrive on stdin as
// JSON with `conversationId`, `workspacePaths`, and per event `toolCall { name, args }` or
// Stop fields. PreToolUse fails closed (errors answer deny); a PreToolUse reply must name a
// decision explicitly, so the adapter always prints one. Stop continues the turn with
// {"decision":"continue","reason"}; any other decision lets it stop. Its `continuationActive`
// field maps like the other clients' stop_hook_active (see stop below).
// Antigravity runs workspace hook commands with .agents/ (the folder holding hooks.json) as the
// working directory (observed 2026-12-01, Windows), so hooks.json calls `node gemini-hook.mjs`.
// The repository root comes from the payload, never from the working directory.
// Tool names observed in that session: `write_file` and `edit_file` with a `Path` argument;
// the documented `write_to_file` family stays covered as well.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
    cap,
    checkShell,
    checkWrite,
    planContext,
    requireRoot,
    runHook,
    stopCheck,
    worktreeHints,
} from './tools/harness/core.mjs';

const FILE_TOOLS = new Set([
    'write_file',
    'edit_file',
    'write_to_file',
    'replace_file_content',
    'multi_replace_file_content',
]);
const SHELL_TOOLS = new Set(['run_command']);
const FILE_ARGS = ['Path', 'TargetFile', 'targetFile', 'AbsolutePath', 'FilePath', 'file_path', 'path'];
const COMMAND_ARGS = ['CommandLine', 'commandLine', 'Command', 'command'];

function root(input) {
    const paths = Array.isArray(input.workspacePaths) ? input.workspacePaths : [];
    return requireRoot(paths[0]);
}

function firstArg(args, names) {
    for (const name of names) {
        if (typeof args?.[name] === 'string' && args[name]) return args[name];
    }
    return '';
}

function decision({ decision: value, reason }) {
    if (value === 'deny') return { decision: 'deny', reason };
    if (value === 'ask') return { decision: 'force_ask', reason };
    return { decision: 'allow' };
}

// Fail closed on a payload the guard cannot read: no tool name, or a matched tool without the
// argument the guard needs.
function pre(input) {
    const tool = input.toolCall?.name;
    if (typeof tool !== 'string' || !tool) return { decision: 'deny', reason: 'harness: tool call has no name' };
    const args = input.toolCall.args || {};
    if (FILE_TOOLS.has(tool)) {
        const target = firstArg(args, FILE_ARGS);
        if (!target) return { decision: 'deny', reason: `harness: ${tool} has no target file argument` };
        return decision(checkWrite(root(input), [target]));
    }
    if (SHELL_TOOLS.has(tool)) {
        const command = firstArg(args, COMMAND_ARGS);
        if (!command.trim()) return { decision: 'deny', reason: `harness: ${tool} has no command argument` };
        return decision(checkShell(root(input), command));
    }
    return { decision: 'allow' };
}

function sessionStart(input) {
    const text = planContext(root(input), input.conversationId);
    // Each step follows the PreInvocation schema: systemMessage is an object with its own string.
    return text ? { injectSteps: [{ systemMessage: { systemMessage: text } }] } : {};
}

// `continuationActive` is Antigravity's spelling of a turn a Stop hook already continued; the
// core decides what blocks (`blocking`), and this maps it to Antigravity's output.
function stop(input) {
    const result = stopCheck(root(input), input.conversationId, { continued: Boolean(input.continuationActive) });
    const blocking = result?.blocking || [];
    if (blocking.length > 0) {
        return { decision: 'continue', reason: cap(blocking.join('\n')) };
    }
    if (result?.report) console.error(`harness: ${result.report.replace(/\n/g, ' | ')}`.slice(0, 500));
    return { decision: 'stop' };
}

// Before each model call: the plan pointer if SessionStart did not give it, and hints for files
// changed since the last call. Injected steps stay in the history, so nothing new injects nothing.
function preInvocation(input) {
    const text = [
        planContext(root(input), input.conversationId),
        worktreeHints(root(input), input.conversationId),
    ]
        .filter(Boolean)
        .join('\n');
    return text ? { injectSteps: [{ systemMessage: { systemMessage: text } }] } : {};
}

// PostToolUse is not registered in hooks.json: its output can only replace the tool's result,
// so the route hints go through PreInvocation (antigravity.google/docs/hooks).
export const handlers = {
    sessionStart,
    preInvocation,
    preToolUse: pre,
    stop,
};

const invoked =
    process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (invoked) {
    runHook({
        label: 'harness',
        handlers,
        guardEvents: new Set(['preToolUse']),
        denyOutput: (reason) => ({ decision: 'deny', reason }),
        stop: {
            event: 'stop',
            continued: (input) => Boolean(input.continuationActive),
            block: (reason) => ({ decision: 'continue', reason }),
            allow: () => ({ decision: 'stop' }),
        },
    });
}
