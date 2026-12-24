import { define } from 'alpine-adapter';

const FIELDS = ['email', 'name', 'message', 'send_on'];
const REFS = { email: 'email', name: 'name', message: 'message', send_on: 'sendOn' };

/** Recipient fields of a gift card. `BuyButtons` calls `validate`, `showServerErrors` and `reset`. */
define('GiftCardRecipient', () => ({
    jsReady: false,
    enabled: false,
    showErrorSummary: false,
    statusText: '',
    _copy: {},

    init() {
        const { dataset } = this.$el;
        this._copy = {
            expanded: dataset.expandedText || '',
            collapsed: dataset.collapsedText || '',
            emailBlank: dataset.emailBlankText || '',
            invalid: {
                email: dataset.emailInvalidText || '',
                name: dataset.nameTooLongText || '',
                message: dataset.messageTooLongText || '',
                send_on: dataset.sendOnInvalidText || '',
            },
        };
        this._maxName = Number(dataset.maxName) || 255;
        this._maxMessage = Number(dataset.maxMessage) || 200;

        this.enabled = dataset.hasErrors === 'true';
        this.showErrorSummary = this.enabled;
        this.$refs.offset.value = String(new Date().getTimezoneOffset());
        this.jsReady = true;
    },

    onToggle() {
        if (!this.enabled) this._clearFields();
        this.statusText = this.enabled ? this._copy.expanded : this._copy.collapsed;
    },

    validate() {
        this.clearErrors();
        if (!this.enabled) return true;

        const { email, name, message, sendOn } = this.$refs;
        const errors = {};

        email.value = email.value.trim();
        if (!email.value) {
            errors.email = this._copy.emailBlank;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            errors.email = this._copy.invalid.email;
        }
        if (name.value.length > this._maxName) errors.name = this._copy.invalid.name;
        if (message.value.length > this._maxMessage) errors.message = this._copy.invalid.message;
        // A half-typed date reads as an empty value, so ask the browser as well.
        const date = sendOn.value;
        const outOfRange = date && (date < sendOn.min || date > sendOn.max);
        if (sendOn.validity.badInput || outOfRange || (date && !/^\d{4}-\d{2}-\d{2}$/.test(date))) {
            errors.send_on = this._copy.invalid.send_on;
        }

        this._showErrors(errors);
        return Object.keys(errors).length === 0;
    },

    /**
     * Show the field errors of a rejected add to cart.
     * @param {object} err
     * @returns {boolean} Whether the rejection concerned these fields.
     */
    showServerErrors(err) {
        const source = err?.data?.errors;
        if (!this.enabled || !source || typeof source !== 'object') return false;

        const errors = {};
        FIELDS.forEach((key) => {
            if (!source[key]) return;
            // Shopify answers with a full sentence, except for the email ("is invalid").
            errors[key] =
                key === 'email' ? this._copy.invalid.email : [].concat(source[key]).join(' ');
        });
        this.clearErrors();
        this._showErrors(errors);
        return Object.keys(errors).length > 0;
    },

    reset() {
        if (!this.enabled) return;
        this.enabled = false;
        this._clearFields();
        this.statusText = '';
    },

    clearErrors() {
        this.showErrorSummary = false;
        this.$refs.errorList.replaceChildren();
        FIELDS.forEach((key) => {
            this.$refs[REFS[key]].removeAttribute('aria-invalid');
            this.$refs[`${REFS[key]}Error`].textContent = '';
        });
    },

    _clearFields() {
        FIELDS.forEach((key) => {
            this.$refs[REFS[key]].value = '';
        });
        this.clearErrors();
    },

    _showErrors(errors) {
        const keys = Object.keys(errors);
        if (!keys.length) return;

        keys.forEach((key) => {
            const field = this.$refs[REFS[key]];
            field.setAttribute('aria-invalid', 'true');
            this.$refs[`${REFS[key]}Error`].textContent = errors[key];

            const link = document.createElement('a');
            link.href = `#${field.id}`;
            link.textContent = errors[key];
            const item = document.createElement('li');
            item.append(link);
            this.$refs.errorList.append(item);
        });

        this.showErrorSummary = true;
        this.$nextTick(() => this.$refs.errorSummary.focus());
    },
}));
