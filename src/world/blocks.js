// The city's masonry in three tiers: silhouettes to the horizon, light facades around you, full detail next to you.
import * as THREE from 'three/webgpu';
import { key, silhouettes } from './bldgen.js';
import { job } from './bldworker.js';
import { toGeometry } from './geometry.js';
import { LAYER_NOREFLECT } from '../render/materials.js';
export class Blocks {
  constructor(map, shops) {
    this.by = {}; this.shops = shops; this.queue = []; this.drop = []; for (const b of map.buildings) (this.by[key(b)] ??= { k: key(b), B: [], lo: [], hi: [], sLo: 0, sHi: 0 }).B.push(b); this.all = Object.values(this.by);
    for (const c of this.all) { let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const b of c.B) for (const p of b.pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); } Object.assign(c, { x0, x1, z0, z1, rich: c.B.some(b => b.l < 2) }); } this.map = map;
  }
  mount(scene, M, { loR, hiR, mirrorR, phone }, hooks) {
    Object.assign(this, { scene, M, loR, hiR, mirrorR, hooks, phone, trimR: phone ? -1 : 40 }); for (const raw of silhouettes(this.map.buildings)) { const m = new THREE.Mesh(toGeometry(raw), M.skyline); m.matrixAutoUpdate = false; m.name = 'skyline'; scene.add(m); const c = new THREE.Mesh(m.geometry, M.far); c.layers.set(5); c.castShadow = true; c.matrixAutoUpdate = false; c.name = 'cast'; scene.add(c); }
    try { this.w = new Worker(new URL('./bldworker.js', import.meta.url), { type: 'module' }); this.w.onmessage = e => this.got(e.data); this.w.onerror = () => { this.w = null; for (const c of this.all) { if (c.sLo === 1) c.sLo = 0; if (c.sHi === 1) c.sHi = 0; } }; this.w.postMessage({ blocks: Object.fromEntries(this.all.map(c => [c.k, c.B.map(({ pts, ...b }) => b)])), shops: this.shops }); } catch { this.w = null; }
  }
  ask(c, hi) { c[hi ? 'sHi' : 'sLo'] = 1; if (this.w) this.w.postMessage({ k: c.k, hi }); else this.got({ k: c.k, hi, ...job(c.B, this.shops, hi) }); }
  got(d) { const c = this.by[d.k], s = d.hi ? 'sHi' : 'sLo'; if (c[s] !== 1) return; c[d.hi ? 'wHi' : 'wLo'] = d.M.length; for (const m of d.M) this.queue.push([c, m, d.hi]); if (!d.hi) this.hooks.add(c.k, d); if (!d.M.length) c[s] = 2; }
  dist(c, x, z) { return Math.hypot(Math.max(c.x0 - x, 0, x - c.x1), Math.max(c.z0 - z, 0, z - c.z1)); }
  shed(c, hi) { const L = hi ? c.hi : c.lo; for (const m of L) { m.visible = false; this.drop.push(m); } if (hi) { c.hi = []; c.sHi = 0; } else { c.lo = []; c.sLo = 0; this.hooks.remove(c.k); } this.queue = this.queue.filter(q => q[0] !== c || q[2] !== hi); this.show(c); }
  /** call every frame; uploads at most `budget` meshes so detail never costs a dropped frame */
  update(x, z, budget = 1) {
    if ((this.tick = (this.tick || 0) + 1) % 10 === 1 || budget > 1) { const need = []; let busy = 0; for (const c of this.all) { const d = this.dist(c, x, z); busy += (c.sLo === 1) + (c.sHi === 1); if (d < this.loR && !c.sLo) need.push([d, c, false]); else if (d > this.loR + 60 && c.sLo) this.shed(c, false); if (c.rich && d < this.hiR && !c.sHi) need.push([d + 20, c, true]); else if (d > this.hiR + Math.max(20, this.hiR * .4) && c.sHi) this.shed(c, true); } need.sort((a, b) => a[0] - b[0]); for (const [, c, hi] of need.slice(0, this.w ? Math.max(0, 6 - busy) : 1)) this.ask(c, hi); }
    for (let i = 0; i < budget && this.queue.length; i++) { const [c, m, hi] = this.queue.shift(), o = new THREE.Mesh(toGeometry(m.raw), this.M[m.mat]), glow = m.mat === 'glass' || m.mat === 'glowdisc'; o.matrixAutoUpdate = false; o.receiveShadow = !glow; o.name = (hi ? 'hi_' : 'lo_') + m.mat; o.visible = false; this.scene.add(o); this.M.bindEnv(o); (hi ? c.hi : c.lo).push(o); if (hi && (m.mat === 'plaster' || m.mat === 'roof' || m.mat === 'trim' && !this.phone)) { const k = new THREE.Mesh(o.geometry, this.M.far); k.layers.set(5); k.castShadow = true; k.matrixAutoUpdate = false; k.name = 'cast'; k.visible = false; this.scene.add(k); c.hi.push(k); } if (!--c[hi ? 'wHi' : 'wLo']) { c[hi ? 'sHi' : 'sLo'] = 2; c.layer = -1; this.show(c); } }
    const d = this.drop.pop(); if (d) { this.scene.remove(d); d.geometry.dispose(); }
  }
  show(c) { const h = c.sHi === 2; for (const m of c.hi) m.visible = h; for (const m of c.lo) m.visible = !h && c.sLo === 2; }
  /** reflections: keep only what a puddle can resolve */
  mirror(p) { for (const c of this.all) { if (!c.sLo) continue; const d = this.dist(c, p.x, p.z), L = d < this.mirrorR ? 0 : LAYER_NOREFLECT, key = L * 2 + (d > 40); if (c.layer === key) continue; c.layer = key; for (const m of c.lo) m.layers.set(m.name === 'lo_far' ? L : 0); for (const m of c.hi) if (m.name !== 'cast') m.layers.set(m.name === 'hi_glass' || m.name === 'hi_glowdisc' ? 0 : m.name === 'hi_trim' && d > this.trimR ? LAYER_NOREFLECT : L); } }
  get busy() { return this.queue.length > 0 || this.all.some(c => c.sLo === 1 || c.sHi === 1); }
  async settle(x, z) { for (let i = 0; i < 900; i++) { this.update(x, z, 60); if (!this.busy && !this.all.some(c => { const d = this.dist(c, x, z); return d < this.loR && !c.sLo || c.rich && d < this.hiR && !c.sHi; })) return true; await new Promise(r => setTimeout(r, 12)); } return false; }
}
