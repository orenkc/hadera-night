// Cinematic camera. 'title' plays slow establishing shots of the living street behind the start screen;
// 'film' follows a moving rider in vertical 9:16 with no interface at all.
import * as THREE from 'three/webgpu';
const ease = t => t * t * (3 - 2 * t), V = (x, y, z) => new THREE.Vector3(x, y, z), cl = (v, a, b) => Math.max(a, Math.min(b, v));
export class Director {
  constructor({ camera, ride, col, traffic, peds, map, places, mask, post }) { Object.assign(this, { camera, ride, col, traffic, peds, map, places, mask, post }); this.mode = null; this.i = 0; this.t = 0; this.p = V(0, 2, 0); this.l = V(0, 1, 0); this.sp = V(0, 0, 0); this.sl = V(0, 0, 0); this.auto = true; this.hand = 0; this.focus = ride; }
  get on() { return !!this.mode; }
  start(mode) { this.mode = mode; this.i = -1; this.next(); }
  stop() { this.mode = null; this.focus = this.ride; this.post.U.fade.value = 1; }
  clear(a, b) { return this.col.cast(a.x, a.z, b.x, b.z) >= .999; }
  next() { const L = this.mode === 'title' ? TITLE : FILM; for (let k = 0; k < L.length; k++) { this.i = (this.i + 1) % L.length; const s = L[this.i](this); if (s) { this.s = s; this.t = 0; this.first = true; return; } } this.s = L[0](this) || this.s; this.t = 0; this.first = true; }
  update(dt) {
    const s = this.s; if (!s) return; this.t += dt; const title = this.mode === 'title', T = s.T, k = Math.min(1, this.t / T); let r = s.at(k, this.t, dt); if (r === false || this.t > T && (title || this.auto)) { this.next(); r = this.s.at(0, 0, dt); if (r === false) return; }
    const { p, l, fov, smooth = 0 } = r, first = this.first; this.first = false; if (first || !smooth) { this.sp.copy(p); this.sl.copy(l); } else { this.sp.lerp(p, 1 - Math.exp(-dt * smooth)); this.sl.lerp(l, 1 - Math.exp(-dt * smooth * 1.6)); }
    this.hand += dt; const n = (f, o) => Math.sin(this.hand * f + o) * .6 + Math.sin(this.hand * f * 2.3 + o * 2) * .4, a = s.shake ?? .012, c = this.camera; c.position.set(this.sp.x + n(.7, 1) * a, Math.max(.16, this.sp.y + n(.9, 2) * a), this.sp.z + n(.8, 3) * a); c.lookAt(this.sl.x + n(.6, 4) * a, this.sl.y + n(.75, 5) * a, this.sl.z); const F = title ? fov : Math.min(88, 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.32) * 180 / Math.PI); if (Math.abs(c.fov - F) > .01) { c.fov = F; c.updateProjectionMatrix(); } c.updateMatrixWorld();
    this.focus = s.focus || this.ride; if (title) this.post.U.fade.value = cl(Math.min(this.t / .9, (T - this.t) / .7), 0, 1);
  }
}
// ---------------------------------------------------------------- start screen: a slow walk round the hero street
const near = (L, r, f = () => true) => L.filter(f).sort((a, b) => Math.hypot(a.x - r.x, a.z - r.z) - Math.hypot(b.x - r.x, b.z - r.z))[0];
const TITLE = [
  d => { const r = d.ride, f = [r.fx, r.fz], s = [-r.fz, r.fx], tall = d.camera.aspect < 1, W = d.camera.aspect > 2 ? -1.3 : -.8; return { T: 9, at: k => { const a = .72 - ease(k) * .5, R = (tall ? 5.4 : 4.5) - k * .5, x = r.x + (f[0] * -Math.cos(a) + s[0] * Math.sin(a)) * -R, z = r.z + (f[1] * -Math.cos(a) + s[1] * Math.sin(a)) * -R; return { p: V(x, .62 + k * .25, z), l: tall ? V(r.x, .1, r.z) : V(r.x + s[0] * W, .92, r.z + s[1] * W), fov: tall ? 50 : 36 }; } }; },       // the rider, close and low
  d => { const r = d.ride, f = [r.fx, r.fz], s = [-r.fz, r.fx]; return { T: 9, at: k => { const u = 12 + ease(k) * 16; return { p: V(r.x + f[0] * u + s[0] * .8, .2 + k * .12, r.z + f[1] * u + s[1] * .8), l: V(r.x + f[0] * (u + 14) - s[0] * 7, 2.1, r.z + f[1] * (u + 14) - s[1] * 7), fov: 44 }; } }; },   // skimming the puddles toward the neon
  d => { const r = d.ride, f = [r.fx, r.fz], s = [-r.fz, r.fx]; return { T: 10, at: k => { const e = ease(k); return { p: V(r.x - f[0] * (26 - e * 14) + s[0] * 2, 27 - e * 15, r.z - f[1] * (26 - e * 14) + s[1] * 2), l: V(r.x + f[0] * 40, 3 + e * 2, r.z + f[1] * 40), fov: 42 }; } }; },   // crane down over the trees
  d => { const q = d.places.shops[0]; if (!q) return null; const n = [q.x - q.door[0], q.z - q.door[1]], L = Math.hypot(...n), N = [n[0] / L, n[1] / L], T = [-N[1], N[0]]; return { T: 9, focus: q, at: k => { const u = 4.5 - ease(k) * 7; return { p: V(q.x + N[0] * 1.6 + T[0] * u, 1.55, q.z + N[1] * 1.6 + T[1] * u), l: V(q.door[0] + T[0] * u * .25, 2.3, q.door[1] + T[1] * u * .25), fov: 50 }; } }; },   // along the shop window
  d => { const c = near(d.traffic.cars, d.ride, c => c.v > 3 && Math.hypot(c.x - d.ride.x, c.z - d.ride.z) < 85); if (!c) return null; const q = V(0, 0, 0); return { T: 7.5, focus: c, at: (k, t) => { const f = [Math.cos(c.a), Math.sin(c.a)], bus = c.hl > 3, w = bus ? 4.4 : 3.1; q.set(c.x + f[0] * (c.hl + 3.4) - f[1] * -w * .8, .75, c.z + f[1] * (c.hl + 3.4) + f[0] * -w * .8); if (Math.hypot(c.x - d.ride.x, c.z - d.ride.z) > 120) return false; return { p: q, l: V(c.x, bus ? 1.5 : .85, c.z), fov: 40, smooth: 5 }; } }; },   // leading a passing car
  d => { const s = d.map.stops.map(([x, z, a]) => ({ x, z, a })).sort((a, b) => Math.hypot(a.x - d.ride.x, a.z - d.ride.z) - Math.hypot(b.x - d.ride.x, b.z - d.ride.z))[0]; if (!s || Math.hypot(s.x - d.ride.x, s.z - d.ride.z) > 110) return null; const c = Math.cos(s.a), n = Math.sin(s.a); return { T: 9, focus: s, at: k => { const e = ease(k); return { p: V(s.x + c * (7.5 - e * 2.6) - n * (4 - e * 3), 1.3, s.z + n * (7.5 - e * 2.6) + c * (4 - e * 3)), l: V(s.x - c * 1.6, 1.35, s.z - n * 1.6), fov: 38 }; } }; },   // people waiting for the last bus
];
// ---------------------------------------------------------------- film: everything keeps the rider in a tall frame
const rel = (r, f, s, y) => V(r.x + r.fx * f - r.fz * s, r.y + y, r.z + r.fz * f + r.fx * s), body = (r, y = 1.05, f = 0) => V(r.x + r.fx * f, r.y + y, r.z + r.fz * f);
const track = (T, f, s, y, ly, fov, o = {}) => d => { const r = d.ride, a = rel(r, f, s, y); if (d.col.cast(r.x, r.z, a.x, a.z) < .98) return null; let bad = 0; return { T, shake: o.shake, at: (k, t, dt) => { const q = o.move ? o.move(ease(k)) : [f, s, y], p = rel(r, ...q); bad = d.col.cast(r.x, r.z, p.x, p.z) < .97 ? bad + dt : 0; if (bad > .25) return false; return { p, l: body(r, ly, o.lead || 0), fov, smooth: o.smooth || 7 }; } }; };
const FILM = [
  track(7, -4.6, .5, 1.15, 1.25, 46, { move: k => [-4.8 + k * .9, .7 - k * 1.2, .7 + k * .9], lead: 1 }),                      // rear, rising
  track(6.5, 4.6, 1.2, .8, 1.0, 40, { move: k => [5.2 - k * 1.2, 1.7 - k * 2.6, .55 + k * .7], smooth: 9 }),                     // leading, looking back at the headlight
  track(6, -.4, 3.4, .7, .85, 44, { move: k => [-1.6 + k * 2.6, 3.3, .5 + k * .3], smooth: 9 }),                                  // side by side
  d => { const r = d.ride; if (r.speed < 4) return null; const u = 15 + r.speed * 1.3; let p = null; for (const s of [4.9, -4.9, 6.2, -6.2]) { const q = rel(r, u, s, 0); if (!d.mask.road(q.x, q.z) && !d.col.push(q.x, q.z, .5) && d.clear(q, r)) { p = V(q.x, .5, q.z); break; } } if (!p) return null; return { T: 5.5, shake: .02, at: (k, t) => { const D = Math.hypot(r.x - p.x, r.z - p.z); if (D > 34 && t > 1.5 || t > .6 && D > 8 && !d.clear(p, r)) return false; return { p, l: body(r, .95, .6), fov: cl(62 - D * 1.25, 24, 58), smooth: 9 }; } }; },   // waiting on the kerb, whip pan
  track(7, -3, 0, 9, .6, 44, { move: k => [-7 + k * 5, 2 - k * 3, 6.5 + k * 5], lead: 3, smooth: 4 }),                            // drone
  track(4.5, -1.5, .75, .28, .34, 52, { move: k => [-1.75 + k * .3, .62, .26], lead: -.5, smooth: 16, shake: .006 }),             // rear wheel and spray
  track(6, -1.1, -.55, 1.75, 1.25, 58, { move: k => [-1.35, -.5 + k * .25, 1.72], lead: 6, smooth: 14, shake: .008 }),          // over the shoulder
  track(6.5, 3, -2.6, .3, 1.3, 50, { move: k => [6.5 - k * 9, -2.7, .28], smooth: 8 }),                                         // low, letting them ride past
];
export const FILM_SHOTS = FILM.length;
