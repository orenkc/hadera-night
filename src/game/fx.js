// Spray, sparks, skid ribbon, order beacon, car light pools.
import * as THREE from 'three/webgpu';
import { attribute, uv, vec2, vec3, vec4, float, uniform, time, sin, fract, positionLocal, abs, max } from 'three/tsl';
import { smoothstep } from '../render/ss.js';
import { LAYER_NOREFLECT } from '../render/materials.js';
import { ENV } from '../render/env.js';
const N = 260, SK = 240;
export class Fx {
  constructor(scene, nCars) {
    const g = new THREE.PlaneGeometry(1, 1), col = this.col = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); col.setUsage(THREE.DynamicDrawUsage); g.setAttribute('pcol', col); const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false }); { const c = attribute('pcol', 'vec4'), r = uv().sub(.5).length().mul(2); m.colorNode = vec4(c.rgb, c.a.mul(smoothstep(1, .15, r))); }
    const im = this.im = new THREE.InstancedMesh(g, m, N); im.frustumCulled = false; im.layers.set(LAYER_NOREFLECT); im.renderOrder = 6; scene.add(im); this.p = Array.from({ length: N }, () => ({ l: 0 })); this.k = 0; this._m = new THREE.Matrix4(); this._s = new THREE.Vector3(); this._v = new THREE.Vector3(); im.count = 0;
    // skid ribbon: ring buffer of quads, age fades it
    const sg = new THREE.BufferGeometry(); this.sp = new THREE.BufferAttribute(new Float32Array(SK * 12), 3); this.sa = new THREE.BufferAttribute(new Float32Array(SK * 4), 1); this.sp.setUsage(THREE.DynamicDrawUsage); this.sa.setUsage(THREE.DynamicDrawUsage); const idx = []; for (let i = 0; i < SK; i++) idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); sg.setIndex(idx); sg.setAttribute('position', this.sp); sg.setAttribute('sk', this.sa); const sm = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); sm.colorNode = vec4(.004, .004, .005, attribute('sk', 'float')); const s = new THREE.Mesh(sg, sm); s.frustumCulled = false; s.layers.set(LAYER_NOREFLECT); s.renderOrder = 1; scene.add(s); this.si = 0; this.last = null;
    // beacon: a soft column plus a pulsing ring on the ground
    const B = this.beacon = new THREE.Group(); this.bc = uniform(new THREE.Color(.55, .9, .05)); this.near = uniform(0); const bm = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), v = uv().y; bm.colorNode = vec4(this.bc.mul(1.1), smoothstep(1, 0, v).pow(2).mul(this.near.mul(.11).add(.035)).mul(sin(v.mul(26).sub(time.mul(3))).mul(.18).add(.82))); const c1 = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 6, 40, 1, true).translate(0, 3, 0), bm);
    const tm = bm.clone(); tm.colorNode = vec4(this.bc.mul(1.7), smoothstep(1, .05, v).pow(1.5).mul(.3).mul(this.near)); const c2 = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 46, 10, 1, true).translate(0, 23, 0), tm); const rm = bm.clone(), r = uv().sub(.5).length().mul(2), wv = fract(time.mul(.6)); rm.colorNode = vec4(this.bc.mul(1.8), smoothstep(.05, .0, abs(r.sub(.9))).mul(.9).add(smoothstep(.06, 0, abs(r.sub(wv.mul(.9)))).mul(wv.oneMinus()).mul(.5)).add(smoothstep(1, .2, r).mul(.06))); const c3 = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6).rotateX(-Math.PI / 2).translate(0, .03, 0), rm); for (const o of [c1, c2, c3]) { o.renderOrder = 4; B.add(o); } B.visible = false; scene.add(B);
    // what traffic headlights throw on the road
    const pm = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), q = uv(), w = q.y, sp = abs(q.x.sub(.5)).div(w.oneMinus().mul(.42).add(.09)); pm.colorNode = vec4(vec3(1, .9, .74), smoothstep(1, .1, sp).mul(smoothstep(.0, .18, w)).mul(w.pow(1.6)).mul(.16).mul(ENV.lamp)); this.pool = new THREE.InstancedMesh(new THREE.PlaneGeometry(6.4, 13).rotateX(-Math.PI / 2).translate(0, .02, -8.4), pm, nCars); this.pool.geometry.attributes.uv.array.forEach((x, i, a) => { if (i % 2) a[i] = 1 - x; }); this.pool.frustumCulled = false; this.pool.layers.set(LAYER_NOREFLECT); this.pool.renderOrder = 3; scene.add(this.pool);
  }
  add(x, y, z, vx, vy, vz, size, grow, life, r, g, b, a, grav = 5) { Object.assign(this.p[this.k = (this.k + 1) % N], { x, y, z, vx, vy, vz, size, grow, l: life, L: life, r, g, b, a, grav }); }
  sparks(x, y, z, k) { for (let i = 0; i < 6 + k * 22; i++) { const a = Math.random() * 6.283, s = 1 + Math.random() * 4 * k; this.add(x, y + Math.random() * .4, z, Math.cos(a) * s, 1 + Math.random() * 3, Math.sin(a) * s, .03, 0, .25 + Math.random() * .5, 9, 4.2, 1.1, 1, 9); } }
  skid(ride, on) {
    const x = ride.x - ride.fx * -.0 - ride.fx * .62, z = ride.z - ride.fz * .62; if (!on || ride.mask.at(x, z) !== 2) { this.last = null; return; } const rx = Math.cos(ride.h) * .055, rz = -Math.sin(ride.h) * .055, q = [x - rx, .008, z - rz, x + rx, .008, z + rz]; if (this.last && Math.hypot(this.last[0] - q[0], this.last[2] - q[2]) < .12) return;
    if (this.last) { const i = this.si = (this.si + 1) % SK; this.sp.array.set([...this.last, q[3], q[4], q[5], q[0], q[1], q[2]], i * 12); this.sa.array.fill(Math.min(.62, .2 + ride.slip * .14), i * 4, i * 4 + 4); this.sp.needsUpdate = true; } this.last = q;
  }
  target(t, y, drop) { this.beacon.visible = !!t; if (t) { this.beacon.position.set(t.x, y, t.z); drop ? this.bc.value.setRGB(.1, .62, 1) : this.bc.value.setRGB(.5, .9, .05); } }
  update(dt, ride, cam, cars) {
    if (this.beacon.visible) { const d = Math.hypot(this.beacon.position.x - ride.x, this.beacon.position.z - ride.z); this.near.value = Math.max(0, Math.min(1, (d - 5) / 14)); }   // the column clears away as you roll in
    const v = Math.abs(ride.v), R = Math.random, w = ride.wet, back = [ride.x - ride.fx * .7, ride.z - ride.fz * .7], side = [Math.cos(ride.h), -Math.sin(ride.h)];
    if (dt > 0) {
      const rate = (v > 3 && ride.y < .05 ? v * 1.1 + w * v * 7 : 0) + ride.slip * 12; for (let n = rate * dt + R(); n > 1; n--) { const s = R() - .5, k = v * .16 + w * 1.3 + ride.slip * .3; this.add(back[0] + side[0] * s * .1, ride.y + .05, back[1] + side[1] * s * .1, -ride.fx * v * -.25 + side[0] * s * k * 2.2, .6 + R() * k, -ride.fz * v * -.25 + side[1] * s * k * 2.2, .05 + R() * .05, .7 + w, .28 + R() * .35, .16, .155, .15, .1 + w * .1, 4); }
      if (ride.fall > .7 && v > 1.5) this.sparks(ride.x, .05, ride.z, .06 + v * .01); this.skid(ride, ride.locked || ride.slip > .9 || ride.fall > .7);
      const a = this.sa.array; if ((this.fd = (this.fd || 0) + dt) > .25) { for (let i = 0; i < a.length; i++) a[i] *= .985; this.fd = 0; } this.sa.needsUpdate = true;
    }
    let n = 0; for (const p of this.p) { if (p.l <= 0) continue; p.l -= dt; if (p.l <= 0) continue; p.vy -= p.grav * dt; p.x += p.vx * dt; p.y = Math.max(.02, p.y + p.vy * dt); p.z += p.vz * dt; p.size += p.grow * dt; this._m.compose(this._v.set(p.x, p.y, p.z), cam.quaternion, this._s.setScalar(p.size)); this.im.setMatrixAt(n, this._m); this.col.setXYZW(n, p.r, p.g, p.b, p.a * Math.min(1, p.l / p.L * 1.6)); n++; } this.im.count = n; this.im.visible = n > 0; if (n) { this.im.instanceMatrix.needsUpdate = true; this.col.needsUpdate = true; }
    cars.forEach((c, i) => { this._m.makeRotationY(-c.a - Math.PI / 2).setPosition(c.x, 0, c.z); this.pool.setMatrixAt(i, this._m); }); this.pool.instanceMatrix.needsUpdate = true;
  }
}
