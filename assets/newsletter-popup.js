import { define } from 'alpine-adapter';
import { useDisposable } from 'utils';

const DISMISSED_UNTIL = 'newsletter-popup-dismissed-until';
const SUBSCRIBED = 'newsletter-popup-subscribed';
const DAY_MS = 86400000;

function remember(key, value) {
    try {
        window.localStorage.setItem(key, String(value));
    } catch {
        // Private browsing may disallow storage. The dialog still closes normally.
    }
}

function canShow() {
    try {
        return (
            !window.localStorage.getItem(SUBSCRIBED) &&
            !(Number(window.localStorage.getItem(DISMISSED_UNTIL)) > Date.now())
        );
    } catch {
        return false;
    }
}

// Shopify renders the same customer form response in both locations. The action
// fragment identifies which form owns the status and its email error state.
function hideForeignStatus(form, selector) {
    if (!form) return;
    const status = form.querySelector(selector);
    if (status) status.hidden = true;
    const email = form.querySelector('input[type="email"]');
    email?.removeAttribute('aria-invalid');
    email?.removeAttribute('aria-describedby');
}

define('newsletterPopup', () => ({
    ...useDisposable(),
    timer: null,
    submitting: false,

    init() {
        const dialog = this.$el.closest('dialog');
        const { displayMode, delay, days } = this.$el.dataset;
        const form = this.$el.querySelector('form');
        const url = new URL(window.location.href);
        const ownReturn = url.hash === `#${form.id}`;
        const success = url.searchParams.get('customer_posted') === 'true';
        const error = form.querySelector('[role="alert"]');

        if (ownReturn) {
            hideForeignStatus(
                document.querySelector('.footer__newsletter-form'),
                '.footer__newsletter-status',
            );
        } else {
            hideForeignStatus(form, '[data-newsletter-status]');
        }

        // Shopify's captcha challenge mounts outside the modal's top layer, so the
        // popup closes on a valid submit. That close is not a dismissal.
        this.on(form, 'submit', () => {
            this.submitting = true;
            this.$store.dialog.close(dialog.dataset.dialogId);
        });

        if (displayMode === 'test') {
            this.on(dialog, 'close', () => {
                if (this.skipSubmitClose()) return;
                this.open();
            });
            this.open();
            return;
        }

        // Every close except the submit close is a dismissal, including the
        // confirmation and error returns.
        this.on(dialog, 'close', () => {
            if (this.skipSubmitClose()) return;
            remember(DISMISSED_UNTIL, Date.now() + days * DAY_MS);
        });

        if (success) {
            remember(SUBSCRIBED, true);
            if (ownReturn) {
                // A reload of the confirmation must not display the popup again.
                url.searchParams.delete('customer_posted');
                url.hash = '';
                window.history.replaceState(window.history.state, '', url);
                this.open();
            }
            return;
        }

        if (error) {
            if (ownReturn) {
                this.open();
                form.querySelector('input[type="email"]').focus();
            }
            return;
        }

        if (!canShow()) return;
        this.timer = window.setTimeout(() => {
            if (canShow() && !this.$store.dialog.active) this.open();
        }, delay * 1000);
    },

    skipSubmitClose() {
        const skip = this.submitting;
        this.submitting = false;
        return skip;
    },

    open() {
        const dialog = this.$el.closest('dialog');
        this.$store.dialog.open(dialog.dataset.dialogId);
    },

    destroy() {
        window.clearTimeout(this.timer);
        this.dispose();
    },
}));
