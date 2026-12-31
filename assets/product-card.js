import { define } from 'alpine-adapter';

function updateLinkVariant(link, variantId) {
    if (!link) return;
    const rawHref = link.getAttribute('href');
    if (!rawHref) return;
    let url;
    try {
        url = new URL(rawHref, window.location.origin);
    } catch {
        return;
    }
    if (variantId) {
        url.searchParams.set('variant', variantId);
    } else {
        url.searchParams.delete('variant');
    }
    link.setAttribute('href', `${url.pathname}${url.search}${url.hash}`);
}

define('productCard', () => ({
    _pendingCleanup: null,

    onSwatchClick(event) {
        if (
            !event ||
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        const link = event.target?.closest?.('a[data-swatch-trigger]');
        if (!link || !this.$el.contains(link)) return;

        const card = this.$el.closest('.product-card');
        if (!card) return;

        const item = link.closest('.product-card__swatch');
        const template = item?.querySelector('template[data-swatch-template]');
        if (!template) return;

        event.preventDefault();

        this._cancelPending();

        this._updateSelection(item, link);
        card.setAttribute('data-swatch-selected', 'true');

        const color = link.dataset.swatchColor || '';
        const subtitle = card.querySelector('.product-card__subtitle');
        if (subtitle && color) {
            subtitle.textContent = color;
        }

        const variantId = link.dataset.swatchVariantId || '';
        updateLinkVariant(card.querySelector('.product-card__title-link'), variantId);
        updateLinkVariant(card.querySelector('.product-card__quick-view'), variantId);
        updateLinkVariant(card.querySelector('.product-card__swatch-more'), variantId);

        const fragment = template.content.cloneNode(true);

        const nextPrice = fragment.querySelector('[data-swatch-price] > *');
        const currentPrice = card.querySelector('.product-card__price');
        if (nextPrice && currentPrice && currentPrice.parentNode) {
            currentPrice.parentNode.replaceChild(nextPrice, currentPrice);
        }

        const nextMedia = fragment.querySelector('[data-swatch-media] > *');
        const slot = card.querySelector('[data-swatch-media-slot]');
        if (slot && nextMedia) {
            this._swapMedia(slot, nextMedia);
        }

        const live = card.querySelector('[data-swatch-live]');
        if (live) {
            live.textContent = link.dataset.swatchStatus || '';
        }
    },

    _updateSelection(activeItem, activeLink) {
        const items = this.$el.querySelectorAll('.product-card__swatch');
        for (const el of items) {
            el.classList.toggle('product-card__swatch--selected', el === activeItem);
        }
        const links = this.$el.querySelectorAll('a[data-swatch-trigger]');
        for (const el of links) {
            if (el === activeLink) {
                el.setAttribute('aria-current', 'true');
            } else {
                el.removeAttribute('aria-current');
            }
        }
    },

    _swapMedia(slot, nextMedia) {
        const nextImg = nextMedia.querySelector('img');
        if (!nextImg) {
            this._commitMedia(slot, nextMedia);
            return;
        }

        nextMedia.setAttribute('data-swatch-loading', '');
        slot.appendChild(nextMedia);

        const commit = () => {
            cleanupListeners();
            this._pendingCleanup = null;
            this._commitMedia(slot, nextMedia);
        };
        const cleanupListeners = () => {
            nextImg.removeEventListener('load', commit);
            nextImg.removeEventListener('error', commit);
        };

        if (nextImg.complete && nextImg.naturalWidth > 0) {
            commit();
            return;
        }

        // A failed image is shown as such, with its alt text: the old photo would show another colour.
        nextImg.addEventListener('load', commit);
        nextImg.addEventListener('error', commit);

        this._pendingCleanup = () => {
            cleanupListeners();
            nextMedia.remove();
        };
    },

    _commitMedia(slot, nextMedia) {
        nextMedia.removeAttribute('data-swatch-loading');
        const oldMedia = slot.querySelectorAll('.product-card__media');
        for (const el of oldMedia) {
            if (el !== nextMedia) {
                el.remove();
            }
        }
        if (!nextMedia.isConnected) {
            slot.appendChild(nextMedia);
        }
    },

    _cancelPending() {
        if (this._pendingCleanup) {
            const cleanup = this._pendingCleanup;
            this._pendingCleanup = null;
            cleanup();
        }
    },

    destroy() {
        this._cancelPending();
    },
}));

/**
 * Second image on hover. It is added only for a mouse or trackpad, so touch devices never request
 * it, and shown only once it has loaded, so a slow or failed image never covers the first one.
 */
define('productCardHover', () => ({
    init() {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        const root = this.$el;
        const template = root.querySelector('template');
        const media = template?.content.cloneNode(true);
        const img = media?.querySelector('img');
        if (!img) return;
        img.addEventListener('load', () => root.setAttribute('data-hover-ready', ''), {
            once: true,
        });
        // Without its template, a second start finds nothing to add.
        template.remove();
        root.appendChild(media);
    },
}));
