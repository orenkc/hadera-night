import * as THREE from 'three/webgpu';
/** typed arrays from geo.js -> BufferGeometry */
export function toGeometry(r) {
  const g = new THREE.BufferGeometry(), A = (n, a, s, norm) => g.setAttribute(n, new THREE.BufferAttribute(a, s, norm)); A('position', r.p, 3); A('normal', r.n, 4, true); A('uv', r.u, 2); r.c instanceof Float32Array ? A('color', r.c, 3) : A('color', r.c, 4, true); if (r.e) A(r.x, r.e, 4); g.setIndex(new THREE.BufferAttribute(r.i, 1)); g.computeBoundingSphere(); return g;
}
