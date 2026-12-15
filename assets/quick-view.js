import { define } from 'alpine-adapter';
import ThemeEvents from 'events';
import ShopifyHttp, { SectionRefresher } from 'https';

const SECTION = 'quick-view';

define('quickView', () => ({
    title: '',
    url: '',
    loading: true,
    failed: false,
    _controller: null,

    init() {
        this._slot = this.$el.querySelector('#shopify-section-quick-view');
        this.$watch('phase', (phase, previous) => {
            if (phase !== previous) this.sync(phase);
        });
        if (this.phase === 'open') this.sync('open');
    },

    get phase() {
        const dialog = this.$store.dialog;
        return dialog.isOpen(SECTION) ? 'open' : dialog.dialogState(SECTION);
    },

    sync(phase) {
        this._controller?.abort();
        if (phase === 'closing') return;
        // Keep the outgoing content in place until the shared exit has finished.
        if (this._slot.hasChildNodes()) {
            SectionRefresher.replaceRegion(this._slot, () => this._slot.replaceChildren());
        }
        this.loading = true;
        this.failed = false;
        if (phase !== 'open') return;
        const opener = this.$store.dialog.openerFor(SECTION);
        this.title = opener.dataset.productTitle;
        this.url = opener.href;
        this.$el.closest('[data-dialog-panel]').scrollTop = 0;
        this.$el.querySelector('.quick-view__close').focus({ preventScroll: true });
        this.load();
    },

    async load() {
        const controller = new AbortController();
        this._controller = controller;
        try {
            const response = await ShopifyHttp.request(this.url, {
                headers: { Accept: 'text/html' },
                params: { section_id: SECTION },
                signal: controller.signal,
            });
            const html = await response.text();
            if (controller.signal.aborted) return;
            SectionRefresher.render(html, { [SECTION]: {} });
            const heading = this._slot.querySelector('.quick-view__title');
            if (!heading) throw new Error('Missing quick view content');
            this.title = heading.textContent.trim();
        } catch {
            if (controller.signal.aborted) return;
            SectionRefresher.replaceRegion(this._slot, () => this._slot.replaceChildren());
            this.failed = true;
        } finally {
            if (!controller.signal.aborted) {
                this.loading = false;
                this._controller = null;
            }
        }
    },

    destroy() {
        this._controller?.abort();
    },
}));

define('quickViewContent', () => ({
    current: 0,
    tab: 0,

    init() {
        this._thumbs = Array.from(this.$el.querySelectorAll('[data-image-id]'));
        this._scope = ThemeEvents.createScope();
        this._scope.on(ThemeEvents.events.PRODUCT_VARIANT_CHANGED, ({ detail }) => {
            if (detail.sectionId !== SECTION) return;
            const imageId = detail.variant?.featured_image?.id;
            if (!imageId) return;
            const index = this._thumbs.findIndex((el) => el.dataset.imageId === String(imageId));
            if (index !== -1) this.selectImage(index);
        });
    },

    isCurrent(el) {
        return this.current === Number(el.dataset.index);
    },

    selectImage(index) {
        const count = this._thumbs.length;
        this.current = (Number(index) + count) % count;
        const thumb = this._thumbs[this.current];
        const row = thumb.parentElement;
        const bounds = row.getBoundingClientRect();
        const item = thumb.getBoundingClientRect();
        if (item.left < bounds.left) row.scrollLeft += item.left - bounds.left;
        if (item.right > bounds.right) row.scrollLeft += item.right - bounds.right;
    },

    isActive(el) {
        return this.tab === Number(el.dataset.index);
    },

    selectTab(el) {
        this.tab = Number(el.dataset.index);
    },

    onTabKey(event) {
        const tabs = this.$el.querySelectorAll('[role="tab"]');
        const { length } = tabs;
        const destinations = {
            ArrowLeft: (this.tab + length - 1) % length,
            ArrowRight: (this.tab + 1) % length,
            Home: 0,
            End: length - 1,
        };
        const index = destinations[event.key];
        if (index === undefined) return;
        event.preventDefault();
        this.tab = index;
        tabs[index].focus();
    },

    destroy() {
        this._scope?.dispose();
    },
}));
