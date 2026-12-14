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
const actions = /\b(?:click|href|call|callback|expression)\b|(?:java|vb)script\s*:|(?:https?|ftp|file|data|mailto|blob)\s*:|:\/\/|\/\/|\/\*/i;
const resources = /@|[\\`]|!\[|(?:img|image|icon|src)\s*[:=]|(?:image(?:-set)?|src|import)\s*\(|url\s*\((?!#[\w.-]+\))/i;
const entities = /&(?:#|[a-z][a-z\d]*;)|#(?:\d+|[a-z]+);/i;
const hexColor = /\b((?:fill|stroke|color|background-color):\s*)#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})(?=;)/gi;

function blocked(source) {
    if (source.length > 50000 || configuration.test(source) || actions.test(source) ||
        resources.test(source)) return true;
    // In a style declaration the semicolon can terminate a hex color.
    if (entities.test(source.replace(hexColor, '$1color'))) return true;
    // Keep arrow syntax, but only allow plain line breaks as label markup.
    if (/<(?!br\s*\/?>)\s*[\/!a-z]/i.test(source)) return true;
    if (/(?:^|[\n;])\s*class\b/i.test(source) && !/^\s*(?:%%[^\n]*\n\s*)*classDiagram\b/i.test(source)) return true;
    return false;
}
let serial = 0;

function showNotice(code) {
    const note = document.createElement('p');
    note.className = 'diagram-note';
    note.textContent = 'Dieses Diagramm bleibt zur Sicherheit als Quelltext sichtbar.';
    code.parentElement.after(note);
}

export async function diagram(code, source) {
    if (blocked(source)) return showNotice(code);
    const id = `diagram-${++serial}`;
    const { svg } = await mermaid.render(id, source);
    if (!code.isConnected) return;
    // Mermaid serializes the same local paint reference with and without
    // quotes. Canonicalize only that exact fragment syntax before sanitizing.
    const canonical = svg.replace(/url\("(#[\w.-]+)"\)/g, 'url($1)');
    const fragment = DOMPurify.sanitize(canonical, {
        USE_PROFILES: { svg: true }, RETURN_DOM_FRAGMENT: true,
        FORBID_TAGS: ['a', 'image', 'foreignObject', 'use', 'script', 'animate', 'set'],
        FORBID_ATTR: ['href', 'xlink:href', 'src']
    });
    const diagram = fragment.querySelector('svg');
    if (!diagram || diagram.querySelector('a,image,foreignObject,use,script')) return showNotice(code);
    // Only same-document fragment references (arrowheads, markers) are needed.
    for (const element of [diagram, ...diagram.querySelectorAll('*')]) {
        const values = Array.from(element.attributes, attr => attr.value);
        if (element.localName === 'style') values.push(element.textContent);
        if (values.some(value => /@import|url\(\s*(?!#)/i.test(value))) return showNotice(code);
    }
    code.parentElement.replaceWith(diagram);
}
