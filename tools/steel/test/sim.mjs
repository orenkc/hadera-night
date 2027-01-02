// Plays whole matches without a browser: two copies must stay identical, a save must continue identically, somebody must win.
import { World } from '../../../steel/src/sim/world.js'; import { UNITS, ERAS, TPS } from '../../../steel/src/sim/data.js';
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith(k + '=')); return a ? +a.split('=')[1] : d; };
const n = arg('players', 2), set = { size: arg('size', 0), type: arg('type', 0), seed: arg('seed', 7), era: arg('era', 0), res: arg('res', 0), pop: arg('pop', 120), players: Array.from({ length: n }, (_, i) => ({ name: 'P' + i, color: i, team: i, ai: true, lvl: arg('lvl' + i, arg('lvl', 1)) })) };
const min = arg('min', 40), twin = arg('twin', 1); let a = new World(set), b = twin ? new World(set) : null, worst = 0, sumMs = 0; const shots = [];
const t0 = performance.now();
for (let i = 0; i < min * 60 * TPS && !a.over; i++) {
  const t = performance.now(); a.tick(); const d = performance.now() - t; worst = Math.max(worst, d); sumMs += d; for (const e of a.ev) { if (e.e === 'era') console.log(`${(a.t / 600).toFixed(1)}m P${e.p} -> ${e.era}`); if (e.e === 'defeat') console.log(`${(a.t / 600).toFixed(1)}m P${e.p} out`); }
  if (b) { b.tick(); if (i % 50 === 0 && a.sum() !== b.sum()) { console.log('DESYNC at', a.t); process.exit(1); } if (i % 3000 === 2999) { b = World.load(JSON.parse(JSON.stringify(b.save()))); if (a.sum() !== b.sum()) { console.log('SAVE differs', a.t); process.exit(1); } } }
  if (a.t % (arg('every', 120) * TPS) === 0) console.log(`${(a.t / 600).toFixed(0)}m`, a.P.map(p => { const u = a.list.filter(e => e.p === p.i && e.k === 'u'), w = u.filter(e => e.t === 'wrk'), m = {}; for (const e of u) if (e.t !== 'wrk') m[e.t] = (m[e.t] || 0) + 1; return `P${p.i}[e${p.era} pop${p.pop}/${p.cap} w${w.length} idle${w.filter(e => e.o.t === 'idle').length} res${p.res.map(Math.round)} k${p.st.k} ${p.ai.mode || ''} ${JSON.stringify(m).replace(/"/g, '')}]`; }).join('\n    '));
}
console.log(a.over ? `winner team ${a.over.team} after ${(a.over.t / 600).toFixed(1)} min` : 'no winner', `| avg tick ${(sumMs / a.t).toFixed(2)}ms worst ${worst.toFixed(0)}ms | save ${(JSON.stringify(a.save()).length / 1024).toFixed(0)}KB | wall ${((performance.now() - t0) / 1000).toFixed(0)}s`);
