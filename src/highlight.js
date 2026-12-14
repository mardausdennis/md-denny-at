import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

const grammars = new Map([
    ['typescript', () => import('shiki/langs/typescript.mjs')],
    ['javascript', () => import('shiki/langs/javascript.mjs')],
    ['json', () => import('shiki/langs/json.mjs')],
    ['bash', () => import('shiki/langs/bash.mjs')],
    ['powershell', () => import('shiki/langs/powershell.mjs')],
    ['python', () => import('shiki/langs/python.mjs')],
    ['css', () => import('shiki/langs/css.mjs')],
    ['html', () => import('shiki/langs/html.mjs')],
    ['yaml', () => import('shiki/langs/yaml.mjs')],
    ['sql', () => import('shiki/langs/sql.mjs')],
    ['diff', () => import('shiki/langs/diff.mjs')],
    ['markdown', () => import('shiki/langs/markdown.mjs')],
    ['go', () => import('shiki/langs/go.mjs')],
    ['rust', () => import('shiki/langs/rust.mjs')],
    ['java', () => import('shiki/langs/java.mjs')],
    ['csharp', () => import('shiki/langs/csharp.mjs')]
]);
const aliases = new Map(Object.entries({
    ts: 'typescript', js: 'javascript', sh: 'bash', shell: 'bash', ps1: 'powershell', pwsh: 'powershell',
    py: 'python', yml: 'yaml', md: 'markdown', rs: 'rust', cs: 'csharp', 'c#': 'csharp'
}));
const theme = {
    name: 'dark-modern', type: 'dark',
    colors: { 'editor.foreground': '#cccccc', 'editor.background': '#1f1f1f' },
    tokenColors: [
        { scope: ['keyword', 'storage', 'markup.inserted'], settings: { foreground: '#4daafc' } },
        { scope: ['string', 'entity.name.tag', 'markup.deleted'], settings: { foreground: '#ce9178' } },
        { scope: 'comment', settings: { foreground: '#9d9d9d' } },
        { scope: ['constant.numeric', 'constant.language', 'entity.name.function'], settings: { foreground: '#b5cea8' } },
        { scope: ['variable.other.property', 'support.type.property-name', 'entity.other.attribute-name'], settings: { foreground: '#c586c0' } },
        { scope: ['entity.name.type', 'support.type', 'storage.type.primitive'], settings: { foreground: '#4a90e2' } },
        { scope: 'variable', settings: { foreground: '#cccccc' } }
    ]
};
const engine = createHighlighterCore({ themes: [theme], engine: createJavaScriptRegexEngine() });
const loaded = new Map();

export async function highlight(code, language, text) {
    const lang = aliases.get(language) ?? language;
    if (!grammars.has(lang)) return;
    const highlighter = await engine;
    if (!loaded.has(lang)) loaded.set(lang, highlighter.loadLanguage(grammars.get(lang)()));
    await loaded.get(lang);
    if (!code.isConnected) return;
    const fragment = document.createDocumentFragment();
    const { tokens } = highlighter.codeToTokens(text, { lang, theme: theme.name });
    tokens.forEach((line, i) => {
        if (i) fragment.append('\n');
        for (const token of line) {
            const span = document.createElement('span');
            span.style.color = token.color;
            span.textContent = token.content;
            fragment.append(span);
        }
    });
    code.replaceChildren(fragment);
}
