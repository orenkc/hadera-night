import * as THREE from 'three/webgpu';
import { LAYER_NOREFLECT, LAYER_REFLECT } from '../render/materials.js';
import { uberGeometry } from '../render/uber.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const L = new GLTFLoader();
export const loadGLB = u => L.loadAsync(u).then(g => { g.scene.updateMatrixWorld(true); return g.scene; });
/** collect the parts of a named node, baked into the space of its root */
export function parts(scene, name) { const n = scene.getObjectByName(name); if (!n) throw new Error('missing model ' + name); const o = []; n.traverse(m => { if (m.isMesh) { const g = m.geometry.clone(); g.applyMatrix4(m.matrixWorld); o.push({ geo: g, name: m.material.name }); } }); return o; }
/** parts -> draws: everything described in def is fused into one mesh, special materials stay separate */
export function fuse(ps, def, special, mat) { const u = ps.filter(p => def[p.name]), o = ps.filter(p => !def[p.name]).map(p => ({ geo: p.geo, mat: special(p.name) })); if (u.length) o.unshift({ geo: uberGeometry(u.map(p => ({ geo: p.geo, d: def[p.name] }))), mat }); return o; }
const CELL = 48;
export class Inst {          // instanced prop with near/far meshes; the visible subset is repacked as the rider moves
  constructor(root, items, hi, lo, { near = 30, far = 220, shadow = true, layer = 0, proxy = false, sun = false, keep = 18, cap = 900, live = false, dyn = false } = {}) {
    Object.assign(this, { items, near, far, live, keep }); const n = this.cap = dyn ? cap : Math.max(1, Math.min(cap, items.length)); if (!live) { this.cells = new Map(); for (const it of items) { const k = Math.floor(it.x / CELL) * 4096 + Math.floor(it.z / CELL); (this.cells.get(k) || this.cells.set(k, []).get(k)).push(it); } this.cl = [...this.cells].map(([k, L]) => ({ L, x: (Math.floor(k / 4096 + .5) + .5) * CELL, z: 0, r: 0 })); for (const c of this.cl) { let x = 0, z = 0; for (const i of c.L) { x += i.x; z += i.z; } c.x = x / c.L.length; c.z = z / c.L.length; for (const i of c.L) c.r = Math.max(c.r, Math.hypot(i.x - c.x, i.z - c.z)); } }
    this.sets = [hi, lo].map((ps, k) => {
      if (!ps) return null; const im = new THREE.InstancedBufferAttribute(new Float32Array(n * 16), 16), ib = new THREE.InstancedInterleavedBuffer(new Float32Array(n * 8), 8, 1); im.setUsage(THREE.DynamicDrawUsage); ib.setUsage(THREE.DynamicDrawUsage); ib.array.fill(1);
      const mk = (p, lay, sh) => { const g = p.geo.clone(); g.setAttribute('iA', new THREE.InterleavedBufferAttribute(ib, 4, 0)); g.setAttribute('iB', new THREE.InterleavedBufferAttribute(ib, 4, 4)); const m = new THREE.InstancedMesh(g, p.mat, n); m.instanceMatrix = im; m.frustumCulled = false; m.castShadow = sh; m.receiveShadow = k === 0 && lay !== LAYER_REFLECT; m.layers.set(lay); m.count = 0; m.visible = false; root.add(m); return m; };
      const ms = ps.map(p => mk(p, proxy && k === 0 ? LAYER_NOREFLECT : layer, shadow && k === 0)); if (proxy && k === 0) lo.forEach(p => ms.push(mk(p, LAYER_REFLECT, false)));   // near props are mirrored in the wet road by their light version
      if (sun && k === 1) lo.forEach(p => ms.push(mk(p, 5, true)));   // far ones still throw a shadow in the sun
      return { ms, im, ib };
    });
  }
  static cell(L, k) { let x = 0, z = 0, r = 0; for (const i of L) { x += i.x; z += i.z; } x /= L.length; z /= L.length; for (const i of L) r = Math.max(r, Math.hypot(i.x - x, i.z - z)); return { L, x, z, r, k }; }
  add(k, L) { if (L.length) this.cl.push(Inst.cell(L, k)); }
  remove(k) { this.cl = this.cl.filter(c => c.k !== k); }
  update(p, dir, k = 1) {
    const n = [0, 0], F = this.far * k, S = this.sets, keep = this.keep, put = it => {
      const dx = it.x - p.x, dz = it.z - p.z, d = Math.sqrt(dx * dx + dz * dz); if (d > F) return; if (d > keep && dx * dir.x + dz * dir.z < d * .38) return; const k = d < this.near || !S[1] ? 0 : 1, s = S[k]; if (!s || n[k] >= this.cap) return; const i = n[k]++; s.im.array.set(it.m, i * 16); const a = s.ib.array, o = i * 8, c = it.c; if (c) { a[o] = c[0]; a[o + 1] = c[1]; a[o + 2] = c[2]; } a[o + 3] = it.s; a[o + 4] = it.roll || 0; a[o + 5] = it.brake || 0; a[o + 6] = it.state || 0; a[o + 7] = it.x4 || 0; };
    if (this.live) for (const it of this.items) { if (it.m) put(it); } else for (const c of this.cl) { const dx = c.x - p.x, dz = c.z - p.z, d = Math.sqrt(dx * dx + dz * dz); if (d - c.r > F || d - c.r > keep && dx * dir.x + dz * dir.z < -c.r) continue; for (const it of c.L) put(it); }
    S.forEach((s, k) => { if (!s) return; if (n[k]) { s.im.clearUpdateRanges(); s.im.addUpdateRange(0, n[k] * 16); s.im.needsUpdate = true; s.ib.clearUpdateRanges(); s.ib.addUpdateRange(0, n[k] * 8); s.ib.needsUpdate = true; } for (const m of s.ms) { m.count = n[k]; m.visible = n[k] > 0; } });
  }
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export const item = (x, y, z, ry = 0, sc = 1, c = null) => { _m.compose(_p.set(x, y, z), _q.setFromAxisAngle(UP, ry), _s.setScalar(sc)); const h = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return { x, z, m: _m.toArray(), s: h - Math.floor(h), c }; };
