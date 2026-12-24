import { define } from 'alpine-adapter';
import { useDisposable } from 'utils';
import ThemeEvents from 'events';

define('VariantPicker', () => ({
    ...useDisposable(),
    sectionId: '',
    productId: null,
    productFormId: '',
    galleryId: '',
    updateUrl: false,
    variants: [],
    selectedOptions: {},
    currentVariant: null,
    currentVariantId: null,
    _eventScope: null,
    _optionNames: [],
    _colorOptionIndex: -1,
    _formattedPrices: {},
    _regularPriceLabel: '',
    _salePriceLabel: '',

    init() {
        const dataset = this.$el?.dataset || {};
        this.sectionId = dataset.sectionId || this.sectionId || '';
        this.productId = Number(dataset.productId || this.productId || 0) || null;
        this.productFormId = dataset.productFormId || this.productFormId || '';
        this.galleryId = dataset.galleryId || this.galleryId || '';
        this.updateUrl = dataset.updateUrl === 'true';
        this._regularPriceLabel = dataset.regularPriceLabel || '';
        this._salePriceLabel = dataset.salePriceLabel || '';
        const rawColorIdx = Number(dataset.colorOptionIndex);
        this._colorOptionIndex =
            Number.isInteger(rawColorIdx) && rawColorIdx >= 0 ? rawColorIdx : -1;

        let variants = [];
        if (dataset.variants) {
            try {
                const parsed = JSON.parse(dataset.variants);
                variants = Array.isArray(parsed) ? parsed : [];
            } catch (_) {
                variants = [];
            }
        }

        let quantityMeta = {};
        if (dataset.variantsQuantityMeta) {
            try {
                const parsed = JSON.parse(dataset.variantsQuantityMeta);
                quantityMeta =
                    parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
            } catch (_) {
                quantityMeta = {};
            }
        }

        if (dataset.variantsFormattedPrices) {
            try {
                const parsed = JSON.parse(dataset.variantsFormattedPrices);
                this._formattedPrices =
                    parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
            } catch (_) {
                this._formattedPrices = {};
            }
        }

        this.variants = this._mergeQuantityMeta(variants, quantityMeta);

        this._buildOptionNames();
        this._setInitialSelection(Number(dataset.selectedVariantId) || null);
        this._resolveVariant();

        this.$nextTick(() => this._dispatchChange());
    },

    _mergeQuantityMeta(variants, quantityMeta) {
        return (variants || []).map((variant) => {
            if (!variant || typeof variant !== 'object') return variant;
            const meta = quantityMeta?.[String(variant.id)] || quantityMeta?.[variant.id];
            if (!meta || typeof meta !== 'object') return { ...variant };
            return {
                ...variant,
                inventory_management: meta.inventory_management,
                inventory_policy: meta.inventory_policy,
                inventory_quantity: meta.inventory_quantity,
                quantity_rule: meta.quantity_rule,
            };
        });
    },

    _buildOptionNames() {
        this._optionNames = [];
        const children = this.$el.children;
        for (let i = 0; i < children.length; i++) {
            const child = children[i];
            if (child.dataset?.optionName) {
                this._optionNames.push(child.dataset.optionName.trim());
                continue;
            }
            const legend = child.querySelector('legend');
            const label = child.querySelector('label');
            const textEl = legend || label;
            if (!textEl) continue;
            this._optionNames.push(textEl.textContent.split(':')[0].trim());
        }
    },

    _setInitialSelection(selectedVariantId) {
        const initial =
            (selectedVariantId && this.variants.find((v) => v.id === selectedVariantId)) ||
            this.variants.find((v) => v.available) ||
            this.variants[0];
        if (!initial) return;
        initial.options.forEach((val, i) => {
            const name = this._optionNameByPosition(i + 1);
            if (name) this.selectedOptions[name] = val;
        });
        this.currentVariant = initial;
        this.currentVariantId = initial.id;
    },

    _optionNameByPosition(pos) {
        return this._optionNames[pos - 1] || null;
    },

    onVariantChange() {
        this._resolveVariant();
        this._dispatchChange();
    },

    _resolveVariant() {
        const match = this.variants.find((v) =>
            v.options.every((val, i) => {
                const name = this._optionNameByPosition(i + 1);
                return name && this.selectedOptions[name] === val;
            }),
        );

        this.currentVariant = match || null;
        this.currentVariantId = match?.id || null;
    },

    _syncProductInfo(variant) {
        if (!variant || !this.sectionId) return;
        const sectionEl = document.querySelector(
            `[data-section-id="${CSS.escape(this.sectionId)}"]`,
        );
        if (!sectionEl) return;

        if (this._colorOptionIndex >= 0) {
            const colorValue = variant.options?.[this._colorOptionIndex];
            const subtitleEl = sectionEl.querySelector('[data-product-subtitle]');
            if (subtitleEl && typeof colorValue === 'string') {
                subtitleEl.textContent = colorValue;
            }
        }

        const priceEntry = this._formattedPrices?.[String(variant.id)];
        const priceText = typeof priceEntry === 'string' ? priceEntry : priceEntry?.price;
        const compareText =
            priceEntry && typeof priceEntry === 'object' ? priceEntry.compare_at_price : null;
        const unitText =
            priceEntry && typeof priceEntry === 'object' ? priceEntry.unit_price : null;

        const priceEl = sectionEl.querySelector('[data-product-price]');
        if (priceEl && typeof priceText === 'string') {
            priceEl.textContent = priceText;
        }

        const priceLabelEl = sectionEl.querySelector('[data-product-price-label]');
        if (priceLabelEl) {
            const label = compareText ? this._salePriceLabel : this._regularPriceLabel;
            if (label) {
                priceLabelEl.textContent = label;
            }
        }

        const compareWrap = sectionEl.querySelector('[data-product-compare-wrap]');
        const compareEl = sectionEl.querySelector('[data-product-compare-price]');
        if (compareWrap && compareEl) {
            const hasCompare = typeof compareText === 'string' && compareText.length > 0;
            compareEl.textContent = hasCompare ? compareText : '';
            compareWrap.hidden = !hasCompare;
        }

        const unitWrap = sectionEl.querySelector('[data-product-unit-wrap]');
        const unitEl = unitWrap?.querySelector('.unit-price');
        if (unitWrap && unitEl) {
            const hasUnit = typeof unitText === 'string' && unitText.length > 0;
            unitEl.textContent = hasUnit ? unitText : '';
            unitWrap.hidden = !hasUnit;
        }
    },

    _dispatchChange() {
        const variant = this.currentVariant;
        const Events = ThemeEvents;
        const events = Events.events;
        const detail = {
            sectionId: this.sectionId,
            productId: this.productId,
            variant,
        };

        this._syncProductInfo(variant);
        Events.emit(events.PRODUCT_VARIANT_CHANGED, detail);

        if (variant?.featured_image?.position) {
            const galleryDetail = {
                index: variant.featured_image.position - 1,
            };
            if (this.galleryId) {
                galleryDetail.id = this.galleryId;
            }
            Events.emit(events.PRODUCT_GALLERY_SLIDE_TO_REQUEST, galleryDetail);
        }

        this._updateUrl(variant);
    },

    _updateUrl(variant) {
        if (!variant || !this.updateUrl) return;
        const url = new URL(window.location);
        url.searchParams.set('variant', variant.id);
        window.history.replaceState({}, '', url);
    },

    isValueAvailable(optionName, value) {
        const test = {
            ...this.selectedOptions,
            [optionName]: value,
        };
        return this.variants.some((v) => {
            if (!v.available) return false;
            return v.options.every((val, i) => {
                const name = this._optionNameByPosition(i + 1);
                return !name || !(name in test) || test[name] === val;
            });
        });
    },

    destroy() {
        this.dispose();
    },
}));
