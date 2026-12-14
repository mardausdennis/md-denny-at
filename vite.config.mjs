import { readFileSync } from 'node:fs';
import { notices } from './scripts/notices.mjs';

const headers = Object.fromEntries(readFileSync('public/_headers', 'utf8').trim().split(/\r?\n/).slice(1).map(line => {
    const colon = line.indexOf(':');
    return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
}));

export default {
    envFile: false,
    server: { hmr: false, headers },
    preview: { headers },
    build: { modulePreload: { polyfill: false }, assetsInlineLimit: 0 },
    plugins: [{
        name: 'distribution-notices', apply: 'build',
        generateBundle() {
            this.emitFile({ type: 'asset', fileName: 'THIRD-PARTY-NOTICES.txt', source: notices() });
        }
    }]
};
