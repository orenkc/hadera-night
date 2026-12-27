import * as THREE from 'three/webgpu';
import { Geo } from './geo.js';
import { toGeometry } from './geometry.js';
import { Stream } from './stream.js';
import { LAYER_GROUND } from '../render/materials.js';
const CURB = .15;
function flat(polys, y) {
  const g = new Geo(), W = [1, 1, 1];
  for (const p of polys) {
    const V = r => { const a = []; for (let i = 0; i < r.length; i += 2) a.push(new THREE.Vector2(r[i], r[i + 1])); return a; }, o = V(p.o), h = p.h.map(V), all = [o, ...h].flat(), T = THREE.ShapeUtils.triangulateShape(o, h), id = all.map(q => g.v(q.x, y, q.y, 0, 1, 0, q.x, q.y, W));
    for (const [a, b, c] of T) { const A = all[a], B = all[b], C = all[c]; ((B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x)) > 0 ? g.tri(id[a], id[c], id[b]) : g.tri(id[a], id[b], id[c]); }
  } return toGeometry(g.raw());
}
export function buildGround(map, M, mask, scene, range) {
  const G = new THREE.Group(), add = (geo, mat, name) => { const m = new THREE.Mesh(geo, mat); m.name = name; m.layers.set(LAYER_GROUND); m.receiveShadow = true; m.matrixAutoUpdate = false; G.add(m); return m; };
  add(flat(map.asphalt, 0), M.asphalt, 'asphalt'); add(flat(map.service, .128), M.service, 'service'); add(flat(map.walk, CURB), M.walk, 'walk'); add(flat(map.lots, .143), M.plaza, 'lots'); add(flat(map.paths, .137), M.path, 'paths');
  add(flat(map.base, .11), M.grass, 'grass'); add(flat([...map.islands, ...map.medians], CURB), M.grass, 'islands'); add(flat(map.water, -.12), M.water, 'water');
  // ---- kerbs: rings are resampled once, stones are cut only for the cells around you
  const prof = [[0, -.02, -1, 0], [0, .105, -1, 0], [.012, .135, -.7, .7], [.04, .156, 0, 1], [.17, .156, 0, 1]], cell = 80; M.curb.side = THREE.DoubleSide;
  const kerbs = new Stream(scene, cell, range, L => {
    const pos = [], nor = [], uv = [], pc = [], I = [], x0 = Math.min(...L.map(q => q[0].x[q[1]])) - 12, x1 = x0 + cell + 24, z0 = Math.min(...L.map(q => q[0].z[q[1]])) - 12, z1 = z0 + cell + 24, near = [...map.cross.map(c => [c[0], c[1], 90]), ...map.signs.map(c => [c[0], c[1], 81])].filter(c => c[0] > x0 && c[0] < x1 && c[1] > z0 && c[1] < z1);
    const s0 = Math.floor(L[0][0].s[L[0][1]] / 100) * 100, put = (R, i) => { const n = R.x.length, a = i ? i - 1 : n - 2, b = i < n - 1 ? i + 1 : 1, x = R.x[i], z = R.z[i]; let tx = R.x[b] - R.x[a], tz = R.z[b] - R.z[a]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; const nx = tz, nz = -tx, red = near.some(c => (c[0] - x) ** 2 + (c[1] - z) ** 2 < c[2]), blue = !red && Math.sin(x * .021 + z * .017) > .1, c = red ? [.5, .015, .015, 1] : blue ? [.015, .07, .33, 1] : [.4, .4, .4, 0], base = pos.length / 3; let v = 0; prof.forEach(([o, y, q, w], k) => { if (k) v += Math.hypot(o - prof[k - 1][0], y - prof[k - 1][1]); pos.push(x + nx * o, y, z + nz * o); nor.push(nx * q, w, nz * q); uv.push(R.s[i] - s0, v); pc.push(...c); }); return base; };
    let pr = null, pi = -9, pb = 0; for (const [R, i] of L) { const a = pr === R && pi === i - 1 ? pb : put(R, i - 1), b = put(R, i); for (let k = 0; k < prof.length - 1; k++) I.push(a + k, a + k + 1, b + k, b + k, a + k + 1, b + k + 1); pr = R; pi = i; pb = b; }
    const g = new THREE.BufferGeometry(); for (const [n, q, k] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['paintc', pc, 4]]) g.setAttribute(n, new THREE.Float32BufferAttribute(q, k)); g.setIndex(I); g.computeBoundingSphere(); const m = new THREE.Mesh(g, M.curb); m.name = 'curb'; m.layers.set(2); m.receiveShadow = true; m.matrixAutoUpdate = false; return [m];
  });
  const ring = (r, hole) => { let P = []; for (let i = 0; i < r.length; i += 2) P.push([r[i], r[i + 1]]); let A = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; A += p[0] * q[1] - q[0] * p[1]; }); if ((A > 0) === hole) P.reverse();   // road always on the left of travel
    const X = [], Z = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.ceil(L / 2)); for (let k = 0; k < n; k++) { X.push(p[0] + (q[0] - p[0]) * k / n); Z.push(p[1] + (q[1] - p[1]) * k / n); } }); X.push(X[0]); Z.push(Z[0]); const S = new Float32Array(X.length), R = { x: Float32Array.from(X), z: Float32Array.from(Z), s: S }; for (let i = 1; i < X.length; i++) { S[i] = S[i - 1] + Math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]); kerbs.put(X[i], Z[i], [R, i]); } };
  for (const p of map.asphalt) { ring(p.o, false); p.h.forEach(h => ring(h, true)); }
  // ---- paint: zebra crossings, centre dashes
  const W = [1, 1, 1], Y = .004, paint = new Stream(scene, 120, range + 40, L => { const pg = new Geo(); for (const [cx, cz, a, hl, hw] of L) { const c = Math.cos(a), s = Math.sin(a), f = (u, v) => [cx + c * u - s * v, Y, cz + s * u + c * v], P = [f(-hl, hw), f(hl, hw), f(hl, -hw), f(-hl, -hw)]; if (P.every(p => mask.road(p[0], p[2]))) pg.quad(P, [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], W); } if (!pg.i.length) return []; const m = new THREE.Mesh(toGeometry(pg.raw()), M.paint); m.name = 'paint'; m.layers.set(LAYER_GROUND); m.receiveShadow = true; m.matrixAutoUpdate = false; return [m]; });
  for (const [x, z, a] of map.cross) for (let k = -7; k <= 7; k++) paint.put(x, z, [x - Math.sin(a) * k, z + Math.cos(a) * k, a, 1.9, .26]);
  for (const l of map.center) { let acc = 0; for (let i = 0; i + 3 < l.length; i += 2) { const dx = l[i + 2] - l[i], dz = l[i + 3] - l[i + 1], L = Math.hypot(dx, dz), a = Math.atan2(dz, dx); for (let s = 0; s < L; s += .5, acc += .5) if (acc % 5 < 2) { const x = l[i] + dx * (s + .25) / L, z = l[i + 1] + dz * (s + .25) / L; paint.put(x, z, [x, z, a, .252, .055]); } } }
  G.children.forEach(m => m.layers.enable(LAYER_GROUND)); return { group: G, streams: [kerbs, paint] };
}
