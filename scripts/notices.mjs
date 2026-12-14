import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Include transitive runtime packages too, even when only a grammar is used.
export function notices() {
    const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
    const sections = ['Third-party software',
        'elkjs source (EPL-2.0): https://github.com/kieler/elkjs',
        'The preview uses independently written CSS. Kilo Code (MIT) served as a visual reference only.'];
    for (const [dir, pkg] of Object.entries(lock.packages)) {
        if (!dir || pkg.dev || (pkg.optional && !existsSync(dir))) continue;
        const files = readdirSync(dir).filter(name => /^(?:licen[cs]e|notice|thirdpartynotices)(?:[.-].*)?$/i.test(name));
        if (!files.length) throw new Error(`Missing license: ${dir}`);
        sections.push(`${dir.split('node_modules/').pop()} ${pkg.version} (${pkg.license ?? 'siehe Text'})`);
        for (const name of files) sections.push(readFileSync(join(dir, name), 'utf8').trim());
    }
    return sections.join('\n\n') + '\n';
}
