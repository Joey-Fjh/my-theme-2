import { define } from 'alpine-adapter';
import ThemeEvents from 'events';

define('frameGeometry', () => ({
    infoOpen: false,
    _scope: null,
    _radios: [],

    init() {
        this._radios = Array.from(this.$root.querySelectorAll('[role="radio"][data-fit-option]'));

        if (this._radios.length > 0) {
            const initial =
                this._radios.find((el) => el.dataset.defaultSelected === 'true') || this._radios[0];
            this._applyRadio(initial, false);
        }

        this._scope?.dispose();
        this._scope = ThemeEvents.createScope({ target: this.$root });
        this._scope.on(ThemeEvents.events.SHOPIFY_BLOCK_SELECT, (event) => {
            const blockId = event.detail?.blockId;
            if (!blockId) return;
            const radio = this._radios.find((el) => el.dataset.blockId === blockId);
            if (radio) {
                this._applyRadio(radio, true);
            }
        });
    },

    selectRadio(radio) {
        if (!radio) return;
        this._applyRadio(radio, true);
    },

    _applyRadio(target, announce) {
        this._radios.forEach((el) => {
            const selected = el === target;
            el.setAttribute('aria-checked', selected ? 'true' : 'false');
            el.setAttribute('tabindex', selected ? '0' : '-1');
        });

        const unit = this.$root.dataset.unitMm ?? '';
        const empty = this.$root.dataset.emptyValue ?? '';
        const values = {
            frame_width: target.dataset.frameWidth || '',
            lens_width: target.dataset.lensWidth || '',
            bridge_width: target.dataset.bridgeWidth || '',
            lens_height: target.dataset.lensHeight || '',
            temple_length: target.dataset.templeLength || '',
        };

        Object.entries(values).forEach(([key, val]) => {
            const dimText = val ? (unit ? `${val} ${unit}` : val) : empty;
            this.$root.querySelectorAll(`[data-dim-value="${key}"]`).forEach((node) => {
                node.textContent = dimText;
            });
            this.$root.querySelectorAll(`[data-readout-value="${key}"]`).forEach((node) => {
                node.textContent = val || empty;
            });
        });

        this._updateView(
            '.frame-geometry__view--front .frame-geometry__media',
            target.dataset.frontImageUrl || '',
            target.dataset.frontImageSrcset || '',
            target.dataset.frontImageAlt || '',
            this.$root.dataset.sharedFrontUrl || '',
            this.$root.dataset.sharedFrontSrcset || '',
            this.$root.dataset.sharedFrontAlt || '',
        );
        this._updateView(
            '.frame-geometry__view--side .frame-geometry__media',
            target.dataset.sideImageUrl || '',
            target.dataset.sideImageSrcset || '',
            target.dataset.sideImageAlt || '',
            this.$root.dataset.sharedSideUrl || '',
            this.$root.dataset.sharedSideSrcset || '',
            this.$root.dataset.sharedSideAlt || '',
        );

        if (announce) {
            const live = this.$root.querySelector('[data-fit-live]');
            if (live) {
                const label = target.dataset.label || '';
                const code = target.dataset.code ? ` (${target.dataset.code})` : '';
                const summary = [
                    values.frame_width,
                    values.lens_width,
                    values.bridge_width,
                    values.temple_length,
                ]
                    .filter(Boolean)
                    .join(' / ');
                const suffix = unit ? ` ${unit}` : '';
                live.textContent = summary
                    ? `${label}${code}: ${summary}${suffix}`
                    : `${label}${code}`;
            }
        }
    },

    _updateView(
        containerSelector,
        overrideUrl,
        overrideSrcset,
        overrideAlt,
        sharedUrl,
        sharedSrcset,
        sharedAlt,
    ) {
        const container = this.$root.querySelector(containerSelector);
        if (!container) return;

        const nextUrl = overrideUrl || sharedUrl;
        const nextSrcset = overrideUrl ? overrideSrcset : sharedSrcset;
        const nextAlt = overrideUrl ? overrideAlt : sharedAlt;

        if (!nextUrl) {
            const existing = container.querySelector('img');
            if (existing) existing.remove();
            container.classList.add('frame-geometry__media--empty');
            container.setAttribute('aria-hidden', 'true');
            return;
        }

        container.classList.remove('frame-geometry__media--empty');
        container.removeAttribute('aria-hidden');

        let img = container.querySelector('img');
        if (!img) {
            img = document.createElement('img');
            img.loading = 'lazy';
            img.sizes = '(min-width: 1024px) 42vw, 90vw';
            container.appendChild(img);
        }

        img.setAttribute('src', nextUrl);
        if (nextSrcset) {
            img.setAttribute('srcset', nextSrcset);
        } else {
            img.removeAttribute('srcset');
        }
        img.setAttribute('alt', nextAlt);
    },

    onKeydown(event) {
        if (this._radios.length < 2) return;
        const current = event.target?.closest?.('[role="radio"][data-fit-option]');
        const index = this._radios.indexOf(current);
        if (index === -1) return;

        let next = -1;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
            next = (index + 1) % this._radios.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
            next = (index - 1 + this._radios.length) % this._radios.length;
        } else if (event.key === 'Home') {
            next = 0;
        } else if (event.key === 'End') {
            next = this._radios.length - 1;
        }
        if (next === -1) return;

        event.preventDefault();
        const target = this._radios[next];
        this._applyRadio(target, true);
        target.focus();
    },

    toggleInfo() {
        this.infoOpen = !this.infoOpen;
    },

    closeInfo() {
        this.infoOpen = false;
    },

    destroy() {
        this._scope?.dispose();
        this._scope = null;
        this._radios = [];
        this.infoOpen = false;
    },
}));
