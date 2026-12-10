import { define } from 'alpine-adapter';
import ShopifyHttp, { SectionRefresher } from 'https';

const CONTENT = '.product-recommendations__content';

define('productRecommendations', () => ({
    hasContent: false,
    controller: null,

    init() {
        this.designMode = 'designMode' in this.$el.dataset;
        this.hasContent = this.designMode || this.hasResults(this.$el);
        if (!this.hasResults(this.$el)) this.load();
    },

    hasResults(root) {
        return Number(root?.querySelector(CONTENT)?.dataset.count || 0) > 0;
    },

    async load() {
        const { url, productId, limit, intent, sectionId } = this.$el.dataset;
        if (!url || !productId || !sectionId) return;
        const controller = new AbortController();
        this.controller = controller;
        try {
            const response = await ShopifyHttp.request(url, {
                method: 'GET',
                params: { product_id: productId, limit, intent, section_id: sectionId },
                headers: { Accept: 'text/html' },
                signal: controller.signal,
            });
            const html = await response.text();
            if (controller.signal.aborted) return;
            const incoming = new DOMParser().parseFromString(html, 'text/html');
            if (!incoming.querySelector(`#shopify-section-${sectionId} ${CONTENT}`)) return;
            SectionRefresher.render(html, {
                [sectionId]: {
                    targetSelector: `#shopify-section-${sectionId}`,
                    innerSelectors: [CONTENT],
                },
            });
            this.hasContent = this.designMode || this.hasResults(this.$el);
        } catch (error) {
            if (!error?.isAbort && !controller.signal.aborted) this.hasContent = this.designMode;
        } finally {
            if (this.controller === controller) this.controller = null;
        }
    },

    destroy() {
        this.controller?.abort();
    },
}));
