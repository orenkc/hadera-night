// Builds facades for one city block at a time, off the main thread: 'lo' = light version, otherwise full detail.
import { generate } from './bldgen.js';
let blocks, shops; const SOLID = ['plaster', 'stone', 'trim', 'shutter', 'roll', 'roof'], cat = (A, T) => { const o = new T(A.reduce((s, a) => s + a.length, 0)); let n = 0; for (const a of A) { o.set(a, n); n += a.length; } return o; };
export function job(list, shops, hi) {
  const o = generate(list, null, shops, hi); if (hi) return { M: o.meshes.map(m => ({ mat: m.mat, raw: m.raw })) };
  // light version: all masonry in one mesh
  const S = o.meshes.filter(m => SOLID.includes(m.mat)).map(m => m.raw), M = o.meshes.filter(m => !SOLID.includes(m.mat)).map(m => ({ mat: m.mat, raw: m.raw })); let off = 0; const I = S.map(r => { const a = r.i.map(v => v + off); off += r.p.length / 3; return a; }); if (S.length) M.push({ mat: 'far', raw: { p: cat(S.map(r => r.p), Float32Array), n: cat(S.map(r => r.n), Int8Array), u: cat(S.map(r => r.u), Float32Array), c: cat(S.map(r => r.c), Uint16Array), i: cat(I, Uint32Array), e: null } }); return { M, ac: o.ac, boiler: o.boiler, planter: o.planter.filter(p => p[1] >= 1) };
}
if (typeof WorkerGlobalScope !== 'undefined') onmessage = ({ data: d }) => { if (d.blocks) { blocks = d.blocks; shops = d.shops; return; } const o = job(blocks[d.k], shops, d.hi), t = []; for (const m of o.M) for (const v of Object.values(m.raw)) if (v?.buffer) t.push(v.buffer); postMessage({ k: d.k, hi: d.hi, ...o }, t); };
