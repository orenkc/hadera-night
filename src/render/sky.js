import * as THREE from 'three/webgpu';
import { smoothstep } from './ss.js';
import { vec2, vec3, vec4, float, positionWorld, cameraPosition, normalize, texture, mix, time, max, fract, floor, hash, dot } from 'three/tsl';
import { TEX } from './materials.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
export async function makeSky(scene, renderer, hdr = './textures/night.hdr') {
  // broken rain clouds lit from below by the town
  const m = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false }), d = normalize(positionWorld.sub(cameraPosition)), y = max(d.y, .02), p = d.xz.div(y.add(.16)), t = time.mul(.0012);
  const n = texture(TEX.noise, p.mul(.09).add(t)).r.mul(.62).add(texture(TEX.noise, p.mul(.27).sub(t.mul(1.6))).g.mul(.28)).add(texture(TEX.noise, p.mul(.8)).b.mul(.1)), c = smoothstep(.36, .66, n);
  const lit = mix(vec3(.02, .0195, .026), vec3(.0052, .0072, .0145), smoothstep(0, .55, d.y)), clear = mix(vec3(.012, .013, .02), vec3(.0018, .003, .0085), smoothstep(0, .5, d.y));
  const q = d.mul(210), id = floor(q), st = smoothstep(.32, .05, fract(q).sub(.5).length()).mul(hash(id.x.add(id.y.mul(71)).add(id.z.mul(163)).add(5000)).greaterThan(.9965).select(1, 0)).mul(.55);
  m.colorNode = vec4(mix(clear.add(vec3(st).mul(smoothstep(.1, .5, d.y))), lit.mul(n.mul(1.7)), c), 1);
  const s = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), m); s.frustumCulled = false; s.renderOrder = -10; scene.add(s);
  // small synthetic night street used only for image-based reflections on paint, glass and metal
  const e = new THREE.Scene(), add = (g, c, k, x, yy, z, ry = 0) => { const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(...c).multiplyScalar(k), side: THREE.DoubleSide })); o.position.set(x, yy, z); o.rotation.y = ry; e.add(o); }, B = (w, h, dd) => new THREE.BoxGeometry(w, h, dd);
  add(new THREE.SphereGeometry(60, 24, 16), [.016, .018, .028], 1, 0, 0, 0); add(new THREE.CylinderGeometry(58, 58, 9, 24, 1, true), [.075, .05, .036], 1, 0, 2, 0); add(new THREE.CircleGeometry(58, 24).rotateX(-Math.PI / 2), [.022, .018, .015], 1, 0, -2, 0);
  let r = 3; const R = () => (r = r * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 90; i++) { const a = R() * 6.283, h = 1 + R() * 20, w = R() < .5; add(B(1.6, 1.3, .1), w ? [1, .62, .3] : [.8, .85, 1], .25 + R() * .9, Math.cos(a) * 34, h, Math.sin(a) * 34, -a + Math.PI / 2); } for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .2; add(B(1.4, .25, .6), [1, .66, .36], 26, Math.cos(a) * 17, 9, Math.sin(a) * 17, -a); } for (const [a, c] of [[.6, [1, .25, .1]], [2.4, [.2, .8, 1]], [4, [1, .3, .6]]]) add(B(5, .8, .1), c, 3, Math.cos(a) * 22, 3.6, Math.sin(a) * 22, -a + Math.PI / 2);
  const pm = new THREE.PMREMGenerator(renderer);
  try { const h = await new HDRLoader().loadAsync(hdr); h.mapping = THREE.EquirectangularReflectionMapping; s.userData.env = pm.fromEquirectangular(h).texture; }
  catch { s.userData.env = pm.fromScene(e, .02, .1, 200).texture; }
  return s;
}
