import { define } from 'alpine-adapter';
import ThemeEvents from 'events';

/** Keeps the installments banner on the selected variant; Shopify's banner listens for `change`. */
define('PaymentTerms', () => ({
    _eventScope: null,

    init() {
        const root = this.$el;
        const input = root.querySelector('input[name="id"]');

        this._eventScope = ThemeEvents.createScope();
        this._eventScope.on(ThemeEvents.events.PRODUCT_VARIANT_CHANGED, (e) => {
            if (e.detail?.sectionId !== root.dataset.sectionId) return;
            const next = e.detail.variant?.id ? String(e.detail.variant.id) : '';
            root.hidden = !next;
            if (!next || input.value === next) return;
            input.value = next;
            input.dispatchEvent(new Event('change', { bubbles: true }));
        });
    },

    destroy() {
        this._eventScope?.dispose();
    },
}));
