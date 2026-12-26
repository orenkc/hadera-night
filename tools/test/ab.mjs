// A/B crops: node tools/test/ab.mjs <out.png> <view> <px,py,zoom> "<js using G>" "<js>" ...   (view centre in 960x540 px)
import { open } from './lib.mjs'; import { execFileSync } from 'node:child_process'; import { VIEWS } from './views.mjs';
const [out, view, at, ...js] = process.argv.slice(2), [px, py, zoom] = at.split(',').map(Number), g = await open({ w: 480, h: 270 }), v = VIEWS[view], F = [];
await g.p.evaluate(v => { const G = __game, r = G.ride; G.start(); r.place(...v.r.slice(0, 3)); r.apply(0); G.cam.fixed = v.c || null; G.cam.snap(); G.bot = () => ({ gas: 0, brake: 0, steer: 0 }); document.getElementById('hud').hidden = true; }, v);
for (const [i, s] of ['', ...js].entries()) {
  await g.p.evaluate(async ([s, px, py, zoom]) => { const G = __game; (0, eval)('G=>{' + s + '}')(G); G.camera.setViewOffset(960, 540, px - 480 / zoom, py - 270 / zoom, 960 / zoom, 540 / zoom); G.frame(0); G.cull(true); G.frame(0); await G.renderer.backend.device?.queue.onSubmittedWorkDone(); await new Promise(q => requestAnimationFrame(() => requestAnimationFrame(q))); }, [s, px, py, zoom]).catch(e => console.log('ERR', e.message.slice(0, 300)));
  F.push(`${out}.${i}.png`); await g.p.screenshot({ path: F.at(-1) });
}
[...new Set(g.log)].slice(0, 4).forEach(l => console.log(l.slice(0, 300))); execFileSync('montage', [...F, '-tile', '2x', '-geometry', '+4+4', out]); await g.close(); process.exit(0);
