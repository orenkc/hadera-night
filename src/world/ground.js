import * as THREE from 'three/webgpu';
import { Geo } from './geo.js';
import { toGeometry } from './geometry.js';
import { LAYER_GROUND } from '../render/materials.js';
const CURB = .15;
/** 2D raster of the drivable surface: kerb height + "is there road over there" queries */
export class Mask {
  constructor(map) {
    [this.x0, this.z0, this.x1, this.z1] = map.meta.world; this.s = 2.5; const w = this.w = Math.ceil((this.x1 - this.x0) * this.s), h = this.h = Math.ceil((this.z1 - this.z0) * this.s);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    const path = p => { for (const r of [p.o, ...p.h]) { for (let i = 0; i < r.length; i += 2) g[i ? 'lineTo' : 'moveTo']((r[i] - this.x0) * this.s, (r[i + 1] - this.z0) * this.s); g.closePath(); } };
    for (const [L, col] of [[map.service, '#008000'], [map.asphalt, '#f00']]) { g.fillStyle = col; for (const p of L) { g.beginPath(); path(p); g.fill('evenodd'); } }
    const d = g.getImageData(0, 0, w, h).data; this.a = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) this.a[i] = d[i * 4] > 127 ? 2 : d[i * 4 + 1] > 60 ? 1 : 0;
  }
  at(x, z) { const i = (x - this.x0) * this.s | 0, j = (z - this.z0) * this.s | 0; return i < 0 || j < 0 || i >= this.w || j >= this.h ? 0 : this.a[j * this.w + i]; }
  road(x, z) { return this.at(x, z) === 2; }
  height(x, z) { let s = 0; for (const [a, b] of [[0, 0], [.18, 0], [-.18, 0], [0, .18], [0, -.18]]) s += this.at(x + a, z + b) === 2 ? 0 : CURB; return s / 5; }
}
function flat(polys, y) {
  const g = new Geo(), W = [1, 1, 1];
  for (const p of polys) {
    const V = r => { const a = []; for (let i = 0; i < r.length; i += 2) a.push(new THREE.Vector2(r[i], r[i + 1])); return a; }, o = V(p.o), h = p.h.map(V), all = [o, ...h].flat(), T = THREE.ShapeUtils.triangulateShape(o, h), id = all.map(q => g.v(q.x, y, q.y, 0, 1, 0, q.x, q.y, W));
    for (const [a, b, c] of T) { const A = all[a], B = all[b], C = all[c]; ((B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x)) > 0 ? g.tri(id[a], id[c], id[b]) : g.tri(id[a], id[b], id[c]); }
  } return toGeometry(g.raw());
}
export function buildGround(map, M, mask) {
  const G = new THREE.Group(), add = (geo, mat, name) => { const m = new THREE.Mesh(geo, mat); m.name = name; m.layers.set(LAYER_GROUND); m.receiveShadow = true; m.matrixAutoUpdate = false; G.add(m); return m; };
  add(flat(map.asphalt, 0), M.asphalt, 'asphalt'); add(flat(map.service, .128), M.service, 'service'); add(flat(map.walk, CURB), M.walk, 'walk'); add(flat(map.lots, .143), M.plaza, 'lots'); add(flat(map.paths, .137), M.path, 'paths');
  add(flat(map.base, .11), M.grass, 'grass'); add(flat([...map.islands, ...map.medians], CURB), M.grass, 'islands'); add(flat(map.water, -.12), M.water, 'water');
  // ---- kerbs
  const pos = [], nor = [], uv = [], pc = [], cells = new Map(), Z = map.cross, J = map.signs;
  const near = (x, z, L, d) => L.some(c => (c[0] - x) ** 2 + (c[1] - z) ** 2 < d * d);
  const prof = [[0, -.02, -1, 0], [0, .105, -1, 0], [.012, .135, -.7, .7], [.04, .156, 0, 1], [.17, .156, 0, 1]];
  const ringMesh = (r, hole) => {
    let P = []; for (let i = 0; i < r.length; i += 2) P.push([r[i], r[i + 1]]); let A = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; A += p[0] * q[1] - q[0] * p[1]; }); if ((A > 0) === hole) P.reverse();   // road always on the left of travel
    const D = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.ceil(L / 2)); for (let k = 0; k < n; k++) D.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]); }); D.push(D[0]);
    let s = 0, last = -1; const n = D.length;
    D.forEach((p, i) => {
      const a = D[i ? i - 1 : n - 2], b = D[i < n - 1 ? i + 1 : 1]; let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; const nx = tz, nz = -tx;   // away from the road
      if (i) s += Math.hypot(p[0] - a[0], p[1] - a[1]);
      const red = near(p[0], p[1], Z, 9.5) || near(p[0], p[1], J, 9), blue = !red && Math.sin(p[0] * .021 + p[1] * .017) > .1, c = red ? [.5, .015, .015, 1] : blue ? [.015, .07, .33, 1] : [.4, .4, .4, 0], base = pos.length / 3; let v = 0;
      prof.forEach(([o, y, q, w], k) => { if (k) v += Math.hypot(o - prof[k - 1][0], y - prof[k - 1][1]); pos.push(p[0] + nx * o, y, p[1] + nz * o); nor.push(nx * q, w, nz * q); uv.push(s, v); pc.push(...c); });
      const ck = Math.floor(p[0] / 110) * 4096 + Math.floor(p[1] / 110), I = cells.get(ck) || cells.set(ck, []).get(ck); if (last >= 0) for (let k = 0; k < prof.length - 1; k++) { const e = last + k, f = base + k; I.push(e, e + 1, f, f, e + 1, f + 1); } last = base;
    });
  };
  for (const p of map.asphalt) { ringMesh(p.o, false); p.h.forEach(h => ringMesh(h, true)); }
  M.curb.side = THREE.DoubleSide; const at = [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['paintc', pc, 4]].map(([n, a, k]) => [n, new THREE.Float32BufferAttribute(a, k)]);
  for (const I of cells.values()) { const g = new THREE.BufferGeometry(), c = new THREE.Vector3(), b = new THREE.Box3(); for (const [n, a] of at) g.setAttribute(n, a); g.setIndex(I); for (const i of I) b.expandByPoint(c.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2])); g.boundingBox = b; g.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); add(g, M.curb, 'curb').layers.set(2); }
  // ---- paint: zebra crossings, centre dashes
  const pg = new Geo(), W = [1, 1, 1], Y = .004, q4 = (cx, cz, a, hl, hw) => { const c = Math.cos(a), s = Math.sin(a), f = (u, v) => [cx + c * u - s * v, Y, cz + s * u + c * v], P = [f(-hl, hw), f(hl, hw), f(hl, -hw), f(-hl, -hw)]; if (P.every(p => mask.road(p[0], p[2]))) pg.quad(P, [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], W); };
  for (const [x, z, a, h] of map.cross) for (let k = -7; k <= 7; k++) { const o = k * 1.0; q4(x - Math.sin(a) * o, z + Math.cos(a) * o, a, 1.9, .26); }
  for (const l of map.center) { let acc = 0; for (let i = 0; i + 3 < l.length; i += 2) { const dx = l[i + 2] - l[i], dz = l[i + 3] - l[i + 1], L = Math.hypot(dx, dz), a = Math.atan2(dz, dx); for (let s = 0; s < L; s += .5, acc += .5) if (acc % 5 < 2) q4(l[i] + dx * (s + .25) / L, l[i + 1] + dz * (s + .25) / L, a, .252, .055); } }
  add(toGeometry(pg.raw()), M.paint, 'paint'); return G;
}
