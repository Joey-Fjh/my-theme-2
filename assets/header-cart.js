import { define } from 'alpine-adapter';

define('headerCart', () => ({
    labelEmpty: '',
    labelOne: '',
    labelOther: '',
    pluralRules: null,

    init() {
        const ds = this.$el?.dataset;
        if (!ds) return;
        this.labelEmpty = ds.labelEmpty || '';
        this.labelOne = ds.labelOne || '';
        this.labelOther = ds.labelOther || '';
        const lang = document.documentElement.lang || 'en';
        this.pluralRules = new Intl.PluralRules(lang);
    },

    get count() {
        return Number(this.$store.cart?.item_count || 0);
    },

    get hasItems() {
        return this.count > 0;
    },

    get ariaLabel() {
        if (!this.hasItems) return this.labelEmpty;
        const category = this.pluralRules ? this.pluralRules.select(this.count) : 'other';
        const template = category === 'one' && this.labelOne ? this.labelOne : this.labelOther;
        return template.replace('__COUNT__', String(this.count));
    },
}));
