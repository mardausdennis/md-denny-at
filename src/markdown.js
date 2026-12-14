import { Marked } from 'marked';
import DOMPurify from 'dompurify';

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = text => text.replace(/[&<>"']/g, c => entities[c]);

function absoluteLink(value) {
    if (!/^(?:https?:\/\/|mailto:)[^\s\\]/i.test(value) || /[\x00-\x20\x7f\\]/.test(value)) return false;
    try {
        return ['http:', 'https:', 'mailto:'].includes(new URL(value).protocol);
    } catch {
        return false;
    }
}

const purifier = DOMPurify(window);
purifier.addHook('afterSanitizeAttributes', node => {
    if (node.hasAttribute('align') && (!['TH', 'TD'].includes(node.nodeName) ||
        !['left', 'center', 'right'].includes(node.getAttribute('align')))) {
        node.removeAttribute('align');
    }
    if (node.nodeName === 'A') {
        if (!absoluteLink(node.getAttribute('href') ?? '')) {
            node.removeAttribute('href');
            return;
        }
        node.setAttribute('target', '_blank');
        node.setAttribute('rel', 'noopener noreferrer');
    }
    if (node.nodeName === 'INPUT') {
        node.type = 'checkbox';
        node.disabled = true;
    }
});

// Match paths only during inline lexing, never in code, URLs or diagram source.
const windowsPath = {
    name: 'windowsPath', level: 'inline',
    start(src) { return src.search(/(?:\b[A-Za-z]:\\|\\\\)/); },
    tokenizer(src) {
        const raw = /^(?:[A-Za-z]:\\|\\\\)[^\s`<>]+/.exec(src)?.[0];
        if (raw) return { type: 'windowsPath', raw };
    },
    renderer({ raw }) { return escape(raw); }
};

export function renderMarkdown(text, output) {
    const blocks = [];
    const parser = new Marked({
        gfm: true, breaks: true, extensions: [windowsPath],
        walkTokens(token) {
            // Marked treats text inside inline HTML as already escaped.
            if (token.type === 'text') token.escaped = false;
        },
        renderer: {
            html({ raw }) { return escape(raw); },
            heading({ depth, tokens }) {
                const h = Math.min(4, Math.max(2, depth));
                return `<h${h}>${this.parser.parseInline(tokens)}</h${h}>`;
            },
            link({ href, tokens }) {
                const label = this.parser.parseInline(tokens);
                return absoluteLink(href) ? `<a href="${escape(href)}">${label}</a>` : label;
            },
            image({ text }) { return `[Bild: ${escape(text)}]`; },
            code({ lang, text }) {
                blocks.push({ lang: lang?.split(/\s/)[0].toLowerCase(), text });
                return `<pre><code>${escape(text)}</code></pre>`;
            }
        }
    });
    try {
        const fragment = purifier.sanitize(parser.parse(text), {
            ALLOWED_TAGS: ['p', 'br', 'hr', 'strong', 'em', 'del', 'ul', 'ol', 'li', 'blockquote',
                'table', 'thead', 'tbody', 'tr', 'th', 'td', 'input', 'a', 'h2', 'h3', 'h4', 'pre', 'code'],
            ALLOWED_ATTR: ['href', 'checked', 'disabled', 'type', 'start', 'align'],
            ALLOW_DATA_ATTR: false, ALLOW_ARIA_ATTR: false, RETURN_DOM_FRAGMENT: true
        });
        output.replaceChildren(fragment);
    } catch {
        output.textContent = text;
        return;
    }
    // Render plain code immediately. A later edit detaches these exact nodes.
    output.querySelectorAll('pre > code').forEach((code, index) => {
        const block = blocks[index];
        if (block?.lang) decorate(code, block);
    });
}

async function decorate(code, { lang, text }) {
    try {
        if (lang === 'mermaid') {
            const { diagram } = await import('./diagram.js');
            if (code.isConnected) await diagram(code, text);
        } else {
            const { highlight } = await import('./highlight.js');
            if (code.isConnected) await highlight(code, lang, text);
        }
    } catch {
        // Never log a parser exception: its message can contain the document.
        if (!code.isConnected) return;
        const note = document.createElement('p');
        note.className = 'diagram-note';
        note.dataset.stage = lang === 'mermaid' ? 'Mermaid' : 'Shiki';
        note.textContent = 'Darstellung nicht möglich. Der Quelltext bleibt sichtbar.';
        code.parentElement.after(note);
    }
}
