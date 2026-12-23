import { define } from 'alpine-adapter';
import { useDisposable } from 'utils';
import Utils from 'utils';
import { ShopifyHttp, SectionRefresher } from 'https';

define('sectionPagination', () => ({
    ...useDisposable(),
    isLoading: false,
    sectionId: null,
    selectors: [],
    focusSelector: null,
    defaultSort: null,
    defaultType: null,
    abortController: null,
    _debouncedFetch: null,

    _hydrateFromDataset() {
        const ds = this.$el?.dataset;
        if (!ds) return;
        if (!this.sectionId && ds.paginationSectionId) {
            this.sectionId = ds.paginationSectionId;
        }
        if (this.selectors.length === 0 && ds.paginationSelectors) {
            try {
                const parsed = JSON.parse(ds.paginationSelectors);
                if (Array.isArray(parsed)) this.selectors = parsed;
            } catch (_) {}
        }
        if (!this.focusSelector && ds.paginationFocusSelector) {
            this.focusSelector = ds.paginationFocusSelector;
        }
        if (!this.defaultSort && ds.paginationDefaultSort) {
            this.defaultSort = ds.paginationDefaultSort;
        }
        if (!this.defaultType && ds.paginationDefaultType) {
            this.defaultType = ds.paginationDefaultType;
        }
    },

    init() {
        this._rootEl = this.$el;
        this._hydrateFromDataset();
        if (!this.sectionId) return;

        if (!window.history.state || !window.history.state.path) {
            window.history.replaceState({ path: window.location.href }, '', window.location.href);
        }

        if (Utils) {
            this._debouncedFetch = Utils.debounce((url) => this._executeFetch(url, true), 200);
        }
        if (this.on) {
            this.on(window, 'popstate', this.handlePopState.bind(this));
        }

        // A Back or Forward pressed before this component started changed the URL with no listener: bring the page to it.
        if (!this._stateMatchesLocation()) {
            this.isLoading = true;
            this._executeFetch(window.location.href, false);
        }
    },

    _stateMatchesLocation() {
        const root = this._rootEl;
        if (!root) return true;
        const relevant = (key) =>
            key === 'sort_by' || key === 'q' || key === 'type' || key.startsWith('filter.');
        const isDefaultParam = (key, value) =>
            (key === 'sort_by' && this.defaultSort && value === this.defaultSort) ||
            (key === 'type' && this.defaultType && value === this.defaultType);
        const params = new URL(window.location.href).searchParams;
        const urlPairs = [...params]
            .filter(([key, value]) => relevant(key) && !isDefaultParam(key, value))
            .map(([key, value]) => key + '=' + value)
            .sort();
        const form = root.querySelector('form[id$="-desktop"]');
        if (form) {
            const formPairs = [...new FormData(form)]
                .filter(
                    ([key, value]) =>
                        typeof value === 'string' &&
                        value.trim() !== '' &&
                        relevant(key) &&
                        !isDefaultParam(key, value),
                )
                .map(([key, value]) => key + '=' + value)
                .sort();
            return JSON.stringify(formPairs) === JSON.stringify(urlPairs);
        }
        const select = root.querySelector('select[name="sort_by"]');
        const urlSort = params.get('sort_by');
        return !(urlSort && select && select.value !== urlSort);
    },

    buildDomMap() {
        const ids = Array.isArray(this.sectionId) ? this.sectionId : [this.sectionId];
        const perSection =
            !Array.isArray(this.selectors) && this.selectors && typeof this.selectors === 'object';
        const map = {};
        for (const id of ids) {
            const config = {
                targetSelector: `#shopify-section-${id}`,
            };
            const sels = perSection ? this.selectors[id] : this.selectors;
            if (Array.isArray(sels) && sels.length > 0) {
                config.innerSelectors = sels;
            }
            map[id] = config;
        }
        return map;
    },

    _executeFetch(url, updateHistory) {
        const Http = ShopifyHttp;
        if (!Http || !SectionRefresher) return;

        if (this.abortController) this.abortController.abort();
        this.abortController = new AbortController();
        const activeController = this.abortController;
        // A drawer closing for this request must finish (and return focus to its opener) before the DOM is swapped.
        const dialogClosed = this._pendingClose || Promise.resolve(false);
        this._pendingClose = null;

        const ids = Array.isArray(this.sectionId) ? this.sectionId : [this.sectionId];
        const sep = url.includes('?') ? '&' : '?';
        const fetchUrl = url + sep + 'sections=' + ids.map(encodeURIComponent).join(',');

        Http.getJSON(fetchUrl, {
            signal: activeController.signal,
            // Observed on the dev storefront: this request answers 404 when Accept names JSON, and 200 with section JSON for `*/*`.
            headers: { Accept: '*/*' },
        })
            .then((data) => {
                const sections = data?.sections ?? data;
                // The Section Rendering API answers HTTP 200 with null for a section it cannot render.
                const rendered =
                    sections &&
                    typeof sections === 'object' &&
                    ids.every((id) => typeof sections[id] === 'string' && sections[id] !== '');
                if (!rendered) throw new Error('Section render missing');

                return dialogClosed.then((forced) => {
                    if (activeController.signal.aborted) return;

                    SectionRefresher.render(sections, this.buildDomMap());

                    if (updateHistory) {
                        window.history.pushState({ path: url }, '', url);
                    }

                    this._focusSummary(forced === true);
                });
            })
            .catch((err) => {
                if (err?.isAbort || err?.name === 'AbortError') return;
                // Keep page and URL in agreement: navigate to the target, or reload the restored URL on Back and Forward.
                if (updateHistory) window.location.href = url;
                else window.location.reload();
            })
            .finally(() => {
                if (this.abortController === activeController) {
                    this.isLoading = false;
                    this.abortController = null;
                }
            });
    },

    _focusSummary(force = false) {
        const root = this._rootEl || this.$el;
        if (!this.focusSelector || !root) return;
        const focusNow = () => {
            const focusTarget = root.querySelector(this.focusSelector);
            if (focusTarget && typeof focusTarget.focus === 'function') {
                focusTarget.focus();
            }
        };
        const openDialog = document.querySelector('dialog[data-dialog-root][open]');
        if (force) {
            // The drawer never closed within the safety timeout: refresh happened, so never leave focus on BODY.
            focusNow();
            if (document.activeElement === document.body) {
                openDialog?.querySelector('[tabindex="-1"]')?.focus();
            }
            // The opener was replaced by the refresh: once the slow drawer finally closes, land on the summary.
            openDialog?.addEventListener('close', () => queueMicrotask(focusNow), { once: true });
            return;
        }
        if (openDialog) {
            openDialog.addEventListener('close', () => queueMicrotask(focusNow), { once: true });
            return;
        }
        focusNow();
    },

    _closeContainingDialog(el) {
        const dialogRoot = el?.closest?.('dialog[data-dialog-root]');
        const dialogId = dialogRoot?.dataset?.dialogId;
        if (!dialogId || !dialogRoot.open) return Promise.resolve(false);
        return new Promise((resolve) => {
            // Wait for the dialog's own close event (its exit may be slow); the safety timeout only stops a hang.
            const safety = setTimeout(() => finish(true), 8000);
            function finish(forced) {
                clearTimeout(safety);
                dialogRoot.removeEventListener('close', onClose);
                resolve(forced);
            }
            function onClose() {
                finish(false);
            }
            dialogRoot.addEventListener('close', onClose, { once: true });
            this.$store?.dialog?.close(dialogId);
        });
    },

    loadUrl(url, { immediate = false } = {}) {
        if (!url || !this.sectionId) return;
        this.isLoading = true;
        if (immediate || !this._debouncedFetch) {
            if (this._debouncedFetch?.dispose) this._debouncedFetch.dispose();
            this._executeFetch(url, true);
        } else {
            this._debouncedFetch(url);
        }
    },

    onNavClick(event) {
        const link = event.target.closest('[data-pagination-nav] a');
        if (!link) return;
        event.preventDefault();
        this.loadUrl(link.href);
    },

    onFormChange(event) {
        const form = event.target.closest('form');
        if (!form) return;
        const targetUrl = new URL(
            form.getAttribute('action') || window.location.pathname,
            window.location.origin,
        );
        targetUrl.search = '';
        const formData = new FormData(form);
        for (const [key, value] of formData.entries()) {
            if (typeof value === 'string') {
                targetUrl.searchParams.append(key, value);
            }
        }
        this.loadUrl(targetUrl.toString());
    },

    onFilterSubmit(event) {
        const form = event.target.closest('form');
        if (!form) return;
        event.preventDefault();
        const targetUrl = new URL(
            form.getAttribute('action') || window.location.pathname,
            window.location.origin,
        );
        targetUrl.search = '';
        const formData = new FormData(form);
        for (const [key, value] of formData.entries()) {
            if (typeof value === 'string' && value.trim() !== '') {
                targetUrl.searchParams.append(key, value);
            }
        }
        this._pendingClose = this._closeContainingDialog(form);
        this.loadUrl(targetUrl.toString(), { immediate: true });
    },

    onFilterClear(event) {
        const link = event.target.closest('a[href]');
        if (!link) return;
        event.preventDefault();
        this._pendingClose = this._closeContainingDialog(link);
        this.loadUrl(link.href, { immediate: true });
    },

    openDialog(id) {
        if (id) {
            this.$store?.dialog?.open(id);
        }
    },

    handlePopState(event) {
        const path = event.state?.path || window.location.href;
        if (!path || !this.sectionId) return;
        if (this._debouncedFetch?.dispose) this._debouncedFetch.dispose();
        this.isLoading = true;
        this._executeFetch(path, false);
    },

    destroy() {
        if (this._debouncedFetch?.dispose) this._debouncedFetch.dispose();
        if (this.abortController) this.abortController.abort();
        if (this.dispose) this.dispose();
    },
}));
