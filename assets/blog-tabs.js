import { define } from 'alpine-adapter';

define('blogTabs', () => ({
    init() {
        const scroller = this.$el;
        const active = scroller?.querySelector('[aria-current="page"]');
        if (!scroller || !active) return;
        if (scroller.scrollWidth <= scroller.clientWidth) return;

        const scrollerRect = scroller.getBoundingClientRect();
        const activeRect = active.getBoundingClientRect();
        if (activeRect.left < scrollerRect.left) {
            scroller.scrollLeft += Math.floor(activeRect.left - scrollerRect.left);
        } else if (activeRect.right > scrollerRect.right) {
            scroller.scrollLeft += Math.ceil(activeRect.right - scrollerRect.right);
        }
    },
}));
