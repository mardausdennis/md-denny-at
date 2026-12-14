import * as monaco from 'monaco-editor/editor/editor.api.js';
import 'monaco-editor/languages/definitions/markdown/register.js';
import 'monaco-editor/editor/contrib/placeholderText/browser/placeholderText.contribution.js';
import 'monaco-editor/editor/contrib/clipboard/browser/clipboard.js';
import EditorWorker from 'monaco-editor/editor/editor.worker.js?worker';
import { renderMarkdown } from './markdown.js';

self.MonacoEnvironment = { getWorker: () => new EditorWorker() };
monaco.editor.defineTheme('dark-modern', {
    base: 'vs-dark', inherit: true, rules: [],
    colors: {
        'editor.background': '#1f1f1f', 'editor.foreground': '#cccccc',
        'editorLineNumber.foreground': '#6e7681', 'editorLineNumber.activeForeground': '#cccccc',
        'editor.placeholder.foreground': '#b2b2b2', 'editor.selectionBackground': '#264f78'
    }
});

const key = 'md-denny-at:text';
const status = document.querySelector('#status');
const output = document.querySelector('#output');
const preview = document.querySelector('#preview');
const sync = document.querySelector('#sync-scroll-checkbox');
const fileInput = document.querySelector('#open-file-input');
let noticeTimer;
function notify(message) {
    clearTimeout(noticeTimer);
    status.textContent = message;
    noticeTimer = setTimeout(() => { status.textContent = ''; }, 4000);
}

let initial = '';
try {
    initial = localStorage.getItem(key) ?? '';
} catch {
    notify('Der Browser blockiert den lokalen Speicher.');
}
const editor = monaco.editor.create(document.querySelector('#editor'), {
    value: initial, language: 'markdown', theme: 'dark-modern', ariaLabel: 'Markdown',
    placeholder: 'Markdown hier einfügen', fontSize: 14,
    fontFamily: 'Consolas, "Cascadia Code", "SFMono-Regular", Menlo, monospace',
    lineNumbers: 'on', minimap: { enabled: false }, wordWrap: 'on', automaticLayout: true,
    scrollBeyondLastLine: false, padding: { top: 12, bottom: 12 }, links: false,
    quickSuggestions: false, suggestOnTriggerCharacters: false, hover: { enabled: false },
    unicodeHighlight: { ambiguousCharacters: false, nonBasicASCII: false },
    copyWithSyntaxHighlighting: false, folding: false, stickyScroll: { enabled: false },
    dropIntoEditor: { enabled: false }, pasteAs: { enabled: false },
    autoIndent: 'none', formatOnPaste: false, autoClosingBrackets: 'never', autoClosingQuotes: 'never',
    editContext: false, renderWhitespace: 'selection', tabFocusMode: true
});
initial = '';
// Some input methods insert a whole document as a single text event. Avoid
// replaying it character by character, including a storage write per character.
editor.getDomNode().addEventListener('beforeinput', event => {
    if (event.inputType !== 'insertText' || event.isComposing || !event.cancelable ||
        !editor.hasTextFocus() || !event.data?.includes('\n')) return;
    const edits = editor.getSelections().map(range => ({ range, text: event.data, forceMoveMarkers: true }));
    editor.pushUndoStop();
    if (editor.executeEdits('multiline-input', edits)) {
        event.preventDefault();
        editor.pushUndoStop();
        editor.revealPositionInCenterIfOutsideViewport(editor.getPosition());
    }
}, true);
let revision = 0;
let pendingFrame;
function update() {
    const text = editor.getValue();
    revision++;
    cancelAnimationFrame(pendingFrame);
    try {
        if (text) localStorage.setItem(key, text);
        else localStorage.removeItem(key);
    } catch {
        notify(text ? 'Speichern fehlgeschlagen. Kopiere den Text vor dem Schließen.'
            : 'Lokales Löschen fehlgeschlagen. Lösche die Websitedaten im Browser.');
    }
    if (!text) {
        output.replaceChildren();
        return;
    }
    pendingFrame = requestAnimationFrame(() => renderMarkdown(text, output));
}
editor.onDidChangeModelContent(update);
renderMarkdown(editor.getValue(), output);

document.querySelector('#clear-button').addEventListener('click', () => {
    // setValue resets undo history. Its change event only removes the key.
    if (editor.getValue()) editor.setValue('');
    else update();
    preview.scrollTop = 0;
    editor.focus();
});
document.querySelector('#open-button').addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    const before = ++revision;
    try {
        const text = await file.text();
        if (before !== revision) return;
        editor.setValue(text);
        preview.scrollTop = 0;
        editor.focus();
    } catch {
        notify('Datei konnte nicht gelesen werden.');
    }
});
document.querySelector('#copy-button').addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(editor.getValue());
        notify('Markdown kopiert.');
    } catch {
        notify('Kopieren blockiert. Markiere den Text und kopiere ihn per Tastatur.');
    }
});

function alignScroll() {
    if (!sync.checked) return;
    const range = editor.getScrollHeight() - editor.getLayoutInfo().height;
    preview.scrollTop = range > 0 ? editor.getScrollTop() / range * (preview.scrollHeight - preview.clientHeight) : 0;
}
editor.onDidScrollChange(alignScroll);
sync.addEventListener('change', alignScroll);
new ResizeObserver(alignScroll).observe(output);

const divider = document.querySelector('#split-divider');
const container = document.querySelector('#container');
function split(percent) {
    const width = Math.min(80, Math.max(20, Math.round(percent)));
    container.style.setProperty('--split', `${width}%`);
    divider.setAttribute('aria-valuenow', width);
}
divider.addEventListener('pointerdown', e => divider.setPointerCapture(e.pointerId));
divider.addEventListener('pointermove', e => {
    if (divider.hasPointerCapture(e.pointerId)) split(100 * e.clientX / container.clientWidth);
});
divider.addEventListener('dblclick', () => split(50));
divider.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'Home'].includes(e.key)) return;
    e.preventDefault();
    const current = Number(divider.getAttribute('aria-valuenow'));
    split(e.key === 'Home' ? 50 : current + (e.key === 'ArrowLeft' ? -5 : 5));
});
