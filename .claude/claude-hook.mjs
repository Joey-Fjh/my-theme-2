#!/usr/bin/env node
// Claude Code hook adapter: maps Claude Code hook events onto the harness core and the
// core's decisions onto Claude Code's hook output. No rule logic lives here.
// The write and command guards fail open: an error exits 0 without output, so the tool call goes
// ahead. A Stop with readable input whose checks fail to run blocks once, and not again in the
// turn it continued; a Stop whose input cannot be read never blocks (see runHook in core.mjs).
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
    cap,
    checkShell,
    checkSubagent,
    checkWrite,
    planContext,
    resolveRoot,
    routeHints,
    runHook,
    stopCheck,
    worktreeHints,
} from '../.agents/tools/harness/core.mjs';

const FILE_TOOLS = new Set(['Edit', 'Write', 'NotebookEdit']);
const SHELL_TOOLS = new Set(['Bash', 'PowerShell']);

function root(input) {
    return resolveRoot(input.cwd || process.env.CLAUDE_PROJECT_DIR);
}

function filePath(toolInput) {
    return toolInput?.file_path || toolInput?.notebook_path || toolInput?.path || '';
}

function added(toolInput) {
    return [toolInput?.new_string, toolInput?.content, toolInput?.new_source]
        .filter(Boolean)
        .join('\n');
}

function context(eventName, text) {
    if (!text) return null;
    return { hookSpecificOutput: { hookEventName: eventName, additionalContext: text } };
}

function permission({ decision, reason }) {
    if (decision === 'allow') return null;
    return {
        hookSpecificOutput: {
            hookEventName: 'PreToolUse',
            permissionDecision: decision,
            permissionDecisionReason: reason,
        },
    };
}

function pre(input) {
    const tool = input.tool_name || '';
    if (tool === 'Agent') return permission(checkSubagent());
    if (FILE_TOOLS.has(tool)) return permission(checkWrite(root(input), [filePath(input.tool_input)]));
    if (SHELL_TOOLS.has(tool)) {
        return permission(checkShell(root(input), input.tool_input?.command || ''));
    }
    return null;
}

function post(input) {
    if (SHELL_TOOLS.has(input.tool_name || '')) {
        return context('PostToolUse', worktreeHints(root(input), input.session_id));
    }
    if (!FILE_TOOLS.has(input.tool_name || '')) return null;
    const edit = { path: filePath(input.tool_input), added: added(input.tool_input) };
    return context('PostToolUse', routeHints(root(input), input.session_id, [edit]));
}

function stop(input) {
    const continued = Boolean(input.stop_hook_active);
    const result = stopCheck(root(input), input.session_id, { continued });
    if (!result) return null;
    // The core decides what blocks (`blocking`); this maps it to Claude's output. In a
    // continued turn with nothing blocking, the summary goes to stderr only.
    if (continued && result.blocking.length === 0) {
        if (result.report) console.error(`harness: ${result.report.replace(/\n/g, ' | ')}`.slice(0, 500));
        return null;
    }
    // The notice reaches the user through systemMessage, which costs no model turn.
    const output = {};
    if (result.blocking.length > 0) {
        output.decision = 'block';
        output.reason = cap(result.blocking.join('\n'));
    }
    if (result.notice) output.systemMessage = `harness: ${result.notice}`;
    return Object.keys(output).length ? output : null;
}

const handlers = {
    prompt: (input) => context('UserPromptSubmit', planContext(root(input), input.session_id)),
    pre,
    post,
    stop,
};

const invoked =
    process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (invoked) {
    runHook({
        label: 'harness',
        handlers,
        stop: {
            event: 'stop',
            continued: (input) => Boolean(input.stop_hook_active),
            block: (reason) => ({ decision: 'block', reason }),
        },
    });
}
