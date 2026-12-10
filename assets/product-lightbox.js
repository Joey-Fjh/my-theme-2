import { define } from 'alpine-adapter';

define('productLightbox', () => ({
    dialogId: '',
    imageCount: 0,
    activeIndex: 0,
    counterTemplate: '',

    init() {
        const ds = this.$el?.dataset;
        if (!ds) return;
        this.dialogId = (ds.productLightboxId || '').trim();
        this.counterTemplate = (ds.lightboxCounterTemplate || '').trim();
        const parsed = Number.parseInt(ds.lightboxCount, 10);
        if (Number.isFinite(parsed) && parsed > 0) {
            this.imageCount = parsed;
        }
    },

    get counterText() {
        const current = String(this.activeIndex + 1);
        const total = String(this.imageCount);
        if (!this.counterTemplate) return '';
        return this.counterTemplate.replace('__current__', current).replace('__total__', total);
    },

    isActive(el) {
        return this.activeIndex === Number(el?.dataset?.lightboxIndex);
    },

    openAt(index = 0, opener = null) {
        if (!this.dialogId || this.imageCount <= 0) return;
        this.activeIndex = this._normalizeIndex(index);
        this._eagerLoadActive();
        this.$store?.dialog?.open(this.dialogId, { opener });
    },

    next() {
        if (this.imageCount <= 1) return;
        this.activeIndex = this._normalizeIndex(this.activeIndex + 1);
        this._eagerLoadActive();
    },

    prev() {
        if (this.imageCount <= 1) return;
        this.activeIndex = this._normalizeIndex(this.activeIndex - 1);
        this._eagerLoadActive();
    },

    onKeyLeft(event) {
        if (!this._isActiveDialog() || this.imageCount <= 1) return;
        event?.preventDefault?.();
        this.prev();
    },

    onKeyRight(event) {
        if (!this._isActiveDialog() || this.imageCount <= 1) return;
        event?.preventDefault?.();
        this.next();
    },

    _isActiveDialog() {
        const dialogStore = this.$store?.dialog;
        if (!this.dialogId || !dialogStore) return false;
        return dialogStore.active === this.dialogId && dialogStore.isOpen(this.dialogId);
    },

    _normalizeIndex(index) {
        const total = this.imageCount;
        if (total <= 0) return 0;
        const num = Number(index);
        if (!Number.isFinite(num)) return 0;
        return ((Math.trunc(num) % total) + total) % total;
    },

    _eagerLoadActive() {
        const activeSlide = this.$el?.querySelector(`[data-lightbox-index="${this.activeIndex}"]`);
        const img = activeSlide?.querySelector('img');
        if (!img) return;
        if (img.getAttribute('loading') === 'lazy') {
            const sizes = img.getAttribute('sizes');
            if (sizes && sizes.startsWith('auto, ')) {
                img.setAttribute('sizes', sizes.slice(6));
            }
            img.loading = 'eager';
            img.setAttribute('loading', 'eager');
        }
    },
}));
