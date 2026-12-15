import { define, store } from 'alpine-adapter';

const FOCUSABLE_SELECTOR = [
    'a[href]',
    'area[href]',
    'button:not(:disabled)',
    'input:not(:disabled):not([type="hidden"])',
    'select:not(:disabled)',
    'textarea:not(:disabled)',
    'details > summary:first-of-type',
    'iframe',
    'audio[controls]',
    'video[controls]',
    '[contenteditable]:not([contenteditable="false"])',
    '[tabindex]:not([tabindex="-1"])',
].join(', ');

const EXIT_FALLBACK_BUFFER_MS = 80;

let scrollLockCount = 0;
let scrollLockSnapshot = null;

function lockPageScroll() {
    scrollLockCount += 1;
    if (scrollLockCount > 1) return;

    const widthBefore = document.documentElement.clientWidth;
    scrollLockSnapshot = {
        htmlOverflow: document.documentElement.style.overflow,
        bodyOverflow: document.body.style.overflow,
        bodyPaddingRight: document.body.style.paddingRight,
    };

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const widthDelta = document.documentElement.clientWidth - widthBefore;
    if (widthDelta > 0) {
        const currentPadding = Number.parseFloat(getComputedStyle(document.body).paddingRight) || 0;
        document.body.style.paddingRight = `${currentPadding + widthDelta}px`;
    }
}

function unlockPageScroll() {
    if (scrollLockCount <= 0) return;

    scrollLockCount -= 1;
    if (scrollLockCount > 0 || !scrollLockSnapshot) return;

    document.documentElement.style.overflow = scrollLockSnapshot.htmlOverflow;
    document.body.style.overflow = scrollLockSnapshot.bodyOverflow;
    document.body.style.paddingRight = scrollLockSnapshot.bodyPaddingRight;
    scrollLockSnapshot = null;
}

function readDurationMs(tokenName, fallbackMs) {
    const raw = getComputedStyle(document.documentElement).getPropertyValue(tokenName).trim();
    if (!raw) return fallbackMs;
    if (raw.endsWith('ms')) return Number.parseFloat(raw) || fallbackMs;
    if (raw.endsWith('s')) return (Number.parseFloat(raw) || fallbackMs / 1000) * 1000;
    const parsed = Number.parseFloat(raw);
    return Number.isFinite(parsed) ? parsed : fallbackMs;
}

function isHiddenByClosedDetails(el) {
    let parent = el.parentElement;
    let child = el;
    while (parent && parent !== document.body) {
        if (parent.tagName === 'DETAILS' && !parent.open) {
            const firstSummary = parent.querySelector(':scope > summary:first-of-type');
            if (!firstSummary || !firstSummary.contains(child)) {
                return true;
            }
        }
        child = parent;
        parent = parent.parentElement;
    }
    return false;
}

function isElementVisible(el) {
    if (!el || !el.isConnected) return false;
    if (isHiddenByClosedDetails(el)) return false;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    let ancestor = el.parentElement;
    while (ancestor && ancestor !== document.body) {
        const ancestorStyle = getComputedStyle(ancestor);
        if (ancestorStyle.display === 'none' || ancestorStyle.visibility === 'hidden') {
            return false;
        }
        ancestor = ancestor.parentElement;
    }
    return true;
}

function isFocusable(el) {
    if (!el || !el.isConnected) return false;
    if (el.matches(':disabled')) return false;
    if (el.closest('[inert]')) return false;
    const tabindex = el.getAttribute('tabindex');
    if (tabindex !== null && Number.parseInt(tabindex, 10) < 0) return false;
    return isElementVisible(el);
}

function getFocusableElements(container) {
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isFocusable);
}

function focusFirstAvailable(candidates, fallback, options = {}) {
    for (const candidate of candidates) {
        candidate.focus(options);
        if (document.activeElement === candidate) return true;
    }
    if (fallback && typeof fallback.focus === 'function') {
        fallback.focus(options);
    }
    return false;
}

function normalizeDialogId(id) {
    if (typeof id !== 'string' || !id.trim()) return '';
    return id.trim();
}

function getDialogRoot(id) {
    const cleanId = normalizeDialogId(id);
    if (!cleanId) return null;
    return document.querySelector(
        `dialog[data-dialog-root][data-dialog-id="${CSS.escape(cleanId)}"]`,
    );
}

function cancelLevelOpen(level) {
    if (!level) return;
    level.openToken = (level.openToken || 0) + 1;
    if (level.openRafId) {
        window.cancelAnimationFrame(level.openRafId);
        level.openRafId = null;
    }
}

function cancelLevelExit(level) {
    if (!level) return;
    if (level.exitTimer) {
        window.clearTimeout(level.exitTimer);
        level.exitTimer = null;
    }
    if (level.exitCleanup) {
        level.exitCleanup();
        level.exitCleanup = null;
    }
}

function cancelLevelTimers(level) {
    cancelLevelOpen(level);
    cancelLevelExit(level);
}

/**
 * Global native `<dialog>` layer store (modal and drawer shells).
 * Opens shells via `showModal()` so the browser owns top-layer stacking,
 * inert background containment, and native Tab order; manages the LIFO stack,
 * CSS enter/exit transitions, focus return, and reference-counted scroll lock.
 */
