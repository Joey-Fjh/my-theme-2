import { data, define } from 'alpine-adapter';
import Utils, { useDisposable } from 'utils';
import ThemeEvents from 'events';
import { loadSwiper, createSwiper, destroySwiper } from 'carousel-swiper';

function readMsToken(el, name, fallback) {
    const raw = getComputedStyle(el).getPropertyValue(name).trim();
    if (!raw) return fallback;
    if (raw.endsWith('ms')) return parseFloat(raw) || 0;
    if (raw.endsWith('s')) return (parseFloat(raw) || 0) * 1000;
    return parseFloat(raw) || fallback;
}

define('productGallery', () => ({
    ...useDisposable(),
    activeIndex: 0,
    mediaCount: 0,
    isSwiping: false,
    _galleryRoot: null,
    _frameEl: null,
    _swiperEl: null,
    _trackEl: null,
    _swiper: null,
    _eventScope: null,
    _resizeObserver: null,
    _frameObserver: null,
    _reducedMotionQuery: null,
    _destroyed: false,
    _initToken: 0,
    _syncingFromSwiper: false,

    init() {
        this._galleryRoot = this.$el;
        this._frameEl = this._galleryRoot.closest('.product-main__frame');
        this._swiperEl = this._galleryRoot.querySelector('[data-gallery-swiper]');
        this._trackEl = this._galleryRoot.querySelector('[data-gallery-track]');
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

        if (this._frameEl && typeof ResizeObserver !== 'undefined') {
            this._frameObserver = new ResizeObserver(() => this._syncSwipeMode());
            this._frameObserver.observe(this._frameEl);
        }

        this._reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)') || null;
        if (this._reducedMotionQuery) {
            this.on(this._reducedMotionQuery, 'change', () => {
                if (this._swiper) {
                    this._swiper.params.speed = this._speed();
                }
            });
        }

        this.$nextTick(() => {
            window.requestAnimationFrame(() => this._revealActiveThumbnail());
            this._syncSwipeMode();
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

    _isPhoneLayout() {
        return this._frameEl ? getComputedStyle(this._frameEl).flexDirection === 'column' : false;
    },

    _speed() {
        if (Utils.prefersReducedMotion() || !this._galleryRoot) return 0;
        return readMsToken(this._galleryRoot, '--motion-duration-base', 400);
    },

    _syncSwipeMode() {
        if (this._destroyed || this.mediaCount <= 1 || !this._swiperEl || !this._trackEl) return;
        if (this._isPhoneLayout()) {
            if (!this._swiper) {
                void this._initSwiper();
            } else {
                this._swiper.update();
            }
        } else {
            this._destroySwiper();
        }
    },

    async _initSwiper() {
        if (this._destroyed || this._swiper || !this._swiperEl || !this._trackEl) return;
        if (!this._isPhoneLayout()) return;
        const scriptUrl = this._galleryRoot?.dataset?.swiperSrc;
        if (!scriptUrl) return;

        const token = ++this._initToken;
        try {
            await loadSwiper(scriptUrl);
        } catch (_) {
            // Keep server-rendered active slide and working thumbnails without Swiper.
            return;
        }
        if (
            this._destroyed ||
            token !== this._initToken ||
            !this._galleryRoot ||
            !this._swiperEl ||
            !this._trackEl ||
            !this._isPhoneLayout()
        ) {
            return;
        }

        const slides = Array.from(this._trackEl.children);
        this.isSwiping = true;
        this._swiperEl.classList.add('swiper', 'is-swiping');
        this._trackEl.classList.add('swiper-wrapper');
        slides.forEach((slide) => {
            slide.classList.add('swiper-slide');
            slide.hidden = false;
        });
        await this.$nextTick();
        if (
            this._destroyed ||
            token !== this._initToken ||
            !this._galleryRoot ||
            !this._swiperEl ||
            !this._trackEl ||
            !this._isPhoneLayout()
        ) {
            this._clearSwiperState();
            return;
        }

        try {
            const instance = await createSwiper(this._swiperEl, {
                initialSlide: this.activeIndex,
                slidesPerView: 1,
                spaceBetween: 0,
                longSwipesRatio: 0.2,
                speed: this._speed(),
                a11y: { enabled: false },
                on: {
                    sliderMove: () => this._swiperEl?.classList.add('is-dragging'),
                    touchEnd: () => this._swiperEl?.classList.remove('is-dragging'),
                    slideChange: (s) => {
                        if (this._destroyed) return;
                        const nextIndex = s.activeIndex;
                        if (nextIndex === this.activeIndex) return;
                        this._syncingFromSwiper = true;
                        this._pauseActiveVideo();
                        this.activeIndex = nextIndex;
                        this._syncSlideInert();
                        this.$nextTick(() => this._revealActiveThumbnail());
                        this._syncingFromSwiper = false;
                    },
                },
            });
            if (this._destroyed || token !== this._initToken || !this._isPhoneLayout()) {
                destroySwiper(instance);
                this._clearSwiperState();
                return;
            }
            this._swiper = instance;
            this._syncSlideInert();
        } catch (_) {
            this._clearSwiperState();
        }
    },

    _clearSwiperState() {
        this._swiperEl?.classList.remove('swiper', 'is-swiping', 'is-dragging');
        this._trackEl?.classList.remove('swiper-wrapper');
        if (this._trackEl) {
            Array.from(this._trackEl.children).forEach((slide) => {
                slide.classList.remove('swiper-slide');
                slide.removeAttribute('inert');
                slide.removeAttribute('aria-hidden');
            });
        }
        this.isSwiping = false;
    },

    _destroySwiper() {
        this._initToken += 1;
        if (this._swiper) {
            destroySwiper(this._swiper);
            this._swiper = null;
        }
        this._clearSwiperState();
    },

    _syncSlideInert() {
        if (!this._trackEl) return;
        Array.from(this._trackEl.children).forEach((slide, index) => {
            const isActive = index === this.activeIndex;
            slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
            if (isActive) {
                slide.removeAttribute('inert');
            } else {
                slide.setAttribute('inert', '');
            }
        });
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
        if (this._swiper && !this._syncingFromSwiper && this._swiper.activeIndex !== clamped) {
            this._swiper.slideTo(clamped, this._speed());
        }
        if (this.isSwiping) {
            this._syncSlideInert();
        }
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
        this._destroyed = true;
        this._destroySwiper();
        this._frameObserver?.disconnect?.();
        this._frameObserver = null;
        this._resizeObserver?.disconnect?.();
        this._resizeObserver = null;
        this._eventScope?.dispose?.();
        this._eventScope = null;
        this._reducedMotionQuery = null;
        this._swiperEl = null;
        this._trackEl = null;
        this._frameEl = null;
        this._galleryRoot = null;
        this.dispose();
    },
}));
