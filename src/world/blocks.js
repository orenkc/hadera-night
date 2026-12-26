// The city's masonry: a light version of everything, plus full detail streamed in around the rider.
import * as THREE from 'three/webgpu';
import { generate, key, CHUNK } from './bldgen.js';
import { toGeometry } from './geometry.js';
import { LAYER_NOREFLECT } from '../render/materials.js';
const SOLID = ['plaster', 'stone', 'trim', 'shutter', 'roll', 'roof'];
const cat = (A, T) => { const o = new T(A.reduce((s, a) => s + a.length, 0)); let n = 0; for (const a of A) { o.set(a, n); n += a.length; } return o; };
export class Blocks {
  constructor(map, near, shops) {
    this.out = generate(map.buildings, near, shops, false); this.by = {}; for (const b of map.buildings) (this.by[key(b)] ??= { k: key(b), B: [], hi: [], state: 0 }).B.push(b); this.shops = shops; this.queue = []; this.drop = [];
    for (const c of Object.values(this.by)) { let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const b of c.B) for (const p of b.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); } Object.assign(c, { x0, x1, z0, z1, rich: c.B.some(b => b.l < 2) }); }
  }
  /** scene side; M = materials */
  mount(scene, M, far) {
    this.scene = scene; this.M = M; this.r = 105 * far; const g = {}; for (const m of this.out.meshes) (g[m.k] ??= []).push(m);
    for (const [k, L] of Object.entries(g)) {
      const c = this.by[k], S = L.filter(m => SOLID.includes(m.mat)).map(m => m.raw); c.lo = []; let off = 0; const I = S.map(r => { const a = r.i.map(v => v + off); off += r.p.length / 3; return a; });
      const add = (raw, mat, shadow) => { const m = new THREE.Mesh(toGeometry(raw), mat); m.matrixAutoUpdate = false; m.receiveShadow = shadow; m.name = 'lo'; scene.add(m); c.lo.push(m); };
      if (S.length) add({ p: cat(S.map(r => r.p), Float32Array), n: cat(S.map(r => r.n), Int8Array), u: cat(S.map(r => r.u), Float32Array), c: cat(S.map(r => r.c), Uint16Array), i: cat(I, Uint32Array), e: null }, M.far, true); for (const m of L) if (!SOLID.includes(m.mat)) add(m.raw, M[m.mat], false);
    }
    this.out.meshes = null;
    try { this.w = new Worker(new URL('./bldworker.js', import.meta.url), { type: 'module' }); this.w.onmessage = e => this.got(e.data); this.w.onerror = () => { this.w = null; for (const c of Object.values(this.by)) if (c.state === 1) c.state = 0; }; this.w.postMessage({ blocks: Object.fromEntries(Object.values(this.by).filter(c => c.rich).map(c => [c.k, c.B.map(({ pts, ...b }) => b)])), shops: this.shops }); } catch { this.w = null; }
  }
  got({ k, M }) { const c = this.by[k]; if (c.state !== 1) return; c.wait = M.length; for (const m of M) this.queue.push([c, m]); }
  dist(c, x, z) { return Math.hypot(Math.max(c.x0 - x, 0, x - c.x1), Math.max(c.z0 - z, 0, z - c.z1)); }
  /** call every frame; uploads at most `budget` meshes so detail never costs a dropped frame */
  update(x, z, budget = 1) {
    if ((this.tick = (this.tick || 0) + 1) % 10 === 1 || budget > 1) { const need = []; for (const c of Object.values(this.by)) { if (!c.rich) continue; const d = this.dist(c, x, z); if (d < this.r && !c.state) need.push([d, c]); else if (d > this.r + 45 && c.state) { this.swap(c, false); for (const m of c.hi) this.drop.push(m); c.hi = []; c.state = 0; this.queue = this.queue.filter(q => q[0] !== c); } } need.sort((a, b) => a[0] - b[0]); for (const [, c] of need) { c.state = 1; if (this.w) this.w.postMessage({ k: c.k }); else { this.got({ k: c.k, M: generate(c.B, null, this.shops, true).meshes }); break; } } }
    for (let i = 0; i < budget && this.queue.length; i++) { const [c, m] = this.queue.shift(), o = new THREE.Mesh(toGeometry(m.raw), this.M[m.mat]); o.matrixAutoUpdate = false; o.receiveShadow = m.mat !== 'glass' && m.mat !== 'glowdisc'; o.name = 'hi_' + m.mat; o.visible = false; this.scene.add(o); this.M.bindEnv(o); c.hi.push(o); if (!--c.wait) { c.state = 2; this.swap(c, true); } }
    const d = this.drop.pop(); if (d) { this.scene.remove(d); d.geometry.dispose(); }
  }
  swap(c, hi) { for (const m of c.hi) m.visible = hi; for (const m of c.lo) m.visible = !hi; }
  /** reflections and far masonry: keep only what a puddle can resolve */
  mirror(p, far) { for (const c of Object.values(this.by)) { if (!c.lo) continue; const near = this.dist(c, p.x, p.z) < 95 * far, L = near ? 0 : LAYER_NOREFLECT; if (c.layer === L && c.state !== 1 && c.done === c.state) continue; c.layer = L; c.done = c.state; for (const m of c.lo) m.layers.set(m.material === this.M.far ? L : 0); for (const m of c.hi) m.layers.set(m.name === 'hi_glass' || m.name === 'hi_glowdisc' ? 0 : m.name === 'hi_trim' && this.dist(c, p.x, p.z) > 40 ? LAYER_NOREFLECT : L); } }
  get busy() { return this.queue.length > 0 || Object.values(this.by).some(c => c.state === 1); }
  async settle(x, z) { for (let i = 0; i < 400; i++) { this.update(x, z, 40); if (!this.busy) return true; await new Promise(r => setTimeout(r, 15)); } return false; }
}
