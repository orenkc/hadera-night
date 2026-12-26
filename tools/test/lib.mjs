import { createRequire } from 'node:module'; import { createServer } from 'vite';
const { chromium } = createRequire(import.meta.url)('playwright');
export async function open({ webgl = false, w = 1280, h = 720, q = 'high', dpr = 1, params = 'manual&test', url } = {}) {
  const srv = url ? null : await createServer({ logLevel: "silent", cacheDir: `node_modules/.vite-${process.pid}`, server: { port: 0, hmr: false } }); if (srv) await srv.listen();
  const base = url || srv.resolvedUrls.local[0], b = await chromium.launch({ args: ['--enable-unsafe-webgpu', '--use-webgpu-adapter=swiftshader', '--use-angle=swiftshader', '--use-vulkan=swiftshader', '--enable-features=Vulkan', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: w, height: h } }), log = []; p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') log.push(m.type() + ': ' + m.text().slice(0, 900)); }); p.on('pageerror', e => log.push('pageerror: ' + String(e?.stack || e?.message || JSON.stringify(e)).slice(0, 900)));
  const t = Date.now(); await p.goto(`${base}?q=${q}&dpr=${dpr}&${params}${webgl ? '&webgl' : ''}`); let err = null; const broke = new Promise(r => { p.on('response', q => q.status() >= 400 && r(`HTTP ${q.status()} ${q.url()}`)); p.on('pageerror', e => r(String(e?.message || e))); });   // fail fast
  err = await Promise.race([broke, p.waitForFunction(() => document.documentElement.dataset.ready || /נכשלה/.test(document.getElementById('loadMsg').textContent), null, { timeout: 170000 }).then(() => null, e => e.message)]);
  return { p, b, log, err, ms: Date.now() - t, close: async () => { await b.close(); await srv?.close(); } };
}
