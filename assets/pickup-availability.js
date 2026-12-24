import { define } from 'alpine-adapter';
import ThemeEvents from 'events';
import ShopifyHttp from 'https';

const CONTENT = '[data-pickup-availability-content]';

define('PickupAvailability', () => ({
    variantId: null,
    hasContent: false,
    failed: false,
    statusText: '',
    _controller: null,
    _eventScope: null,

    init() {
        this._root = this.$el;
        const { sectionId, variantId } = this._root.dataset;
        this.variantId = Number(variantId) || null;

        this._eventScope = ThemeEvents.createScope();
        this._eventScope.on(ThemeEvents.events.PRODUCT_VARIANT_CHANGED, (e) => {
            if (e.detail?.sectionId !== sectionId) return;
            const next = Number(e.detail.variant?.id) || null;
            if (next === this.variantId) return;
            this.variantId = next;
            this.load();
        });

        this.load();
    },

    retry() {
        this.load();
    },

    async load() {
        // Drop the previous variant's answer, both the one on screen and the one on its way.
        this._controller?.abort();
        this._controller = null;
        this.hasContent = false;
        this.failed = false;
        this.statusText = '';
        this._root.querySelector(CONTENT).replaceChildren();
        if (!this.variantId) return;

        const controller = new AbortController();
        this._controller = controller;
        this.statusText = this._root.dataset.loadingText || '';

        const rootUrl = (this._root.dataset.rootUrl || '/').replace(/\/?$/, '/');
        try {
            const response = await ShopifyHttp.request(
                `${rootUrl}variants/${this.variantId}/?section_id=pickup-availability`,
                { method: 'GET', headers: { Accept: 'text/html' }, signal: controller.signal },
            );
            const html = await response.text();
            if (this._controller !== controller) return;

            const content = new DOMParser()
                .parseFromString(html, 'text/html')
                .querySelector(CONTENT);
            if (!content) throw new Error('Pickup availability section missing');

            if (content.firstElementChild) {
                this._root
                    .querySelector(CONTENT)
                    .replaceChildren(...document.importNode(content, true).childNodes);
                this.hasContent = true;
            }
        } catch (_) {
            if (this._controller !== controller) return;
            this.failed = true;
        }
        this._controller = null;
        this.statusText = '';
    },

    destroy() {
        this._eventScope?.dispose();
        this._controller?.abort();
        this._controller = null;
    },
}));
