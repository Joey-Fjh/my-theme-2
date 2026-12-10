import { data, define } from 'alpine-adapter';
import { useDisposable } from 'utils';
import ThemeEvents from 'events';

define('productGallery', () => ({
    ...useDisposable(),
    activeIndex: 0,
    mediaCount: 0,
    _galleryRoot: null,
    _eventScope: null,
    _resizeObserver: null,

    init() {
        this._galleryRoot = this.$el;
        this.mediaCount = Number(this._galleryRoot.dataset.mediaCount) || 0;
        const initialIndex = Number(this._galleryRoot.dataset.initialIndex) || 0;
        if (initialIndex > 0 && initialIndex < this.mediaCount) {
            this.activeIndex = initialIndex;
        }
        const thumbsContainer = this._galleryRoot.querySelector('.product-main__thumbs');
        if (thumbsContainer && typeof ResizeObserver !== 'undefined') {
            this._resizeObserver = new ResizeObserver(() => this._revealActiveThumbnail());
            this._resizeObserver.observe(thumbsContainer);
        }
        this.$nextTick(() => {
            window.requestAnimationFrame(() => this._revealActiveThumbnail());
        });

        const Events = ThemeEvents;
        const events = Events.events;
        this._eventScope = Events.createScope();

        const onSlideToRequest = (e) => {
            const targetId = e.detail?.id;
            const galleryId = this._galleryRoot?.id || '';
            if (targetId) {
                if (targetId !== galleryId) return;
            } else if (galleryId) {
                return;
            }
            if (typeof e.detail?.index === 'number') {
                this.setActive(e.detail.index);
            }
        };

        this._eventScope.on(events.PRODUCT_GALLERY_SLIDE_TO_REQUEST, onSlideToRequest);
    },

    isActive(el) {
        return this.activeIndex === Number(el?.dataset?.galleryIndex);
    },

    selectFrom(el) {
        const index = Number(el?.dataset?.galleryIndex);
        if (!Number.isNaN(index)) {
            this.setActive(index);
        }
    },

    setActive(index) {
        if (this.mediaCount === 0) return;
        const clamped = Math.max(0, Math.min(index, this.mediaCount - 1));
        if (clamped === this.activeIndex) return;
        this._pauseActiveVideo();
        this.activeIndex = clamped;
        this.$nextTick(() => this._revealActiveThumbnail());
    },

    openLightbox(opener = null) {
        const lightboxId = this._galleryRoot?.dataset?.lightboxId;
        if (!lightboxId) return;
        const lightboxEl = this._galleryRoot.querySelector(
            `[data-product-lightbox-id="${CSS.escape(lightboxId)}"]`,
        );
        if (!lightboxEl) return;

        const activeSlide = this._galleryRoot.querySelector(
            `[data-gallery-slide="${this.activeIndex}"]`,
        );
        const rawIndex = activeSlide?.dataset?.lightboxIndex;
        const parsedIndex =
            rawIndex !== undefined && rawIndex !== '' ? Number.parseInt(rawIndex, 10) : 0;
        const targetIndex = Number.isInteger(parsedIndex) && parsedIndex >= 0 ? parsedIndex : 0;
        const trigger = opener || document.activeElement;

        const lightbox = data(lightboxEl);
        if (lightbox && typeof lightbox.openAt === 'function') {
            lightbox.openAt(targetIndex, trigger);
        } else {
            this.$store?.dialog?.open(lightboxId, { opener: trigger });
        }
    },

    _pauseActiveVideo() {
        this._galleryRoot?.querySelectorAll('video').forEach((video) => {
            if (!video.paused) video.pause();
        });
    },

    _revealActiveThumbnail() {
        const container = this._galleryRoot?.querySelector('.product-main__thumbs');
        const thumbnail = this._galleryRoot?.querySelector(
            `[data-gallery-thumbnail="${this.activeIndex}"]`,
        );
        if (!container || !thumbnail) return;
        const containerRect = container.getBoundingClientRect();
        const thumbRect = thumbnail.getBoundingClientRect();
        const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
        if (thumbRect.left < containerRect.left) {
            const target = Math.floor(container.scrollLeft + (thumbRect.left - containerRect.left));
            container.scrollLeft = Math.max(0, Math.min(maxScroll, target));
        } else if (thumbRect.right > containerRect.right) {
            const target = Math.ceil(
                container.scrollLeft + (thumbRect.right - containerRect.right),
            );
            container.scrollLeft = Math.max(0, Math.min(maxScroll, target));
        }
    },

    destroy() {
        this._resizeObserver?.disconnect?.();
        this._resizeObserver = null;
        this._eventScope?.dispose?.();
        this._eventScope = null;
        this._galleryRoot = null;
        this.dispose();
    },
}));
