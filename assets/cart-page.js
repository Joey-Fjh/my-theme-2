import { define } from 'alpine-adapter';

const NOTE_SAVE_DELAY = 800;

/**
 * The section is replaced after every cart change, so the note a customer is typing and the
 * request order live here, outside the component.
 */
const note = { value: null, saved: null, saving: false, failed: '', selection: null, timer: null };
let page = null;
let queue = Promise.resolve();

/** Run cart requests one after the other, so a line change never races a note save. */
function enqueue(task) {
    const run = queue.then(task);
    queue = run.catch(() => {});
    return run;
}

define('cartPage', () => ({
    errors: {},
    changing: false,
    noteSaving: false,
    noteStatus: '',
    noteError: '',
    _unregisterCartSection: null,

    get busy() {
        // Saving the note must not block the page: the next click is often the checkout button.
        return this.changing || (this.$store.cart.loading && !this.noteSaving);
    },

    init() {
        const sectionId = this.$el?.dataset?.sectionId || '';
        this._unregisterCartSection = this.$store?.cart?.registerSection?.(sectionId) || null;
        page = this;
        this.noteSaving = note.saving;
        this.noteError = note.failed;
        this._restoreNote();
    },

    async changeLine(itemKey, quantity, sectionId) {
        const key = itemKey || 'global';
        this.errors[key] = '';
        this.changing = true;
        this.saveNote();

        try {
            await enqueue(() => this.$store.cart.change(itemKey, quantity, [sectionId]));
        } catch (err) {
            this.errors[key] = this.$store.cart.messageFromError(err);
        } finally {
            this.changing = false;
        }
    },

    onNoteInput(field) {
        note.value = field.value;
        this.noteStatus = '';
        clearTimeout(note.timer);
        note.timer = setTimeout(() => page?.saveNote(), NOTE_SAVE_DELAY);
    },

    saveNote() {
        clearTimeout(note.timer);
        // While a save is on its way, the text it carries may already be out of date.
        if (note.value === null || (note.value === note.saved && !note.saving)) return;

        const cart = this.$store.cart;
        const savedText = this.$refs.note?.dataset.savedText || '';
        enqueue(async () => {
            const { value } = note;
            if (value === note.saved) return;

            note.saving = true;
            if (page) page.noteSaving = true;
            try {
                await cart.update({ note: value });
                note.saved = value;
                note.failed = '';
                if (page && note.value === value) page.noteStatus = savedText;
            } catch (err) {
                // A failed request may still have reached the server.
                note.saved = null;
                note.failed = cart.messageFromError(err);
            }
            note.saving = false;
            if (page) {
                page.noteSaving = false;
                page.noteError = note.failed;
            }
        });
    },

    _restoreNote() {
        const field = this.$refs.note;
        if (!field) return;
        if (note.value === null) {
            note.saved = field.value;
            return;
        }
        field.value = note.value;
        if (!note.selection) return;
        field.focus({ preventScroll: true });
        field.setSelectionRange(...note.selection);
        note.selection = null;
    },

    destroy() {
        const field = this.$refs.note;
        note.selection =
            field && field === document.activeElement
                ? [field.selectionStart, field.selectionEnd]
                : null;
        if (page === this) page = null;
        this._unregisterCartSection?.();
        this._unregisterCartSection = null;
    },
}));
