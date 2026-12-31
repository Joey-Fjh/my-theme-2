import { define } from 'alpine-adapter';
import ShopifyHttp, { SectionRefresher } from 'https';
import Utils, { useDisposable } from 'utils';
import { loadSwiper, createSwiper, destroySwiper } from 'carousel-swiper';

const CONTENT = '.product-recommendations__content';

function readMsToken(el, name, fallback) {
    const raw = getComputedStyle(el).getPropertyValue(name).trim();
    if (!raw) return fallback;
    if (raw.endsWith('ms')) return parseFloat(raw) || 0;
    if (raw.endsWith('s')) return (parseFloat(raw) || 0) * 1000;
    return parseFloat(raw) || fallback;
}

define('productRecommendations', () => ({
    ...useDisposable(),
    hasContent: false,
    controller: null,
    _shell: null,
    _viewport: null,
    _track: null,
    _ruler: null,
    _ticks: null,
    _now: null,
    _end: null,
    _swiper: null,
    _resizeObserver: null,
    _reducedMotionQuery: null,
    _layoutKey: '',
    _isPhone: false,
    _destroyed: false,
    _loadToken: 0,

    init() {
        this.designMode = 'designMode' in this.$el.dataset;
        this.hasContent = this.designMode || this.hasResults(this.$el);
        this._reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)') || null;
        if (this._reducedMotionQuery) {
            this.on(this._reducedMotionQuery, 'change', () => {
                if (this._swiper) {
                    this._swiper.params.speed = this._speed();
                }
            });
        }
        if (this.hasResults(this.$el)) {
            this.$nextTick(() => this._setupCarousel());
        } else {
            this.load();
        }
    },

    hasResults(root) {
        return Number(root?.querySelector(CONTENT)?.dataset.count || 0) > 0;
    },

    _speed() {
        if (Utils.prefersReducedMotion()) return 0;
        const token = this._isPhone ? '--motion-duration-base' : '--motion-duration-slow';
        return readMsToken(this.$el, token, this._isPhone ? 400 : 500);
    },

    _measure() {
        const probe = this._shell?.querySelector('[data-recs-probe]');
        if (!probe) return { isPhone: false, gap: 20, offset: 0 };
        const rect = probe.getBoundingClientRect();
        const gap = Math.max(0, rect.width || 0);
        const offset = Math.max(0, rect.height || 0);
        const isPhone = offset > 0.5;
        return { isPhone, gap, offset };
    },

    _cardsFit(layout) {
        const viewport = this._viewport;
        const track = this._track;
        if (!viewport || !track) return true;
        const items = track.children;
        if (items.length === 0) return true;
        const { gap, offset } = layout;
        let total = offset * 2;
        for (let i = 0; i < items.length; i += 1) {
            total += items[i].getBoundingClientRect().width;
            if (i < items.length - 1) total += gap;
        }
        return total <= viewport.clientWidth + 1;
    },

    _setupCarousel() {
        this._teardownCarousel();
        if (this._destroyed) return;

        const shell = this.$el.querySelector('[data-recs-shell]');
        const viewport = shell?.querySelector('[data-recs-viewport]');
        const track = shell?.querySelector('[data-recs-track]');
        if (!shell || !viewport || !track || track.children.length === 0) return;

        this._shell = shell;
        this._viewport = viewport;
        this._track = track;
        this._ruler = shell.querySelector('[data-recs-ruler]');
        this._ticks = shell.querySelector('[data-recs-ticks]');
        this._now = shell.querySelector('[data-recs-now]');
        this._end = shell.querySelector('[data-recs-end]');

        this._bindViewportEvents();

        if (typeof ResizeObserver !== 'undefined') {
            this._resizeObserver = new ResizeObserver(() => this._syncLayout());
            this._resizeObserver.observe(viewport);
        }

        this._syncLayout();
    },

    _bindViewportEvents() {
        const viewport = this._viewport;
        if (!viewport) return;

        this._viewportAbort?.abort();
        const abort = new AbortController();
        this._viewportAbort = abort;

        viewport.addEventListener(
            'focusin',
            (e) => {
                if (!this._swiper || this._swiper.isLocked || !this._track) return;
                const item = e.target.closest?.('.product-recommendations__item');
                if (!item) return;
                const idx = Array.prototype.indexOf.call(this._track.children, item);
                if (idx < 0) return;
                if (viewport.scrollLeft !== 0) viewport.scrollLeft = 0;
                const vr = viewport.getBoundingClientRect();
                const ir = item.getBoundingClientRect();
                const off = this._swiper.params.slidesOffsetBefore || 0;
                if (ir.left < vr.left + off - 1 || ir.right > vr.right - off + 1) {
                    this._swiper.slideTo(idx, this._speed());
                }
            },
            { signal: abort.signal },
        );

        viewport.addEventListener(
            'scroll',
            () => {
                if (this._swiper && viewport.scrollLeft !== 0) {
                    viewport.scrollLeft = 0;
                }
            },
            { signal: abort.signal },
        );
    },

    _syncLayout() {
        if (this._destroyed || !this._shell || !this._viewport || !this._track) return;
        if (this._viewport.clientWidth === 0) return;

        const layout = this._measure();
        const key = `${layout.isPhone ? 'p' : 'd'}:${Math.round(layout.gap)}:${Math.round(layout.offset)}`;
        this._isPhone = layout.isPhone;

        if (!this._swiper) {
            if (this._cardsFit(layout)) {
                this._shell.classList.add('is-fits');
                this._viewport.classList.remove('can-drag');
                return;
            }
            this._layoutKey = key;
            void this._initSwiper(layout, 0);
            return;
        }

        if (key !== this._layoutKey) {
            const activeIndex = this._swiper.activeIndex || 0;
            this._destroySwiperOnly();
            this._layoutKey = key;
            if (this._cardsFit(layout)) {
                this._shell.classList.add('is-fits');
                this._viewport.classList.remove('can-drag');
                return;
            }
            void this._initSwiper(layout, activeIndex);
            return;
        }

        this._swiper.update();
        this._draw();
    },

    async _initSwiper(layout, initialIndex) {
        const scriptUrl = this.$el.dataset.swiperSrc;
        if (!scriptUrl || this._destroyed || !this._shell || !this._viewport || !this._track) {
            return;
        }
        const token = ++this._loadToken;
        try {
            await loadSwiper(scriptUrl);
        } catch (_) {
            // Leave the native scroll-snap fallback in place and keep controls hidden.
            return;
        }
        if (
            this._destroyed ||
            token !== this._loadToken ||
            !this._shell ||
            !this._viewport ||
            !this._track
        ) {
            return;
        }
        const currentLayout = this._measure();
        if (this._cardsFit(currentLayout)) {
            this._shell.classList.add('is-fits');
            this._viewport.classList.remove('can-drag');
            return;
        }

        this._isPhone = currentLayout.isPhone;
        this._layoutKey = `${currentLayout.isPhone ? 'p' : 'd'}:${Math.round(currentLayout.gap)}:${Math.round(currentLayout.offset)}`;
        const slides = Array.from(this._track.children);

        this._viewport.classList.add('swiper', 'is-swiper-ready');
        this._track.classList.add('swiper-wrapper');
        slides.forEach((slide) => slide.classList.add('swiper-slide'));

        try {
            const instance = await createSwiper(this._viewport, {
                initialSlide: Math.max(0, Math.min(initialIndex, slides.length - 1)),
                slidesPerView: 'auto',
                longSwipesRatio: 0.2,
                spaceBetween: currentLayout.gap,
                slidesOffsetBefore: currentLayout.offset,
                slidesOffsetAfter: currentLayout.offset,
                speed: this._speed(),
                mousewheel: {
                    forceToAxis: true,
                    releaseOnEdges: true,
                },
                a11y: { enabled: false },
                on: {
                    sliderMove: () => this._viewport?.classList.add('is-dragging'),
                    touchEnd: () => this._viewport?.classList.remove('is-dragging'),
                    setTranslate: () => this._draw(),
                    setTransition: (_s, d) => {
                        if (this._now) {
                            this._now.style.transitionDuration = `${Utils.prefersReducedMotion() ? 0 : d}ms`;
                        }
                    },
                    resize: () => this._draw(),
                    lock: () => this._draw(),
                    unlock: () => this._draw(),
                },
            });
            if (this._destroyed || token !== this._loadToken || !this._shell || !this._viewport) {
                destroySwiper(instance);
                this._clearSwiperClasses();
                return;
            }
            this._swiper = instance;
            this._shell.classList.add('is-ready');
            this._buildScale();
        } catch (_) {
            this._clearSwiperClasses();
        }
    },

    _buildScale() {
        const sw = this._swiper;
        if (!sw?.slides || !this._ticks || !this._end) return;
        const count = sw.slides.length;
        const divisions = this._isPhone ? 5 : 10;
        const total = count * divisions;
        const fragment = document.createDocumentFragment();
        for (let i = 0; i <= total; i += 1) {
            const tick = document.createElement('i');
            tick.className =
                i % divisions === 0
                    ? 'product-recommendations__tick product-recommendations__tick--major'
                    : 'product-recommendations__tick';
            tick.style.insetInlineStart = `calc(${(i / total) * 100}% - ${i === total ? 1 : 0}px)`;
            fragment.appendChild(tick);
        }
        this._ticks.replaceChildren(fragment);
        this._end.textContent = String(count).padStart(2, '0');
        this._draw();
    },

    _draw() {
        const sw = this._swiper;
        if (!sw?.slides?.length || !this._shell || !this._viewport || !this._ticks || !this._now) {
            return;
        }
        const locked = Boolean(sw.isLocked);
        this._shell.classList.toggle('is-fits', locked);
        this._viewport.classList.toggle('can-drag', !locked);

        const count = sw.slides.length;
        const trackW = this._ticks.clientWidth;
        const gap = sw.params.spaceBetween || 0;
        const off = sw.params.slidesOffsetBefore || 0;
        const cardStep = sw.slides[0].offsetWidth + gap;
        const shown =
            cardStep > 0 ? Math.min(1, (sw.width - 2 * off + gap) / (count * cardStep)) : 1;
        const progress = Math.max(0, Math.min(1, sw.progress || 0));
        const sign = sw.rtlTranslate ? -1 : 1;

        this._now.style.width = `${shown * trackW}px`;
        this._now.style.transform = `translateX(${sign * progress * (1 - shown) * trackW}px)`;

        this._shell.querySelectorAll('[data-recs-arrow]').forEach((btn) => {
            const isPrev = Number(btn.dataset.recsArrow) < 0;
            btn.setAttribute('aria-disabled', String(isPrev ? sw.isBeginning : sw.isEnd));
        });
    },

    step(dir) {
        const sw = this._swiper;
        if (!sw?.slides?.length) return;
        const d = Number(dir) < 0 ? -1 : 1;
        if ((d < 0 && sw.isBeginning) || (d > 0 && sw.isEnd)) return;
        const slideWidth = sw.slides[0].offsetWidth + (sw.params.spaceBetween || 0);
        const per = this._isPhone ? 1 : Math.max(1, Math.round(sw.width / slideWidth));
        const target = Math.max(0, Math.min(sw.slides.length - 1, sw.activeIndex + per * d));
        sw.slideTo(target, this._speed());
    },

    _clearSwiperClasses() {
        this._viewport?.classList.remove('swiper', 'is-swiper-ready', 'is-dragging', 'can-drag');
        this._track?.classList.remove('swiper-wrapper');
        if (this._track) {
            Array.from(this._track.children).forEach((slide) => {
                slide.classList.remove('swiper-slide');
            });
        }
        this._shell?.classList.remove('is-ready');
    },

    _destroySwiperOnly() {
        this._loadToken += 1;
        if (this._swiper) {
            destroySwiper(this._swiper);
            this._swiper = null;
        }
        this._clearSwiperClasses();
    },

    _teardownCarousel() {
        this._destroySwiperOnly();
        this._viewportAbort?.abort();
        this._viewportAbort = null;
        this._resizeObserver?.disconnect();
        this._resizeObserver = null;
        this._shell = null;
        this._viewport = null;
        this._track = null;
        this._ruler = null;
        this._ticks = null;
        this._now = null;
        this._end = null;
        this._layoutKey = '';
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
            if (controller.signal.aborted || this._destroyed) return;
            const incoming = new DOMParser().parseFromString(html, 'text/html');
            if (!incoming.querySelector(`#shopify-section-${sectionId} ${CONTENT}`)) return;
            this._teardownCarousel();
            SectionRefresher.render(html, {
                [sectionId]: {
                    targetSelector: `#shopify-section-${sectionId}`,
                    innerSelectors: [CONTENT],
                },
            });
            this.hasContent = this.designMode || this.hasResults(this.$el);
            if (this.hasContent) {
                this.$nextTick(() => this._setupCarousel());
            }
        } catch (error) {
            if (!error?.isAbort && !controller.signal.aborted && !this._destroyed) {
                this.hasContent = this.designMode;
                if (this.hasContent) {
                    this.$nextTick(() => this._setupCarousel());
                }
            }
        } finally {
            if (this.controller === controller) this.controller = null;
        }
    },

    destroy() {
        this._destroyed = true;
        this.controller?.abort();
        this._teardownCarousel();
        this._reducedMotionQuery = null;
        this.dispose();
    },
}));
