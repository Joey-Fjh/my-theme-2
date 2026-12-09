import { define } from 'alpine-adapter';

const expandedGroups = new Set();

/**
 * Progressive show-more toggle for filter value lists and swatch grids.
 * Without JavaScript, all values remain visible and the toggle button stays hidden via x-cloak.
 * Expanded state is retained per filter group across in-place section refreshes.
 */
define('listingFilters', () => ({
    limit: 6,
    total: 0,
    groupKey: '',
    expanded: false,
    moreText: '',
    lessText: '',
    moreAria: '',
    lessAria: '',

    init() {
        const ds = this.$el?.dataset;
        if (!ds) return;
        this.limit = Number.parseInt(ds.filterLimit, 10) || 6;
        this.total = Number.parseInt(ds.filterTotal, 10) || 0;
        this.groupKey = ds.filterKey || '';
        this.moreText = ds.moreText || '';
        this.lessText = ds.lessText || '';
        this.moreAria = ds.moreAria || this.moreText;
        this.lessAria = ds.lessAria || this.lessText;
        if (this.groupKey && expandedGroups.has(this.groupKey)) {
            this.expanded = true;
        }
    },

    hasOverflow() {
        return this.total > this.limit;
    },

    isItemVisible(el) {
        if (!this.hasOverflow() || this.expanded) return true;
        const idx = Number.parseInt(el?.dataset?.itemIndex, 10);
        if (!Number.isFinite(idx)) return true;
        return idx < this.limit;
    },

    toggle() {
        this.expanded = !this.expanded;
        if (!this.groupKey) return;
        if (this.expanded) {
            expandedGroups.add(this.groupKey);
        } else {
            expandedGroups.delete(this.groupKey);
        }
    },

    isExpandedAttr() {
        return this.expanded ? 'true' : 'false';
    },

    toggleLabel() {
        return this.expanded ? this.lessText : this.moreText;
    },

    toggleAriaLabel() {
        return this.expanded ? this.lessAria : this.moreAria;
    },
}));
