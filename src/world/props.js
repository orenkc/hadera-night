import * as THREE from 'three/webgpu';
import { LAYER_NOREFLECT, LAYER_REFLECT } from '../render/materials.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const L = new GLTFLoader();
export const loadGLB = u => L.loadAsync(u).then(g => { g.scene.updateMatrixWorld(true); return g.scene; });
/** collect {geo, mat} parts of a named node, baked into the space of its root */
export function parts(scene, name, pick) {
  const n = scene.getObjectByName(name); if (!n) throw new Error('missing model ' + name); const o = [];
  n.traverse(m => { if (m.isMesh) { const g = m.geometry.clone(); g.applyMatrix4(m.matrixWorld); o.push({ geo: g, mat: pick(m.material.name), name: m.material.name }); } }); return o;
}
const _v = new THREE.Vector3();
export class Inst {          // instanced prop with near/far meshes; the visible subset is repacked as the rider moves
  constructor(root, items, hi, lo, { near = 30, far = 220, shadow = true, layer = 0, proxy = false } = {}) {
    this.items = items; this.near = near; this.far = far; this.sets = [hi, lo].map((ps, k) => {
      if (!ps) return null; const n = Math.max(1, items.length), im = new THREE.InstancedBufferAttribute(new Float32Array(n * 16), 16), sd = new THREE.InstancedBufferAttribute(new Float32Array(n), 1), col = items[0]?.c ? new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3) : null; im.setUsage(THREE.DynamicDrawUsage); sd.setUsage(THREE.DynamicDrawUsage);
      const ms = ps.map(p => { p.geo.setAttribute('iseed', sd); const m = new THREE.InstancedMesh(p.geo, p.mat, n); m.instanceMatrix = im; if (col && p.tint) m.instanceColor = col; m.frustumCulled = false; m.castShadow = shadow && k === 0; m.receiveShadow = k === 0; m.layers.set(proxy && k === 0 ? LAYER_NOREFLECT : p.layer ?? layer); m.count = 0; m.visible = false; root.add(m); return m; }); return { ms, im, sd, col };
    });
    // near props are mirrored in the wet road by their light version: same transforms, reflection camera only
    if (proxy) lo.forEach(p => { const s = this.sets[0], g = p.geo.clone(); g.setAttribute('iseed', s.sd); const m = new THREE.InstancedMesh(g, p.mat, Math.max(1, items.length)); m.instanceMatrix = s.im; m.frustumCulled = false; m.count = 0; m.visible = false; m.layers.set(LAYER_REFLECT); root.add(m); s.ms.push(m); });
  }
  update(p, dir) {
    const n = [0, 0];
    this.items.forEach(it => {
      const dx = it.x - p.x, dz = it.z - p.z, d = Math.hypot(dx, dz); if (d > this.far) return; const a = dx * dir.x + dz * dir.z; if (d > 18 && a < d * .38) return;
      let k = d < this.near || !this.sets[1] ? 0 : 1; const s = this.sets[k]; if (!s) return; const i = n[k]++; s.im.array.set(it.m, i * 16); s.sd.array[i] = it.s; if (s.col) s.col.array.set(it.c, i * 3);
    });
    this.sets.forEach((s, k) => { if (!s) return; s.im.needsUpdate = s.sd.needsUpdate = true; if (s.col) s.col.needsUpdate = true; for (const m of s.ms) { m.count = n[k]; m.visible = n[k] > 0; } });
  }
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export const item = (x, y, z, ry = 0, sc = 1, c = null) => { _m.compose(_p.set(x, y, z), _q.setFromAxisAngle(UP, ry), _s.setScalar(sc)); const h = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return { x, z, m: _m.toArray(), s: h - Math.floor(h), c }; };
