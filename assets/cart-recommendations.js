import { define } from 'alpine-adapter';
import ShopifyHttp, { SectionRefresher } from 'https';

const CONTENT_SELECTOR = '.cart-recommendations__content';

/**
 * Cart recommendations: fetches Shopify `related` recommendations through the Section
 * Rendering API, seeded by the first cart line's product, or by the section's fallback
 * product when the cart is empty. Refetches only when the seed changes; the previous cards
 * stay until the new response arrives (user, 2026-12-03), and a response without the
 * section's content region hides the section instead of keeping stale cards.
 */
define('cartRecommendations', () => ({
    hasContent: false,
    seed: null,
    _controller: null,

    init() {
        const { dataset } = this.$el;
        this.url = dataset.url || '';
        this.limit = dataset.limit || '4';
        this.fallbackId = dataset.fallbackProductId || '';
        this.designMode = 'designMode' in dataset;
        this.sectionId = this.resolveSectionId();
        this.hasContent = this.designMode || this.hasResults(this.$el);
    },

    resolveSectionId() {
        const wrapper = this.$el.closest('[id^="shopify-section-"]');
        return wrapper ? wrapper.id.replace('shopify-section-', '') : '';
    },

    hasResults(root) {
        const content = root?.querySelector?.(CONTENT_SELECTOR);
        return Number(content?.dataset?.count || 0) > 0;
    },

    currentSeed() {
        const items = this.$store?.cart?.items;
        const first = Array.isArray(items) && items.length > 0 ? items[0] : null;
        if (first?.product_id) return String(first.product_id);
        return this.fallbackId ? String(this.fallbackId) : '';
    },

    syncSeed() {
        const next = this.currentSeed();
        if (next === this.seed) return;
        this.seed = next;

        if (!next) {
            this.abort();
            this.hasContent = this.designMode;
            return;
        }

        this.load(next);
    },

    async load(productId) {
        if (!this.url || !this.sectionId) {
            this.hasContent = this.designMode;
            return;
        }

        this.abort();
        const controller = new AbortController();
        this._controller = controller;

        try {
            const response = await ShopifyHttp.request(this.url, {
                method: 'GET',
                params: {
                    product_id: productId,
                    limit: this.limit,
                    intent: 'related',
                    section_id: this.sectionId,
                },
                headers: { Accept: 'text/html' },
                signal: controller.signal,
            });
            const html = await response.text();
            if (controller.signal.aborted || productId !== this.seed) return;

            const incoming = new DOMParser()
                .parseFromString(html, 'text/html')
                .querySelector(`#shopify-section-${this.sectionId} ${CONTENT_SELECTOR}`);
            if (!incoming) {
                this.hasContent = this.designMode;
                return;
            }

            SectionRefresher.render(html, {
                [this.sectionId]: {
                    targetSelector: `#shopify-section-${this.sectionId}`,
                    innerSelectors: [CONTENT_SELECTOR],
                },
            });
            this.hasContent = this.designMode || this.hasResults(this.$el);
        } catch (err) {
            if (err?.isAbort || controller.signal.aborted) return;
            this.hasContent = this.designMode;
        } finally {
            if (this._controller === controller) this._controller = null;
        }
    },

    abort() {
        this._controller?.abort();
        this._controller = null;
    },

    destroy() {
        this.abort();
    },
}));
