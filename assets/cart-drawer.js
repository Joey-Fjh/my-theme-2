import { define } from 'alpine-adapter';
import ShopifyHttp, { SectionRefresher } from 'https';

const CONTENT_SELECTOR = '[data-cart-drawer-content]';
const RECS_SELECTOR = '[data-cart-drawer-recs]';

define('cartDrawer', () => ({
    dialogId: 'cart-drawer',
    sectionId: '',
    recsUrl: '',
    statusUpdatedTemplate: '',
    statusRemovedText: '',
    refreshErrorText: '',
    busy: false,
    refreshFailed: false,
    errorMessage: '',
    statusMessage: '',
    hasRecs: false,
    recsSeed: '',
    _root: null,
    _lastFailedFocusKey: '',
    _openToken: 0,
    _refreshController: null,
    _recsController: null,

    init() {
        this._root = this.$el || null;
        const ds = this._root?.dataset || {};
        this.dialogId = ds.dialogId || 'cart-drawer';
        this.sectionId = ds.sectionId || '';
        this.recsUrl = ds.recsUrl || '';
        this.statusUpdatedTemplate = ds.statusUpdated || '';
        this.statusRemovedText = ds.statusRemoved || '';
        this.refreshErrorText = ds.refreshError || '';

        this.updateFreeShipping();

        if (this.currentSeed()) {
            this.syncRecommendations(false).catch(() => {});
        }

        this.$watch('isOpen', (open) => {
            if (open) {
                const token = this._openToken + 1;
                this._openToken = token;
                this._resetScroll();
                this.errorMessage = '';
                this.updateFreeShipping();
                this.busy = true;
                this.refreshDrawer({ openToken: token })
                    .then((ok) => {
                        if (this._openToken === token && ok) {
                            return this.syncRecommendations(false);
                        }
                    })
                    .catch(() => {});
            } else {
                this._openToken += 1;
                this._refreshController?.abort();
                this.busy = false;
            }
        });
    },

    _getScrollPanel() {
        return this._root?.closest?.('.ui-dialog__panel') || null;
    },

    _resetScroll() {
        const panel = this._getScrollPanel();
        if (panel) panel.scrollTop = 0;
    },

    _focusElement(el) {
        if (!(el instanceof HTMLElement) || el.disabled) return;
        el.focus({ preventScroll: true });
        const panel = this._getScrollPanel();
        if (!panel) return;
        const elRect = el.getBoundingClientRect();
        const panelRect = panel.getBoundingClientRect();
        if (elRect.top < panelRect.top || elRect.bottom > panelRect.bottom) {
            el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    },

    _handleRefreshFailure(focusKey = '') {
        const activeEl = document.activeElement;
        const willDisable = Boolean(
            activeEl &&
            activeEl.closest?.(
                '.cart-drawer__remove, .cart-drawer__stepper-btn, .cart-drawer__stepper-input, .cart-drawer__rec-add',
            ),
        );
        this._lastFailedFocusKey =
            focusKey ||
            activeEl?.closest?.('[data-focus-key]')?.dataset?.focusKey ||
            'cart-drawer-close';

        if (willDisable) {
            const closeBtn = this._root?.querySelector?.('.cart-drawer__close');
            if (closeBtn instanceof HTMLElement && !closeBtn.disabled) {
                this._focusElement(closeBtn);
            }
        }

        this.refreshFailed = true;
        this.busy = false;
        this.statusMessage = '';
        this.errorMessage = this.refreshErrorText || this.errorMessage;

        if (this.isOpen) {
            this.$nextTick(() => {
                window.requestAnimationFrame(() => {
                    if (!this.isOpen || !this.refreshFailed) return;
                    const link = this._root?.querySelector?.('[data-cart-drawer-recovery-link]');
                    const alertEl = this._root?.querySelector?.('[data-cart-drawer-error]');
                    if (link instanceof HTMLElement && getComputedStyle(link).display !== 'none') {
                        this._focusElement(link);
                    } else if (alertEl instanceof HTMLElement) {
                        this._focusElement(alertEl);
                    }
                });
            });
        }
    },

    get isOpen() {
        return Boolean(this.dialogId && this.$store?.dialog?.active === this.dialogId);
    },

    closeDrawer() {
        this.$store?.dialog?.close?.(this.dialogId);
    },

    currentSeed() {
        const items = this.$store?.cart?.items;
        if (Array.isArray(items) && items.length > 0 && items[0]?.product_id) {
            return String(items[0].product_id);
        }
        const host = this._root?.querySelector?.('[data-cart-drawer-first-product]');
        return host?.dataset?.cartDrawerFirstProduct || '';
    },

    async _fetchDrawerHtml() {
        if (!this.sectionId) return { status: 'error', html: null };

        this._refreshController?.abort();
        const controller = new AbortController();
        this._refreshController = controller;

        try {
            const response = await ShopifyHttp.request(window.location.href, {
                method: 'GET',
                params: { section_id: this.sectionId },
                headers: { Accept: 'text/html' },
                credentials: 'same-origin',
                signal: controller.signal,
            });
            const html = await response.text();
            if (controller.signal.aborted) return { status: 'abort', html: null };
            if (!html) return { status: 'error', html: null };
            return { status: 'ok', html };
        } catch (err) {
            if (err?.isAbort || controller.signal.aborted) {
                return { status: 'abort', html: null };
            }
            return { status: 'error', html: null };
        } finally {
            if (this._refreshController === controller) {
                this._refreshController = null;
            }
        }
    },

    async _fetchDrawerHtmlWithRetry() {
        const first = await this._fetchDrawerHtml();
        if (first.status !== 'error') return first;
        return this._fetchDrawerHtml();
    },

    formatCurrency(cents, currency) {
        const amount = Number(cents || 0) / 100;
        const locale = document.documentElement.lang || undefined;
        const isWhole = Math.abs(amount - Math.round(amount)) < 0.005;
        try {
            return new Intl.NumberFormat(locale, {
                style: 'currency',
                currency: currency || 'USD',
                currencyDisplay: 'narrowSymbol',
                minimumFractionDigits: isWhole ? 0 : 2,
                maximumFractionDigits: isWhole ? 0 : 2,
            }).format(amount);
        } catch (_) {
            return `${currency || ''} ${amount.toFixed(isWhole ? 0 : 2)}`.trim();
        }
    },

    updateFreeShipping() {
        const host = this._root?.querySelector?.('[data-cart-drawer-shipping]');
        if (!host) return;

        const thresholdBase = Number(host.dataset.threshold || 0);
        if (!Number.isFinite(thresholdBase) || thresholdBase <= 0) {
            host.hidden = true;
            return;
        }

        const shopCurrency = (host.dataset.shopCurrency || '').trim();
        const cartCurrency = (
            host.dataset.cartCurrency ||
            window.Shopify?.currency?.active ||
            shopCurrency
        ).trim();
        const rateRaw = Number(window.Shopify?.currency?.rate);
        const rate =
            shopCurrency && cartCurrency && shopCurrency !== cartCurrency
                ? Number.isFinite(rateRaw) && rateRaw > 0
                    ? rateRaw
                    : null
                : 1;

        if (rate === null) {
            host.hidden = true;
            return;
        }

        const thresholdCents = Math.round(thresholdBase * rate * 100);
        const cartTotalCents = Number(
            host.dataset.cartTotalCents ?? this.$store?.cart?.total_price ?? 0,
        );
        const remainingCents = Math.max(0, thresholdCents - cartTotalCents);
        const pct =
            thresholdCents > 0
                ? Math.min(100, Math.max(0, Math.round((cartTotalCents / thresholdCents) * 100)))
                : 100;

        const textEl = host.querySelector('[data-cart-drawer-shipping-text]');
        const fillEl = host.querySelector('[data-cart-drawer-progress-fill]');

        if (textEl) {
            if (remainingCents <= 0) {
                textEl.textContent = host.dataset.reachedText || '';
            } else {
                const formatted = this.formatCurrency(remainingCents, cartCurrency);
                textEl.textContent = (host.dataset.remainingTemplate || '').replace(
                    '__AMOUNT__',
                    formatted,
                );
            }
        }

        if (fillEl) {
            fillEl.style.setProperty('--cart-drawer-progress', `${pct}%`);
        }

        host.hidden = false;
    },

    _applyDrawerHtml(html, focusKey = '') {
        if (!html || !this.sectionId) return;

        const contentEl = this._root?.querySelector?.(CONTENT_SELECTOR);
        const activeEl = document.activeElement;
        const focusWasInsideContent = Boolean(
            contentEl && activeEl && contentEl.contains(activeEl),
        );
        const activeKey = focusWasInsideContent
            ? activeEl?.closest?.('[data-focus-key]')?.dataset?.focusKey || ''
            : '';
        const targetFocusKey = focusKey || activeKey || 'cart-drawer-close';

        SectionRefresher.render(
            { [this.sectionId]: html },
            {
                [this.sectionId]: {
                    targetSelector: `#shopify-section-${this.sectionId}`,
                    innerSelectors: [CONTENT_SELECTOR],
                },
            },
        );
        this.updateFreeShipping();

        const focusLostOutsideDrawer = Boolean(
            this.isOpen && this._root && !this._root.contains(document.activeElement),
        );
        if (this.isOpen && (focusKey || focusWasInsideContent || focusLostOutsideDrawer)) {
            this.$nextTick(() => this._restoreFocus(targetFocusKey));
        }
    },

    async refreshDrawer({ focusKey = '', openToken = null } = {}) {
        const wasFailed = this.refreshFailed;
        try {
            const res = await this._fetchDrawerHtmlWithRetry();
            if (openToken !== null && this._openToken !== openToken) {
                return false;
            }
            if (res.status === 'ok') {
                const recoveredFocusKey = wasFailed
                    ? focusKey || this._lastFailedFocusKey || 'cart-drawer-close'
                    : focusKey;
                this.refreshFailed = false;
                this._lastFailedFocusKey = '';
                if (wasFailed) this.errorMessage = '';
                if (openToken !== null) {
                    this.busy = false;
                }
                this._applyDrawerHtml(res.html, recoveredFocusKey);
                return true;
            }
            if (res.status === 'error') {
                this._handleRefreshFailure(focusKey);
            } else if (openToken !== null) {
                this.busy = false;
            }
            return false;
        } catch (_) {
            if (openToken !== null && this._openToken === openToken) {
                this.busy = false;
            }
            return false;
        }
    },

    _restoreFocus(focusKey) {
        if (!this._root || !this.isOpen) return;
        const target =
            (focusKey
                ? this._root.querySelector(`[data-focus-key="${CSS.escape(focusKey)}"]`)
                : null) || this._root.querySelector('.cart-drawer__close');
        if (target instanceof HTMLElement && !target.disabled) {
            this._focusElement(target);
            return;
        }
        const fallback = this._root.querySelector('.cart-drawer__close');
        if (fallback instanceof HTMLElement && !fallback.disabled) {
            this._focusElement(fallback);
        }
    },

    async syncRecommendations(force = false) {
        const seed = this.currentSeed();
        if (!seed || !this.recsUrl || !this.sectionId) {
            this.recsSeed = '';
            this.hasRecs = false;
            this._recsController?.abort();
            return;
        }

        if (!force && seed === this.recsSeed && this.hasRecs) return;
        this.recsSeed = seed;

        this._recsController?.abort();
        const controller = new AbortController();
        this._recsController = controller;

        try {
            const response = await ShopifyHttp.request(this.recsUrl, {
                method: 'GET',
                params: {
                    product_id: seed,
                    limit: '2',
                    intent: 'related',
                    section_id: this.sectionId,
                },
                headers: { Accept: 'text/html' },
                credentials: 'same-origin',
                signal: controller.signal,
            });
            const html = await response.text();
            if (controller.signal.aborted || seed !== this.recsSeed) return;

            const parsed = new DOMParser().parseFromString(html, 'text/html');
            const incoming = parsed.querySelector(
                `#shopify-section-${this.sectionId} ${RECS_SELECTOR}`,
            );
            const count = Number(incoming?.dataset?.count || 0);
            if (!incoming || count <= 0) {
                this.hasRecs = false;
                return;
            }

            SectionRefresher.render(
                { [this.sectionId]: html },
                {
                    [this.sectionId]: {
                        targetSelector: `#shopify-section-${this.sectionId}`,
                        innerSelectors: [RECS_SELECTOR],
                    },
                },
            );
            this.hasRecs = true;
        } catch (err) {
            if (err?.isAbort || controller.signal.aborted) return;
            this.hasRecs = false;
        } finally {
            if (this._recsController === controller) {
                this._recsController = null;
            }
        }
    },

    _announceUpdated(count) {
        if (!this.statusUpdatedTemplate) return;
        this.statusMessage = '';
        this.$nextTick(() => {
            this.statusMessage = this.statusUpdatedTemplate.replace('__COUNT__', String(count));
        });
    },

    _announceRemoved() {
        if (!this.statusRemovedText) return;
        this.statusMessage = '';
        this.$nextTick(() => {
            this.statusMessage = this.statusRemovedText;
        });
    },

    async changeLine(key, quantity, { focusKey = '', inputEl = null, previousQty = null } = {}) {
        const cart = this.$store?.cart;
        if (!cart || !key || this.busy || this.refreshFailed) return;

        const nextQty = Math.max(0, Math.floor(Number(quantity)));
        if (!Number.isFinite(nextQty)) {
            if (inputEl && previousQty !== null) inputEl.value = String(previousQty);
            return;
        }

        this.busy = true;
        this.errorMessage = '';

        try {
            const state = await cart.change(key, nextQty);
            const res = await this._fetchDrawerHtmlWithRetry();
            if (res.status === 'abort') {
                this.busy = false;
                return;
            }
            if (res.status === 'error') {
                this._handleRefreshFailure(focusKey);
                return;
            }
            this.refreshFailed = false;
            this._lastFailedFocusKey = '';
            this.busy = false;
            this._applyDrawerHtml(res.html, focusKey);
            this.syncRecommendations(false).catch(() => {});
            if (nextQty === 0) {
                this._announceRemoved();
            } else {
                this._announceUpdated(state?.item_count ?? cart.item_count);
            }
        } catch (err) {
            const errMsg = cart.messageFromError(err);
            await cart.fetchCart().catch(() => {});
            await cart.refreshRegisteredSections?.().catch(() => {});
            const res = await this._fetchDrawerHtmlWithRetry();
            if (res.status === 'ok') {
                this.refreshFailed = false;
                this._lastFailedFocusKey = '';
                this.busy = false;
                this._applyDrawerHtml(res.html, focusKey);
                this.syncRecommendations(false).catch(() => {});
                this.errorMessage = errMsg;
            } else if (res.status === 'error') {
                if (inputEl && previousQty !== null) {
                    inputEl.value = String(previousQty);
                }
                this._handleRefreshFailure(focusKey);
                this.errorMessage = errMsg;
            } else {
                this.busy = false;
                if (inputEl && previousQty !== null) {
                    inputEl.value = String(previousQty);
                }
                this.errorMessage = errMsg;
            }
        }
    },

    incrementLine(el) {
        if (!el) return;
        const key = el.dataset.lineKey;
        const current = Number(el.dataset.currentQuantity || 0);
        const step = Math.max(1, Number(el.dataset.step || 1));
        this.changeLine(key, current + step, { focusKey: el.dataset.focusKey || '' });
    },

    decrementLine(el) {
        if (!el) return;
        const key = el.dataset.lineKey;
        const current = Number(el.dataset.currentQuantity || 0);
        const step = Math.max(1, Number(el.dataset.step || 1));
        const next = Math.max(0, current - step);
        this.changeLine(key, next, { focusKey: el.dataset.focusKey || '' });
    },

    onQtyInputChange(el) {
        if (!el || this.busy || this.refreshFailed) return;
        const key = el.dataset.lineKey;
        const previousQty = Number(el.dataset.currentQuantity || 0);
        const trimmed = String(el.value ?? '').trim();
        if (el.validity?.badInput || trimmed === '' || !/^\d+$/.test(trimmed)) {
            el.value = String(previousQty);
            return;
        }
        const parsed = Number.parseInt(trimmed, 10);
        if (parsed === previousQty) {
            el.value = String(previousQty);
            return;
        }
        this.changeLine(key, parsed, {
            focusKey: el.dataset.focusKey || '',
            inputEl: el,
            previousQty,
        });
    },

    removeLine(el) {
        if (!el) return;
        const key = el.dataset.lineKey;
        this.changeLine(key, 0, { focusKey: 'cart-drawer-close' });
    },

    async addRecommendation(el) {
        const cart = this.$store?.cart;
        const variantId = Number(el?.dataset?.recVariantId || 0);
        if (!cart || !variantId || this.busy || this.refreshFailed) return;

        this.busy = true;
        this.errorMessage = '';

        try {
            await cart.add([{ id: variantId, quantity: 1 }]);
            const res = await this._fetchDrawerHtmlWithRetry();
            if (res.status === 'abort') {
                this.busy = false;
                return;
            }
            if (res.status === 'error') {
                this._handleRefreshFailure('cart-drawer-close');
                return;
            }
            this.refreshFailed = false;
            this._lastFailedFocusKey = '';
            this.busy = false;
            this._applyDrawerHtml(res.html, 'cart-drawer-close');
            this.syncRecommendations(true).catch(() => {});
            this._announceUpdated(cart.item_count);
        } catch (err) {
            const errMsg = cart.messageFromError(err);
            await cart.fetchCart().catch(() => {});
            await cart.refreshRegisteredSections?.().catch(() => {});
            const res = await this._fetchDrawerHtmlWithRetry();
            if (res.status === 'ok') {
                this.refreshFailed = false;
                this._lastFailedFocusKey = '';
                this.busy = false;
                this._applyDrawerHtml(res.html, 'cart-drawer-close');
                this.syncRecommendations(true).catch(() => {});
                this.errorMessage = errMsg;
            } else if (res.status === 'error') {
                this._handleRefreshFailure('cart-drawer-close');
                this.errorMessage = errMsg;
            } else {
                this.busy = false;
                this.errorMessage = errMsg;
            }
        }
    },

    destroy() {
        this._refreshController?.abort();
        this._recsController?.abort();
    },
}));
