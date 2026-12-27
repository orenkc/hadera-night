// One material for every hard surface. Colour, roughness, metal, coat, grain, glow and wheel axles live in the vertices,
// so a whole car, lamp or bench is a single draw call.
import * as THREE from 'three/webgpu';
import { attribute, vec2, vec3, vec4, float, uniform, positionLocal, positionGeometry, normalGeometry, normalWorld, positionWorld, cameraPosition, cameraViewMatrix, normalize, abs, mix, clamp, step, floor, mod, fract, hash, sin, cos, time, varying, texture, Fn } from 'three/tsl';
import { smoothstep } from './ss.js';
import { TEX } from './materials.js';
import { ENV } from './env.js';
export const LAMP = { tail: 1, red: 2, yellow: 3, green: 4, pedRed: 5, pedGreen: 6, copL: 7, copR: 8, blink: 9, beam: 10 };
export function uberMaterial(lights, { coat = false, inst = true, two = !coat, brake = null, beam = null } = {}) {
  const m = coat ? new THREE.MeshPhysicalNodeMaterial({ clearcoatRoughness: .06 }) : new THREE.MeshStandardNodeMaterial(), A = attribute('pA', 'vec4'), B = attribute('pB', 'vec4'), E = attribute('pE', 'vec4'), W = attribute('pW', 'vec4'), iA = inst ? attribute('iA', 'vec4') : vec4(1, 1, 1, .5), iB = inst ? attribute('iB', 'vec4') : vec4(0, brake || 0, 0, 0);
  const col = varying(mix(A.rgb, A.rgb.mul(iA.rgb), B.w)), rgh = varying(A.w), met = varying(B.x), grain = varying(B.y), ct = varying(B.z), beads = varying(E.w), id = W.w;
  // ---- lamps switch in the vertex stage
  const is = n => step(abs(id.sub(n)), float(.5)), bit = n => mod(floor(iB.z.div(2 ** n)), 2); let f = float(1).add(is(LAMP.tail).mul(iB.y).mul(inst ? 2.6 : 4.2)); for (let k = 0; k < 5; k++) f = mix(f, bit(k).mul(.996).add(.004), is(2 + k)); f = mix(f, step(.5, fract(time.mul(2.1))).mul(step(.5, iB.z)), is(LAMP.copL)); f = mix(f, step(.5, fract(time.mul(2.1).add(.5))).mul(step(.5, iB.z)), is(LAMP.copR)); if (beam) f = mix(f, beam, is(LAMP.beam)); f = f.mul(mix(float(1), ENV.lamp.mul(.98).add(.02), is(0))).mul(mix(float(1), ENV.day.mul(-.55).add(1), is(LAMP.tail))).mul(mix(float(1), ENV.day.mul(-.6).add(1), is(LAMP.beam))); const glow = varying(E.rgb.mul(f));
  // three hands us positions already placed in the world, so spin the wheel in model space and add the turned difference (iB.w = heading)
  if (inst) { const p = positionGeometry, c = cos(iB.x), s = sin(iB.x), y = p.y.sub(W.x), z = p.z.sub(W.y), dy = y.mul(c).sub(z.mul(s)).sub(y).mul(W.z), dz = y.mul(s).add(z.mul(c)).sub(z).mul(W.z); m.positionNode = positionLocal.add(vec3(dz.mul(sin(iB.w)), dy, dz.mul(cos(iB.w)))); }
  const d = texture(TEX.noise, positionGeometry.xy.add(positionGeometry.z).mul(1.3)); m.colorNode = vec4(col.mul(mix(float(1).sub(grain), grain.mul(.3).add(1), d.r)), 1); m.metalnessNode = met; m.roughnessNode = clamp(rgh.add(d.g.sub(.5).mul(mix(rgh.mul(.4).min(.18), float(.05), ct))), .03, 1);
  { const ub = beads.max(1), cellN = p => { const q = p.mul(ub), f = fract(q).sub(.5), i = floor(q), r = hash(i.x.add(i.y.mul(57)).add(1000)), o = vec2(hash(i.x.mul(3).add(i.y.mul(131)).add(500)), r).sub(.5).mul(.5), e = f.sub(o), l = e.length(), rad = r.mul(.26).add(.05); return e.mul(smoothstep(rad, rad.mul(.55), l)).mul(4).mul(step(.35, r)); };
    const an = abs(normalGeometry), pl = positionGeometry, b = an.y.greaterThan(.6).select(cellN(pl.xz), an.x.greaterThan(.6).select(cellN(pl.zy), cellN(pl.xy))), k = smoothstep(9, 3, cameraPosition.sub(positionWorld).length()).mul(step(1, beads)).mul(.2); if (coat) m.normalNode = normalize(cameraViewMatrix.mul(vec4(normalize(normalWorld.add(an.y.greaterThan(.6).select(vec3(b.x, 0, b.y), an.x.greaterThan(.6).select(vec3(0, b.y, b.x), vec3(b.x, b.y, 0))).mul(k))), 0)).xyz); }
  if (coat) m.clearcoatNode = ct; m.emissiveNode = lights.node({ spec: coat ? 1.3 : 1, sky: .3 }).add(glow); m.envMapIntensity = coat ? 1.25 : .8; m.side = two ? THREE.DoubleSide : THREE.FrontSide; return m;
}
/** list of {geo, d}: d = the same description M.solid takes, plus lamp / wheel / tint */
export function uberGeometry(list) {
  let nv = 0, ni = 0; for (const { geo } of list) { nv += geo.attributes.position.count; ni += geo.index ? geo.index.count : geo.attributes.position.count; } const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), P = new Float32Array(nv * 16), idx = new Uint32Array(ni); let v = 0, n = 0;
  for (const { geo, d } of list) {
    const p = geo.attributes.position, N = geo.attributes.normal, c = d.color || [.5, .5, .5], e = d.emissive || [0, 0, 0]; let ax = null; if (d.wheel) { ax = [-1, 1].map(s => { let y0 = 9, y1 = -9, z0 = 9, z1 = -9; for (let i = 0; i < p.count; i++) if (p.getZ(i) * s > 0) { const y = p.getY(i), z = p.getZ(i); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } return [(y0 + y1) / 2, (z0 + z1) / 2, Math.max(y1 - y0, z1 - z0) / 2]; }); }
    for (let i = 0; i < p.count; i++) { const o = v + i, q = o * 16, z = p.getZ(i), w = ax && ax[z > 0 ? 1 : 0]; pos.set([p.getX(i), p.getY(i), z], o * 3); nor.set([N.getX(i), N.getY(i), N.getZ(i)], o * 3); P.set([c[0], c[1], c[2], d.rough ?? .5, d.metal || 0, d.grain || 0, d.coat || 0, d.tint ? 1 : 0, e[0], e[1], e[2], d.beads || 0, w ? w[0] : 0, w ? w[1] : 0, w && w[2] < .75 ? 1 : 0, d.lamp || 0], q); }
    if (geo.index) for (let i = 0; i < geo.index.count; i++) idx[n++] = geo.index.getX(i) + v; else for (let i = 0; i < p.count; i++) idx[n++] = v + i; v += p.count;
  }
  const g = new THREE.BufferGeometry(), ib = new THREE.InterleavedBuffer(P, 16); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); ['pA', 'pB', 'pE', 'pW'].forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(ib, 4, i * 4))); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeBoundingSphere(); return g;
}
