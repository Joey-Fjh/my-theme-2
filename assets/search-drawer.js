import { define } from 'alpine-adapter';
import ShopifyHttp, { SectionRefresher } from 'https';
import Utils from 'utils';

const SECTION = 'predictive-search';
const RESULTS = '[data-search-results]';
const RESPONSE = '[data-search-response]';

define('searchDrawer', () => ({
    query: '',
    resultsUrl: '',
    status: '',
    failed: false,
    _controller: null,
    _debouncedSearch: null,

    init() {
        this._input = this.$el.querySelector('input[type="search"]');
        this._results = this.$el.querySelector(RESULTS);
        this._endpoint = this.$el.dataset.predictiveSearchUrl;
        this._error = this.$el.dataset.searchError;
        this._debouncedSearch = Utils.debounce((term) => this.search(term), 500);
        this.$watch('isOpen', (open, wasOpen) => {
            if (open === wasOpen) return;
            if (open) this.onOpen();
            else this.cancel();
        });
        if (this.isOpen) this.onOpen();
    },

    get isOpen() {
        const dialog = this.$store.dialog;
        return dialog.active === 'search-drawer' && dialog.closing !== 'search-drawer';
    },

    get term() {
        return this.query.trim();
    },

    onOpen() {
        this._input.closest('.search-drawer__body').scrollTop = 0;
        this._input.focus();
        this.update(true);
    },

    clear() {
        this._input.value = '';
        this._input.focus();
        this.update();
    },

    cancel() {
        this._debouncedSearch.dispose();
        this._controller?.abort();
        this._controller = null;
    },

    update(immediate = false) {
        this.cancel();
        this.query = this._input.value;
        this.resultsUrl = '';
        this.status = '';
        this.failed = false;
        this._results.querySelector(RESPONSE).replaceChildren();
        if (!this.term) return;

        const form = this._input.form;
        const params = new URLSearchParams(new FormData(form));
        params.set('q', this.term);
        this.resultsUrl = `${form.action}?${params}`;
        if (immediate) this.search(this.term);
        else this._debouncedSearch(this.term);
    },

    async search(term) {
        const controller = new AbortController();
        this._controller = controller;
        try {
            const response = await ShopifyHttp.request(this._endpoint, {
                headers: { Accept: 'text/html' },
                params: {
                    q: term,
                    resources: {
                        type: 'product',
                        limit: 3,
                        options: { unavailable_products: 'last' },
                    },
                    section_id: SECTION,
                },
                signal: controller.signal,
            });
            const html = await response.text();
            if (controller.signal.aborted) return;

            SectionRefresher.render(html, {
                [SECTION]: { targetSelector: RESULTS, innerSelectors: [RESPONSE] },
            });
            const result = this._results.querySelector('[data-search-status]');
            if (!result) throw new Error('Missing predictive search response');
            this.status = result.dataset.searchStatus || result.textContent.trim();
        } catch {
            if (controller.signal.aborted) return;
            this.failed = true;
            this.status = this._error;
        } finally {
            if (this._controller === controller) this._controller = null;
        }
    },

    destroy() {
        this.cancel();
    },
}));
