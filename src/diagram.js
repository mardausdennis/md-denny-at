import mermaid from 'mermaid';
import DOMPurify from 'dompurify';

mermaid.initialize({
    startOnLoad: false, securityLevel: 'strict', theme: 'dark',
    themeVariables: { background: '#1f1f1f' }, htmlLabels: false,
    flowchart: { htmlLabels: false }, suppressErrorRendering: true,
    logLevel: 'fatal', maxTextSize: 50000, maxEdges: 500
});

// Mermaid measures labels in the live document before returning SVG. Check
// even comments and styles before render; pass the original source unchanged.
const configuration = /^\s*---|%%[^\n{]*\{|\b(?:theme\w*|config|init|securityLevel|htmlLabels)\s*[:=]|(?:^|[\n;])\s*(?:links?\b|cssClass\b|accDescr\s*\{)/im;
const actions = /\b(?:click|href|expression)\b|(?:^|[\n;])\s*(?:call\s+[\w.]+\s*\(|callback\s+\S+\s+\S)|(?:java|vb)script\s*:|(?:https?|ftp|mailto|blob)\s*:|:\/\/|\/\/|\/\*/i;
const resources = /@|[\\`]|!\[|(?:img|image|icon|src)\s*[:=]|(?:image(?:-set)?|src|import)\s*\(|url\s*\((?!#[\w.-]+\))/i;
const entities = /&[#\p{L}]|#(?:\d+|[a-z]+);|ﬂ°|¶ß/iu;
const hexColor = /\b((?:fill|stroke|color|background-color):\s*)#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})(?=;)/gi;
const schema = /\b(?:data|file)\s*:/i;
const field = /^\s*[+#~-]?(?:data|file)\s*:\s+[a-z_]\w*\s*$/i;

function blocked(source) {
    if (source.length > 50000 || configuration.test(source) || actions.test(source) ||
        resources.test(source)) return true;
    const lines = source.split(/\r?\n/);
    const header = lines.find(line => line.trim() && !line.trimStart().startsWith('%%')) ?? '';
    const classes = /^\s*classDiagram(?:-v2)?\b/i.test(header);
    const annotations = classes || /^\s*stateDiagram(?:-v2)?\b/i.test(header);
    for (const line of lines) {
        if (schema.test(line) && !(classes && field.test(line))) return true;
        if (!classes && /(?:^|;)\s*class\b/i.test(line)) return true;
        if (/(?:^|;)\s*(?:style|classDef|linkStyle)\b/i.test(line) && /[{}]/.test(line)) return true;
        // Only a style declaration can end a hex color with a semicolon.
        const checked = /^\s*(?:style|classDef)\b/i.test(line) ? line.replace(hexColor, '$1color') : line;
        if (entities.test(checked)) return true;
        const label = annotations ? line.replace(/<<\p{L}+>>/gu, '') : line;
        if (/<<|<(?!br\s*\/?>)\s*[\/!a-z]/i.test(label)) return true;
    }
    return false;
}
let serial = 0;

function showNotice(code, stage) {
    const note = document.createElement('p');
    note.className = 'diagram-note';
    note.dataset.stage = stage;
    note.textContent = 'Dieses Diagramm bleibt zur Sicherheit als Quelltext sichtbar.';
    code.parentElement.after(note);
}

export async function diagram(code, source) {
    if (blocked(source)) return showNotice(code, 'Vorfilter');
    const id = `diagram-${++serial}`;
    let svg;
    try {
        ({ svg } = await mermaid.render(id, source));
    } finally {
        document.getElementById('d' + id)?.remove();
    }
    if (!code.isConnected) return;
    const fragment = DOMPurify.sanitize(svg, {
        USE_PROFILES: { svg: true }, RETURN_DOM_FRAGMENT: true,
        FORBID_TAGS: ['a', 'image', 'foreignObject', 'use', 'script', 'animate', 'set'],
        FORBID_ATTR: ['href', 'xlink:href', 'src']
    });
    const diagram = fragment.querySelector('svg');
    if (!diagram || diagram.querySelector('a,image,foreignObject,use,script')) return showNotice(code, 'SVG-Filter');
    // Only same-document fragment references (arrowheads, markers) are needed.
    for (const element of [diagram, ...diagram.querySelectorAll('*')]) {
        const values = Array.from(element.attributes, attr => {
            // Never rewrite label text or style sheets.
            const value = attr.value.replace(/url\("(#[\w.-]+)"\)/g, 'url($1)');
            if (value !== attr.value) attr.value = value;
            return value;
        });
        if (element.localName === 'style') values.push(element.textContent);
        if (values.some(value => /@import|url\((?!#[\w.-]+\)|"#[\w.-]+"\))/i.test(value))) {
            return showNotice(code, 'SVG-Filter');
        }
    }
    code.parentElement.replaceWith(diagram);
}
