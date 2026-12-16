const { compact, splitNodes } = require('./css-syntax');

const OPERATORS = new Set(['+', '-', '*', '/']);

function matchesNamespace(name, patterns) {
    return patterns.some((pattern) => {
        const [prefix, suffix] = pattern.split('*');
        return (
            name.startsWith(prefix) &&
            name.endsWith(suffix) &&
            name.length > prefix.length + suffix.length
        );
    });
}

function withoutImportant(value) {
    const last = value.at(-1);
    if (
        value.at(-2)?.raw === '!' &&
        last.type === 'ident-token' &&
        last.value.toLowerCase() === 'important'
    ) {
        return value.slice(0, -2);
    }
    return value;
}

// Grouping and calc() preserve a term's role in a bounded preference.
function ungroup(parts) {
    while (parts.length === 1) {
        const [node] = parts;
        const calc = node.type === 'function-token' && node.value.toLowerCase() === 'calc';
        if (!node.closed || (node.type !== '(-token' && !calc)) break;
        parts = compact(node.children);
    }
    return parts;
}

// One instance per check and CSS file or Liquid stylesheet block. Include all conditional definitions.
function createValueCheck(
    declarations,
    { namespaces, multipliers = [], cqiMultipliers = [] },
    { spacing = false } = {},
) {
    const definitions = new Map();
    for (const { property, value } of declarations) {
        if (!property.startsWith('--')) continue;
        if (!definitions.has(property)) definitions.set(property, []);
        definitions.get(property).push(withoutImportant(value));
    }

    const resolved = new Map();
    function variableKind(name) {
        if (matchesNamespace(name, cqiMultipliers)) return 'cqiMultiplier';
        if (matchesNamespace(name, namespaces)) return 'length';
        if (matchesNamespace(name, multipliers)) return 'number';
        if (resolved.has(name)) return resolved.get(name);
        // A recursive lookup before resolution finishes is a cycle.
        resolved.set(name, null);
        const values = definitions.get(name);
        if (!values) return null;
        resolved.set(name, mergeKinds(values.map(valueKind)));
        return resolved.get(name);
    }

    // A shorthand can expand through several aliases. Keep its widest possible expansion
    // for the consuming property's limit, and keep multi-part values out of arithmetic.
    function componentCount(kind) {
        if (kind === 'length' || kind === 'keyword') return 1;
        return kind?.components ?? 0;
    }

    function valueKind(parts) {
        if (parts.length === 1) return termKind(parts[0]);
        if (!spacing || !parts.length || parts.length > 4) return null;
        let components = 0;
        for (const part of parts) {
            const count = componentCount(termKind(part));
            if (!count || components + count > 4) return null;
            components += count;
        }
        return { components };
    }

    function mergeKinds(kinds) {
        if (kinds.every((kind) => kind === kinds[0])) return kinds[0];
        if (!kinds.every(componentCount)) return null;
        const components = Math.max(...kinds.map(componentCount));
        return components === 1 ? 'keyword' : { components };
    }

    function expressionKind(parts) {
        if (parts.length % 2 === 0) return null;
        let kind = 'number';
        for (const [i, part] of parts.entries()) {
            if (i % 2) {
                if (part.type !== 'delim-token' || !OPERATORS.has(part.value)) return null;
                continue;
            }
            const term = termKind(part);
            if (term !== 'length' && term !== 'number') return null;
            if (term === 'length') kind = 'length';
        }
        return kind;
    }

    // Only the preferred branch of a bounded clamp admits container-relative terms.
    function isPreference(nodes) {
        const parts = ungroup(nodes);
        const [first] = parts;
        if (parts.length % 2 === 0) return false;
        if (
            parts.length === 1 &&
            first.closed &&
            first.type === 'function-token' &&
            ['min', 'max'].includes(first.value.toLowerCase())
        ) {
            return splitNodes(compact(first.children)).every(isPreference);
        }
        if (expressionKind(parts) === 'length') return true;

        let cqi;
        let hasCoefficient = false;
        function product(factors) {
            if (factors.length % 2 === 0) return false;
            for (const [i, node] of factors.entries()) {
                if (i % 2) {
                    if (node.raw !== '*') return false;
                    continue;
                }
                const nested = ungroup([node]);
                if (nested[0] !== node) {
                    if (!product(nested)) return false;
                } else if (node.type === 'dimension-token' && node.unit.toLowerCase() === 'cqi') {
                    if (cqi) return false;
                    cqi = node;
                } else if (node.type !== 'number-token') {
                    if (node.type !== 'function-token' || node.value.toLowerCase() !== 'var') {
                        return false;
                    }
                    const kind = termKind(node);
                    if (kind === 'cqiMultiplier' && !hasCoefficient) hasCoefficient = true;
                    else if (kind !== 'number') return false;
                }
            }
            return true;
        }
        return product(parts) && !!cqi && (!hasCoefficient || cqi.value === 1);
    }

    function termKind(node) {
        if (node.type === 'percentage-token') return 'length';
        if (node.type === 'dimension-token') {
            return node.unit.toLowerCase() === 'em' || (spacing && node.value === 0)
                ? 'length'
                : null;
        }
        if (node.type === 'number-token') return spacing && node.value === 0 ? 'length' : 'number';
        if (node.type === 'ident-token') {
            const keyword = node.value.toLowerCase();
            return keyword === 'inherit' || (spacing && keyword === 'auto') ? 'keyword' : null;
        }
        if (!node.closed) return null;
        const parts = compact(node.children);
        if (node.type === '(-token') return expressionKind(parts);
        if (node.type !== 'function-token') return null;
        const fn = node.value.toLowerCase();
        if (fn === 'calc') return expressionKind(parts);
        const args = splitNodes(parts);
        if (fn === 'var') {
            const [name] = args[0];
            if (args.length > 2 || args[0].length !== 1 || name.type !== 'ident-token') return null;
            const kind = variableKind(name.value);
            if (args.length === 1) return kind;
            const fallback = valueKind(args[1]);
            if (kind === 'cqiMultiplier' && fallback === 'number') return kind;
            return mergeKinds([kind, fallback]);
        }
        if (fn === 'min' || fn === 'max') {
            const kinds = args.map(expressionKind);
            return kinds.every((kind) => kind === kinds[0]) ? kinds[0] : null;
        }
        if (fn === 'clamp' && args.length === 3) {
            const [floor, preferred, cap] = args;
            if (expressionKind(floor) !== 'length' || expressionKind(cap) !== 'length') return null;
            return isPreference(preferred) ? 'length' : null;
        }
        return null;
    }

    return function isControlled(value, maxParts = 1) {
        const count = componentCount(valueKind(withoutImportant(value)));
        return count > 0 && count <= maxParts;
    };
}

module.exports = { createValueCheck };
