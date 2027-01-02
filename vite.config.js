import { defineConfig } from 'vite'; import { createHash } from 'node:crypto'; import { readFileSync, readdirSync } from 'node:fs';
// players can only share a match when they run the same rules, so the rules carry a fingerprint
const rules = createHash('sha1'); for (const f of readdirSync('steel/src/sim').sort()) rules.update(readFileSync('steel/src/sim/' + f));
// two games share this site: the delivery rider at the root and the strategy game under /steel/
export default defineConfig({ base: './', define: { __RULES__: JSON.stringify(rules.digest('hex').slice(0, 10)) }, build: { target: 'esnext', chunkSizeWarningLimit: 4000, rollupOptions: { input: { main: 'index.html', steel: 'steel/index.html' } } }, server: { hmr: false } });
