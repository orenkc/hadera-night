import { defineConfig } from 'vite';
// two games share this site: the delivery rider at the root and the strategy game under /steel/
export default defineConfig({ base: './', build: { target: 'esnext', chunkSizeWarningLimit: 4000, rollupOptions: { input: { main: 'index.html', steel: 'steel/index.html' } } }, server: { hmr: false } });
