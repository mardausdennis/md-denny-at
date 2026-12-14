import mermaid from 'mermaid';
import DOMPurify from 'dompurify';

mermaid.initialize({
    startOnLoad: false, securityLevel: 'strict', theme: 'dark',
    themeVariables: { background: '#1f1f1f' }, htmlLabels: false,
    flowchart: { htmlLabels: false }, suppressErrorRendering: true,
    logLevel: 'fatal', maxTextSize: 50000, maxEdges: 500
});

// Mermaid measures labels in the live document before returning SVG. Refuse
// configuration, external resources and styling syntax BEFORE calling render.
const directives = /(?:^|[\n;])\s*(?:---|click|link(?:s|Style)?|style|classDef|class|cssClass|callback|href|accDescr\s*\{)\b/im;
const resources = /%%|^\s*---|@|[\\&`]|#(?:\d+|[a-z]+);|(?:url|image|image-set|src|import)\s*\(|(?:img|image|href|icon|themeCSS)\s*[:=]|:\/\/|!\[|<\s*\/?[a-z]/im;
let serial = 0;

export async function diagram(code, source) {
    if (source.length > 50000 || directives.test(source) || resources.test(source)) {
        code.title = 'Dieses Diagramm bleibt zur Sicherheit als Quelltext sichtbar.';
        return;
    }
    const id = `diagram-${++serial}`;
    const { svg } = await mermaid.render(id, source);
    if (!code.isConnected) return;
    const fragment = DOMPurify.sanitize(svg, {
        USE_PROFILES: { svg: true }, RETURN_DOM_FRAGMENT: true,
        FORBID_TAGS: ['a', 'image', 'foreignObject', 'use', 'script', 'animate', 'set'],
        FORBID_ATTR: ['href', 'xlink:href', 'src']
    });
    const diagram = fragment.querySelector('svg');
    if (!diagram || diagram.querySelector('a,image,foreignObject,use,script')) return;
    // Only same-document fragment references (arrowheads, markers) are needed.
    for (const element of [diagram, ...diagram.querySelectorAll('*')]) {
        const values = Array.from(element.attributes, attr => attr.value);
        if (element.localName === 'style') values.push(element.textContent);
        if (values.some(value => /@import|url\(\s*(?!#)/i.test(value))) return;
    }
    code.parentElement.replaceWith(diagram);
}
