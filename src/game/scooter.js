import * as THREE from 'three/webgpu';
import { smoothstep } from '../render/ss.js';
import { positionLocal, normalLocal, uniform, vec3, vec4, float, sin, cos, mix, texture, uv, time, mat3 } from 'three/tsl';
import { loadGLB } from '../world/props.js';
import { LAYER_NOREFLECT } from '../render/materials.js';
const NAVY = [.016, .02, .075], LIME = [.52, .78, .03];
function art(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export function owl(g, x, y, r, a, b) { // brand mark: owl face made from two moons
  g.save(); g.translate(x, y); g.fillStyle = a; g.beginPath(); g.moveTo(-r, -r * .95); g.quadraticCurveTo(0, -r * .35, r, -r * .95); g.quadraticCurveTo(r * 1.25, r * .5, 0, r * 1.15); g.quadraticCurveTo(-r * 1.25, r * .5, -r, -r * .95); g.fill();
  for (const s of [-1, 1]) { g.fillStyle = b; g.beginPath(); g.arc(s * r * .44, -r * .06, r * .37, 0, 7); g.fill(); g.fillStyle = a; g.beginPath(); g.arc(s * r * .44 + s * r * .1, -r * .12, r * .27, 0, 7); g.fill(); } g.fillStyle = b; g.beginPath(); g.moveTo(-r * .13, r * .26); g.lineTo(r * .13, r * .26); g.lineTo(0, r * .56); g.fill(); g.restore();
}
const flip = (g, h) => { g.translate(0, h); g.scale(1, -1); };
export async function makeRig(M) {
  const [sc, rd] = await Promise.all([loadGLB('./models/scooter.glb'), loadGLB('./models/rider.glb')]);
  const box = (w, h) => art(w, h, (g) => { g.fillStyle = '#c9f227'; g.fillRect(0, 0, w, h); g.fillStyle = '#b4dc12'; for (let i = -h; i < w; i += 64) { g.beginPath(); g.moveTo(i, h); g.lineTo(i + 22, h); g.lineTo(i + 22 + h, 0); g.lineTo(i + h, 0); g.fill(); } g.fillStyle = '#c9f227'; g.beginPath(); g.roundRect(26, 26, w - 52, h - 52, 30); g.fill(); owl(g, w * .77, h * .46, h * .25, '#10163f', '#c9f227'); g.fillStyle = '#10163f'; g.direction = 'rtl'; g.textAlign = 'right'; g.textBaseline = 'middle'; let z = h * .4; do { g.font = `400 ${z}px "Secular One"`; z -= 3; } while (g.measureText('ינשוף').width > w * .5); g.fillText('ינשוף', w * .6, h * .4); g.font = `500 ${h * .105}px Heebo`; g.fillText('משלוחים · כל הלילה', w * .6, h * .68); });
  const plate = art(512, 460, (g, w, h) => { g.fillStyle = '#f2b90c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#161616'; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#1846a0'; g.fillRect(16, 16, 70, h - 32); g.fillStyle = '#fff'; g.font = '700 40px Heebo'; g.textAlign = 'center'; g.fillText('IL', 51, h - 50); g.fillStyle = '#141414'; g.font = '700 178px Heebo'; g.fillText('483', 295, 205); g.fillText('27·61', 295, 390); });
  const back = art(1024, 368, (g, w, h) => { g.fillStyle = '#0a0e2c'; g.fillRect(0, 0, w, h); g.fillStyle = '#dfe6d2'; g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '400 210px "Secular One"'; g.fillText('ינשוף', w / 2, h / 2 + 10); });
  const phone = art(256, 512, (g, w, h) => { g.fillStyle = '#0d1420'; g.fillRect(0, 0, w, h); g.strokeStyle = '#33415c'; g.lineWidth = 16; for (const [a, b, c, d] of [[-10, 380, 270, 300], [60, 0, 90, 520], [200, 0, 180, 520], [-10, 150, 270, 110]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } g.strokeStyle = '#c9f227'; g.lineWidth = 18; g.beginPath(); g.moveTo(88, 470); g.lineTo(78, 356); g.lineTo(190, 324); g.lineTo(186, 128); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(88, 440, 17, 0, 7); g.fill(); g.fillStyle = '#c9f227'; g.fillRect(0, 0, w, 74); g.fillStyle = '#10163f'; g.font = '700 40px Heebo'; g.textAlign = 'center'; g.fillText('שניר', w / 2, 52); });
  const brake = uniform(0), beam = uniform(1), ind = uniform(0), steerU = uniform(0), S = M.solid;
  const e = (c, k, u = 1) => vec3(...c).mul(k).mul(u);
  const glowMat = (c, em) => { const m = S({ color: c, rough: .15 }); m.emissiveNode = em; return m; };
  const mats = {
    paint: S({ color: NAVY, rough: .3, coat: 1, beads: 70 }), accent: S({ color: LIME, rough: .4, coat: 1 }), plastic: S({ color: [.017, .017, .019], rough: .55, tex: 'concrete' }), plastic_gloss: S({ color: [.01, .01, .012], rough: .16 }), rubber: S({ color: [.012, .012, .013], rough: .72 }), alloy: S({ color: [.33, .34, .36], rough: .34, metal: 1 }), chrome: S({ color: [.75, .76, .78], rough: .1, metal: 1 }), steel: S({ color: [.34, .33, .32], rough: .4, metal: 1 }), seat: S({ color: [.022, .02, .021], rough: .52, tex: 'fabric' }), grip: S({ color: [.014, .014, .015], rough: .75 }),
    headlight: glowMat([.9, .95, 1], vec3(9, 9.8, 11).mul(beam)), drl: glowMat([1, 1, 1], vec3(5, 5.6, 6.6)), taillight: glowMat([.35, .006, .006], vec3(2.2, .03, .02).mul(brake.mul(4.2).add(1))), indicator: S({ color: [.6, .2, .01], rough: .2 }), screen: glowMat([.01, .01, .012], vec3(.12, .32, .42)), mirror: S({ color: [.85, .87, .9], rough: .03, metal: 1 }), boxshell: S({ color: [.02, .024, .085], rough: .42, grain: .15, beads: 60 }), reflector: S({ color: [.8, .8, .78], rough: .28 }),
    decal_box: M.decal(box(1024, 690), { rough: .45, dim: .5 }), decal_side: M.decal(box(1024, 776), { rough: .45, dim: .5 }), plate: M.decal(plate), phone_ui: M.decal(phone, { glow: 1.1 }), decal_back: M.decal(back, { rough: .5 }),
    jacket: S({ color: [.017, .02, .06], rough: .56, tex: 'fabric' }), jacket_accent: S({ color: LIME.map(v => v * .8), rough: .55 }), trousers: S({ color: [.017, .018, .021], rough: .66, tex: 'fabric' }), boots: S({ color: [.014, .013, .013], rough: .45 }), sole: S({ color: [.04, .038, .036], rough: .8 }), gloves: S({ color: [.012, .012, .014], rough: .6, tex: 'fabric' }), helmet: S({ color: NAVY, rough: .25, coat: 1, beads: 80 }), helmet_accent: S({ color: LIME, rough: .3, coat: 1 }), visor: S({ color: [.006, .007, .01], rough: .05, env: 1.6 }), zip: S({ color: [.008, .008, .008], rough: .5 }),
  };
  for (const k of ['decal_box', 'decal_side', 'plate', 'phone_ui', 'decal_back']) { mats[k].polygonOffset = false; }
  mats.windscreen = new THREE.MeshPhysicalNodeMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false }); mats.windscreen.colorNode = vec4(.55, .62, .66, .13); mats.windscreen.roughnessNode = float(.05); mats.windscreen.envMapIntensity = 1.5;
  // sleeves follow the bars: rotate about the steering axis, weighted toward the hands
  const armMats = {}; const arm = m => armMats[m.uuid] ??= (() => { const c = m.clone(); for (const k of ['colorNode', 'roughnessNode', 'metalnessNode', 'normalNode', 'emissiveNode']) c[k] = m[k]; const p = positionLocal, w = smoothstep(.16, -.2, p.z), a = steerU.mul(w), px = p.x, pz = p.z.add(.3); c.positionNode = vec3(px.mul(cos(a)).add(pz.mul(sin(a))), p.y, pz.mul(cos(a)).sub(px.mul(sin(a))).sub(.3)); return c; })();
  const root = new THREE.Group(), lean = new THREE.Group(), pitch = new THREE.Group(); root.add(lean); lean.add(pitch); pitch.add(sc, rd);
  for (const s of [sc, rd]) s.traverse(o => { if (o.isMesh) { const n = o.material.name, m = mats[n]; if (!m) console.warn('no material', n); let isArm = false; o.traverseAncestors(a => { if (/^arm/.test(a.name)) isArm = true; }); if (/^arm/.test(o.name)) isArm = true; o.material = isArm ? arm(m || mats.plastic) : m || mats.plastic; o.castShadow = n !== 'windscreen'; o.receiveShadow = true; o.frustumCulled = false; if (n === 'windscreen') { o.layers.set(LAYER_NOREFLECT); o.renderOrder = 5; } } });
  const g = n => sc.getObjectByName(n) || rd.getObjectByName(n), steer = g('steer'), wf = g('wheelF'), wr = g('wheelR'), head = g('head'), legA = g('legL'), legB = g('legL_down'); legB.visible = false;
  // front wheel + mudguard turn with the bars about the raked steering axis
  const AX = new THREE.Vector3(0, .91, .42).normalize(), piv = new THREE.Vector3(0, .278, -.664), sg = new THREE.Group(), inner = new THREE.Group(); sg.position.copy(piv); inner.position.copy(piv).negate(); sg.add(inner); sc.updateMatrixWorld(true); const par = steer.parent; par.add(sg); inner.add(steer, wf);
  const spot = new THREE.SpotLight(0xfff3e0, 0, 60, .46, .8, 1.7); spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.camera.near = .6; spot.shadow.camera.far = 40; spot.shadow.bias = -.0012; spot.shadow.normalBias = .02; spot.position.set(0, .74, -.72); spot.target.position.set(0, .05, -11); root.add(spot, spot.target);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(.95, 2.3).rotateX(-Math.PI / 2), M.blob); blob.position.y = .012; blob.layers.set(LAYER_NOREFLECT); blob.renderOrder = 2; root.add(blob);
  return { root, lean, pitch, steerGroup: sg, AX, wf, wr, head, legA, legB, brake, beam, steerU, spot, mats, blob };
}
/** single-track model: speed + lean-limited yaw, kerbs, circle/segment collisions */
export class Ride {
  constructor(rig, mask, col) { Object.assign(this, { rig, mask, col }); this.x = 0; this.z = 0; this.h = 0; this.v = 0; this.st = 0; this.lean = 0; this.pit = 0; this.pv = 0; this.y = 0; this.yf = 0; this.yr = 0; this.roll = 0; this.hit = 0; this.odo = 0; this.thr = 0; }
  place(x, z, h) { this.x = x; this.z = z; this.h = h; this.v = 0; this.st = 0; this.lean = 0; this.yf = this.yr = this.mask.height(x, z); this.apply(0); }
  get fx() { return -Math.sin(this.h); } get fz() { return -Math.cos(this.h); }
  step(dt, inp) {
    if (!(dt > 0)) { this.apply(0); return; }
    const n = Math.max(1, Math.ceil(dt / (1 / 120))); for (let i = 0; i < n; i++) this._step(dt / n, inp); this.apply(dt);
  }
  _step(dt, { gas, brake, steer, hold }) {
    const v0 = this.v, VM = 16.7; this.thr += (gas - this.thr) * Math.min(1, dt * 6); let a = 0;
    if (this.v > -.05) { a += this.thr * 4.6 * Math.max(0, 1 - (this.v / VM) ** 2) - (this.v > .05 ? .35 + this.v * this.v * .0035 + (gas ? 0 : .7) : 0); if (brake) a -= this.v > .15 ? 7.2 * brake : 1.4 * brake; } else { a += gas * 5 + 1.0 - (brake ? 2.3 * brake * Math.max(0, 1 + this.v / 1.6) : 0); }
    this.v += a * dt; if (!gas && !brake && Math.abs(this.v) < .12) this.v = 0; if (v0 < 0 && this.v > 0 && !gas) this.v = 0; if (hold && v0 >= 0 && this.v < 0) this.v = 0;   // Space is only a brake, S also reverses
    const av = Math.abs(this.v), G = 9.81, ayMax = 5.6, lim = Math.min(.62, Math.atan(ayMax * 1.33 / Math.max(.6, av * av))); const tgt = steer * lim, rate = 3.2 + 4 / (1 + av * .35);
    this.st += (tgt - this.st) * Math.min(1, dt * rate); const yaw = this.v / 1.33 * Math.tan(this.st); this.h += yaw * dt; const L = Math.max(-.62, Math.min(.62, Math.atan(this.v * yaw / G))); this.lean += (L - this.lean) * Math.min(1, dt * 7);
    this.x += this.fx * this.v * dt; this.z += this.fz * this.v * dt; this.odo += Math.abs(this.v) * dt; this.roll += this.v * dt / .278;
    this.collide(); const yf = this.mask.height(this.x + this.fx * .66, this.z + this.fz * .66), yr = this.mask.height(this.x - this.fx * .66, this.z - this.fz * .66), r = 1 - Math.exp(-dt * 22), k = r * Math.min(1, .25 + av * .3); const dy = Math.abs(yf - this.yf); if (dy > .04 && av > 2) this.pv += (yf > this.yf ? 1 : -1) * dy * dt * 60; this.yf += (yf - this.yf) * k; this.yr += (yr - this.yr) * k;
    const acc = (this.v - v0) / dt; this.pv += (-this.pit * 190 - this.pv * 17 + acc * .9) * dt; this.pit += this.pv * dt; this.hit = Math.max(0, this.hit - dt * 2);
  }
  collide() {
    for (const o of [.62, -.5]) { const px = this.x + this.fx * o, pz = this.z + this.fz * o, c = this.col.push(px, pz, .3); if (c) { this.x += c.x; this.z += c.z; const l = Math.hypot(c.x, c.z) || 1, nx = c.x / l, nz = c.z / l, dir = Math.sign(this.v) || 1, into = -(this.fx * nx + this.fz * nz) * dir; if (into > 0) { const imp = into * Math.abs(this.v); if (imp > 1.5) this.hit = Math.min(1, imp / 9); const side = Math.sign(this.fx * nz - this.fz * nx) || 1; if (into < .85) this.h += side * dir * (1 - into) * .02 * Math.min(4, Math.abs(this.v)) * -1; this.v *= into > .6 ? -.12 : 1 - into * .12; } } }
  }
  apply(dt) {
    const r = this.rig, y = (this.yf + this.yr) / 2; this.y = y; r.root.position.set(this.x, y, this.z); r.root.rotation.set(0, this.h, 0); r.lean.rotation.z = this.lean + (Math.abs(this.v) < .4 ? .045 * (1 - Math.abs(this.v) / .4) : 0); r.pitch.rotation.x = this.pit * .16 + Math.atan2(this.yf - this.yr, 1.33); r.pitch.position.y = -Math.abs(this.pit) * .02;
    const vis = this.st * (Math.abs(this.v) < 5 ? 1 : .8); r.steerGroup.setRotationFromAxisAngle(r.AX, vis); r.steerU.value = vis; r.wf.rotation.x = -this.roll; r.wr.rotation.x = -this.roll; r.head.rotation.set(this.pit * -.08, this.st * .55 + this.lean * .25, -this.lean * .55); const stop = Math.abs(this.v) < .6; r.legA.visible = !stop; r.legB.visible = stop;
  }
}
export class Collider {        // spatial hash of wall segments and round obstacles
  constructor(cell = 8) { this.c = cell; this.g = new Map(); }
  _ins(o, x0, z0, x1, z1) { for (let i = Math.floor(x0 / this.c); i <= Math.floor(x1 / this.c); i++) for (let j = Math.floor(z0 / this.c); j <= Math.floor(z1 / this.c); j++) { const k = i * 4096 + j; (this.g.get(k) || this.g.set(k, []).get(k)).push(o); } }
  seg(ax, az, bx, bz) { this._ins({ ax, az, bx, bz }, Math.min(ax, bx) - 1, Math.min(az, bz) - 1, Math.max(ax, bx) + 1, Math.max(az, bz) + 1); }
  poly(P) { P.forEach((p, i) => { const q = P[(i + 1) % P.length]; this.seg(p[0], p[1], q[0], q[1]); }); }
  circle(x, z, r) { this._ins({ x, z, r }, x - r - 1, z - r - 1, x + r + 1, z + r + 1); }
  obb(x, z, a, hl, hw) { const c = Math.cos(a), s = Math.sin(a); this.poly([[-hl, -hw], [hl, -hw], [hl, hw], [-hl, hw]].map(([u, v]) => [x + c * u - s * v, z + s * u + c * v])); }
  near(x, z) { return this.g.get(Math.floor(x / this.c) * 4096 + Math.floor(z / this.c)) || []; }
  push(x, z, r) { let X = 0, Z = 0, any = false; for (const o of this.near(x, z)) { let cx, cz, R = r; if (o.r !== undefined) { cx = o.x; cz = o.z; R += o.r; } else { const dx = o.bx - o.ax, dz = o.bz - o.az, t = Math.max(0, Math.min(1, ((x - o.ax) * dx + (z - o.az) * dz) / (dx * dx + dz * dz || 1))); cx = o.ax + dx * t; cz = o.az + dz * t; } const dx = x + X - cx, dz = z + Z - cz, d = Math.hypot(dx, dz); if (d < R) { any = true; const k = (R - d) / (d || 1e-3); X += dx * k; Z += dz * k; } } return any ? { x: X, z: Z } : null; }
  /** first wall hit along a segment, 0..1 */
  cast(x0, z0, x1, z1) { let best = 1; const seen = new Set(), n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 2) + 1; for (let i = 0; i <= n; i++) for (const o of this.near(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n)) { if (o.r !== undefined || o.low || seen.has(o)) continue; seen.add(o); const rx = x1 - x0, rz = z1 - z0, sx = o.bx - o.ax, sz = o.bz - o.az, D = rx * sz - rz * sx; if (Math.abs(D) < 1e-9) continue; const t = ((o.ax - x0) * sz - (o.az - z0) * sx) / D, u = ((o.ax - x0) * rz - (o.az - z0) * rx) / D; if (t > 0 && t < best && u >= 0 && u <= 1) best = t; } return best; }
}