export function createDialogStore() {
    return {
        active: null,
        closing: null,
        _levels: [],
        _scrollLockHeld: false,

        _syncActive() {
            const top = this._topLevel();
            this.active = top ? top.id : null;
            this.closing = top && top.state === 'closing' ? top.id : null;
        },

        _topLevel() {
            return this._levels[this._levels.length - 1] || null;
        },

        _findIndex(id) {
            const cleanId = normalizeDialogId(id);
            if (!cleanId) return -1;
            return this._levels.findIndex((level) => level.id === cleanId);
        },

        _ensureScrollLock() {
            if (this._levels.length > 0 && !this._scrollLockHeld) {
                lockPageScroll();
                this._scrollLockHeld = true;
            }
        },

        _releaseScrollLock() {
            if (this._levels.length === 0 && this._scrollLockHeld) {
                unlockPageScroll();
                this._scrollLockHeld = false;
            }
        },

        isOpen(id) {
            const idx = this._findIndex(id);
            if (idx === -1) return false;
            const state = this._levels[idx].state;
            return state === 'opening' || state === 'open';
        },

        openerFor(id) {
            return this._levels[this._findIndex(id)]?.returnFocusTo ?? null;
        },

        dialogState(id) {
            const idx = this._findIndex(id);
            if (idx === -1) return '';
            const state = this._levels[idx].state;
            return state === 'open' || state === 'closing' ? state : '';
        },

        openFromLink(id, event, opener) {
            if (
                !event ||
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }
            const cleanId = normalizeDialogId(id);
            if (!cleanId || !getDialogRoot(cleanId)) return;
            event.preventDefault();
            this.open(cleanId, { opener });
        },

        open(id, { opener = null } = {}) {
            const cleanId = normalizeDialogId(id);
            if (!cleanId) return;

            const dialog = getDialogRoot(cleanId);
            if (!dialog) return;

            const existingIndex = this._findIndex(cleanId);
            if (
                existingIndex !== -1 &&
                existingIndex === this._levels.length - 1 &&
                this._levels[existingIndex].state !== 'closing'
            ) {
                return;
            }

            const trigger = opener && opener.isConnected ? opener : document.activeElement;
            let level;
            let wasClosing = false;
            const wasAlreadyTop = existingIndex === this._levels.length - 1;

            if (existingIndex !== -1) {
                const [existing] = this._levels.splice(existingIndex, 1);
                wasClosing = existing.state === 'closing';
                if (wasClosing && trigger?.hasAttribute('data-dialog-update-opener')) {
                    existing.returnFocusTo = trigger;
                }
                cancelLevelTimers(existing);
                existing.state = wasClosing ? 'open' : 'opening';
                level = existing;
                this._levels.push(level);
            } else {
                level = {
                    id: cleanId,
                    returnFocusTo: trigger,
                    state: 'opening',
                    openToken: 0,
                    openRafId: null,
                    exitTimer: null,
                    exitCleanup: null,
                };
                this._levels.push(level);
            }

            const reactiveLevel = this._levels[this._levels.length - 1];
            this._syncActive();
            this._ensureScrollLock();

            if (!dialog.open) {
                dialog.showModal();
            } else if (!wasAlreadyTop || !dialog.matches(':modal')) {
                dialog.close();
                dialog.showModal();
            }

            const token = (reactiveLevel.openToken || 0) + 1;
            reactiveLevel.openToken = token;

            if (wasClosing) {
                reactiveLevel.openRafId = window.requestAnimationFrame(() => {
                    reactiveLevel.openRafId = null;
                    if (reactiveLevel.openToken !== token || !this.isOpen(cleanId)) return;
                    if (this._topLevel()?.id === cleanId) {
                        this._ensureFocusInsidePanel();
                    }
                });
                return;
            }

            const enterWhenVisible = (attempts = 0) => {
                reactiveLevel.openRafId = null;
                if (reactiveLevel.openToken !== token) return;
                if (!this.isOpen(cleanId)) return;

                const panel = this._getPanel(cleanId);
                const rect = panel ? panel.getBoundingClientRect() : null;
                if (panel && rect && rect.width > 0 && rect.height > 0) {
                    // Force a layout read so the browser commits the initial closed state before transitioning.
                    void panel.offsetWidth;
                    reactiveLevel.state = 'open';
                    this._syncActive();
                    if (this._topLevel()?.id === cleanId) {
                        this._ensureFocusInsidePanel();
                    }
                    return;
                }

                if (attempts < 10) {
                    reactiveLevel.openRafId = window.requestAnimationFrame(() =>
                        enterWhenVisible(attempts + 1),
                    );
                }
            };
            reactiveLevel.openRafId = window.requestAnimationFrame(() => enterWhenVisible(0));
        },

        close(id) {
            const top = this._topLevel();
            if (!top || top.state === 'closing') return;

            const cleanId = normalizeDialogId(id);
            if (cleanId && top.id !== cleanId) return;

            const wasOpening = top.state === 'opening';
            cancelLevelOpen(top);

            const finish = () => {
                cancelLevelTimers(top);
                const idx = this._findIndex(top.id);
                if (idx === -1) return;

                const wasTop = idx === this._levels.length - 1;
                const returnTo = top.returnFocusTo;
                this._levels.splice(idx, 1);
                this._syncActive();

                const dialog = getDialogRoot(top.id);
                if (dialog && dialog.open) {
                    dialog.close();
                }

                if (this._levels.length === 0) {
                    this._releaseScrollLock();
                    this._restoreFocus(returnTo);
                } else if (wasTop) {
                    this._restoreFocusWithinTop(returnTo);
                }
            };

            const panel = this._getPanel(top.id);
            if (wasOpening || !panel) {
                finish();
                return;
            }

            top.state = 'closing';
            this._syncActive();

            const durationMs = readDurationMs('--motion-duration-fast', 250);
            let settled = false;
            const settle = () => {
                if (settled) return;
                settled = true;
                finish();
            };

            const onTransitionEnd = (e) => {
                if (e.target !== panel) return;
                if (e.propertyName !== 'transform' && e.propertyName !== 'opacity') return;
                settle();
            };

            panel.addEventListener('transitionend', onTransitionEnd);
            top.exitCleanup = () => panel.removeEventListener('transitionend', onTransitionEnd);
            top.exitTimer = window.setTimeout(settle, durationMs + EXIT_FALLBACK_BUFFER_MS);
        },

        teardown(id, el = null) {
            const dialog = el || getDialogRoot(id);
            if (dialog && dialog.open && typeof dialog.close === 'function') {
                dialog.close();
            }

            const idx = this._findIndex(id);
            if (idx === -1) return;

            const wasTop = idx === this._levels.length - 1;
            const [removed] = this._levels.splice(idx, 1);
            cancelLevelTimers(removed);
            this._syncActive();

            if (this._levels.length === 0) {
                this._releaseScrollLock();
            } else if (wasTop) {
                const newTop = this._topLevel();
                if (newTop && newTop.state === 'open') {
                    this._ensureFocusInsidePanel();
                }
            }
        },

        _getPanel(id) {
            const root = getDialogRoot(id);
            if (!root) return null;
            return root.querySelector('[data-dialog-panel]');
        },

        _getActivePanel() {
            const top = this._topLevel();
            if (!top) return null;
            return this._getPanel(top.id);
        },

        _ensureFocusInsidePanel() {
            const panel = this._getActivePanel();
            if (!panel) return;

            if (panel.contains(document.activeElement) && document.activeElement !== panel) return;

            const candidates = getFocusableElements(panel);
            const first = candidates[0];
            if (first && first.tagName === 'INPUT' && first.type === 'radio' && first.name) {
                const scope = first.form || panel;
                const checked = candidates.find(
                    (el) =>
                        el.tagName === 'INPUT' &&
                        el.type === 'radio' &&
                        el.name === first.name &&
                        (el.form || panel) === scope &&
                        el.checked,
                );
                if (checked) {
                    checked.focus({ preventScroll: true });
                    if (document.activeElement === checked) return;
                }
            }
            focusFirstAvailable(candidates, panel, { preventScroll: true });
        },

        _restoreFocusWithinTop(returnTo) {
            const panel = this._getActivePanel();
            if (
                panel &&
                returnTo &&
                returnTo.isConnected &&
                panel.contains(returnTo) &&
                typeof returnTo.focus === 'function' &&
                isFocusable(returnTo)
            ) {
                returnTo.focus({ preventScroll: true });
                if (document.activeElement === returnTo) return;
            }

            this._ensureFocusInsidePanel();
        },

        _restoreFocus(returnTo) {
            if (
                returnTo &&
                returnTo.isConnected &&
                typeof returnTo.focus === 'function' &&
                isElementVisible(returnTo)
            ) {
                returnTo.focus({ preventScroll: true });
            }
        },
    };
}

store('dialog', createDialogStore());

define('dialog', () => ({
    dialogId: '',

    init() {
        this.dialogId = normalizeDialogId(this.$el?.dataset?.dialogId);
    },

    destroy() {
        if (this.dialogId) {
            this.$store.dialog?.teardown(this.dialogId, this.$el);
        }
    },

    dialogState() {
        return this.$store.dialog?.dialogState(this.dialogId) || '';
    },

    closeThis() {
        this.$store.dialog?.close(this.dialogId);
    },

    onCancel(event) {
        if (event && typeof event.preventDefault === 'function') {
            event.preventDefault();
        }
        this.$store.dialog?.close(this.dialogId);
    },
}));

define('dialogTrigger', () => ({
    dialogTarget: '',

    init() {
        this.dialogTarget = normalizeDialogId(this.$el?.dataset?.dialogTarget);
    },

    onTriggerClick(event) {
        if (
            !event ||
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }
        if (!this.dialogTarget || !getDialogRoot(this.dialogTarget)) return;
        const dialogStore = this.$store?.dialog;
        if (!dialogStore || typeof dialogStore.open !== 'function') return;
        event.preventDefault();
        dialogStore.open(this.dialogTarget, { opener: this.$el });
    },
}));
