// Scooter dynamics. Pure numbers (no three.js), so node can measure it: see tools/test/feel.mjs.
// The rider asks for a lean, the machine rolls into it with inertia, and only then does it turn. Tyres have a finite
// sideways grip that depends on what is under them; past it the bike keeps travelling where it was going: a slide.
const G = 9.81, WB = 1.33, clamp = (v, a, b) => v < a ? a : v > b ? b : v, sgn = v => v < 0 ? -1 : 1, ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export class Ride {
  constructor(rig, mask, col) {
    Object.assign(this, { rig, mask, col, dyn: [], ev: [], puddle: () => 0 }); this.x = this.z = this.h = 0; this.zero();
  }
  zero() { this.v = this.s = this.r = this.st = this.lean = this.lv = this.pit = this.pv = this.bob = this.bv = this.thr = this.ax = this.ay = this.beta = this.hit = this.fall = this.wet = this.jolt = 0; this.roll ??= 0; this.odo ??= 0; this.slip = 0; this.drift = 0; this.side = 1; this.mu = .74; this.locked = false; }
  place(x, z, h) { this.zero(); this.x = x; this.z = z; this.h = h; this.yf = this.yr = this.mask.height(x, z); this.ev.length = 0; this.apply(0); }
  get fx() { return -Math.sin(this.h); } get fz() { return -Math.cos(this.h); } get speed() { return Math.hypot(this.v, this.s); }
  step(dt, inp) { if (!(dt > 0)) { this.apply(0); return; } const n = Math.max(1, Math.ceil(dt * 120 - 1e-6)); for (let i = 0; i < n; i++) this._step(dt / n, inp); this.apply(dt); }
  _step(dt, inp) {
    let { gas = 0, brake = 0, steer = 0, hold = 0 } = inp; const down = this.fall > 0; if (down) { gas = brake = steer = hold = 0; this.fall = Math.max(0, this.fall - dt); }
    const v0 = this.v, av = Math.abs(v0), wet = this.wet = av > .5 ? this.puddle(this.x, this.z) : this.wet, m = this.mask.at(this.x, this.z), mu = this.mu = (m === 2 ? .76 : m === 1 ? .7 : .6) - wet * .3 + (1 - (this.damp ?? 1)) * .1 - (this.rain || 0) * .05, grip = mu * G * (this.tune?.grip || 1);
    // ---- drive and brakes: CVT, about 8 kW against 215 kg with rider and box
    this.thr += (gas - this.thr) * Math.min(1, dt * (gas > this.thr ? 4.5 : 12)); let a = 0; const rear = hold && v0 > 2.2;
    if (v0 > -.05) { a = this.thr * (this.tune?.power || 1) * Math.min(4.7, 40 / Math.max(av, 1)) * Math.min(1, .4 + av / 2.4); if (v0 > .05) a -= .35 + .0048 * av * av + (gas ? 0 : .85); if (brake) a -= v0 > .15 ? Math.min(6.1, grip * .84) * brake : 1.5 * brake; if (hold && v0 > 0) a -= v0 > 2.2 ? 2.9 : 5; }
    else a = gas * 5 + 1 - (brake ? 2.4 * brake * Math.max(0, 1 + v0 / 1.6) : 0);
    if (down) a = -sgn(v0) * Math.min(6.5, av / dt);
    // ---- roll first, turn second
    const low = av / WB * Math.tan(.62), want = steer * Math.min(6.4 / Math.max(av, 1), low) * sgn(v0); this.st += (steer * Math.min(.62, Math.atan(6.4 * WB / Math.max(.6, av * av))) - this.st) * Math.min(1, dt * 7);
    const phi = Math.atan(av * want / G) * sgn(v0), K = 40 + 26 / (1 + av * .4); this.lv += ((phi - this.lean) * K - this.lv * 1.7 * Math.sqrt(K)) * dt; this.lean = clamp(this.lean + this.lv * dt, -.72, .72);
    const w = ss(2.2, 5.5, av); let rr = want * (1 - w) + (av > 1 ? G * Math.tan(this.lean) / v0 * w : 0); const be = this.beta = this.speed > 1 && v0 > 0 ? Math.atan2(this.s, Math.max(av, .4)) : 0;
    if (v0 > -.15) rr += steer * 1.5 * (1 - ss(0, 2.6, av));                               // feet down: shuffle the bike round on the spot
    if (rear) rr += steer * 1.25 * Math.min(1, v0 / 7);                                   // locked rear wheel steps out
    rr -= be * (rear ? .5 : 1.7) + sgn(be) * Math.max(0, Math.abs(be) - .72) * 9;         // trail pulls the nose back toward the travel direction
    if (down) rr = this.side * 1.1 * Math.min(1, av / 4); this.r += (rr - this.r) * Math.min(1, dt * 10); this.h += this.r * dt;
    // ---- tyres: velocity stays put in the world while the body turns under it, grip drags it round
    let u = v0 - this.s * this.r * dt, s = this.s + v0 * this.r * dt; const sliding = Math.abs(s) > 1.1, k = down ? .5 : rear ? .4 : sliding && this.thr > .6 ? .62 : 1, lim = grip * k * Math.sqrt(Math.max(.15, 1 - Math.min(1, a / grip) ** 2)), as = clamp(-s * 16, -lim, lim), ds = as * dt; s += ds; u += a * dt + (sliding && this.thr > .3 && u > 0 ? Math.abs(ds) * .3 : 0);
    if (!gas && !brake && Math.abs(u) < .12) u = 0; if (v0 < 0 && u > 0 && !gas) u = 0; if (hold && v0 >= 0 && u < 0) u = 0; if (down && v0 * u < 0) u = 0; if (Math.abs(u) < .3) s *= .9;
    this.v = u; this.s = s; this.ax += ((u - v0) / dt - this.ax) * Math.min(1, dt * 18); this.ay += (as - this.ay) * Math.min(1, dt * 18); this.locked = !!rear; this.slip = Math.max(0, Math.abs(s) - .55) + (rear ? .8 : 0); this.drift = Math.abs(be) > .2 && av > 3.5 && !down ? this.drift + dt : 0;
    this.x += (this.fx * u + Math.cos(this.h) * s) * dt; this.z += (this.fz * u - Math.sin(this.h) * s) * dt; this.odo += Math.abs(u) * dt; this.roll += (rear ? u * .1 : u) * dt / .278; this.rollF = (this.rollF || 0) + u * dt / .278;
    this.collide(dt);
    // ---- ground and springs
    const f = this.mask.height(this.x + this.fx * .66, this.z + this.fz * .66), b = this.mask.height(this.x - this.fx * .66, this.z - this.fz * .66), q = 1 - Math.exp(-dt * (10 + av * 5)); for (const [n, y] of [['yf', f], ['yr', b]]) { const d = y - this[n], up = n === 'yf' ? 1 : -1; if (Math.abs(d) > .09 && !this['c' + n]) { this['c' + n] = 1; const j = av * (d > 0 ? 1 : .55); this.jolt = Math.max(this.jolt, j); this.pv += up * sgn(d) * Math.min(2.6, j * .3); this.bv -= sgn(d) * Math.min(1.1, j * .12); if (d > 0) this.v *= 1 - Math.min(.16, av * .012); if (j > 1.5) this.ev.push({ k: 'kerb', j }); } if (Math.abs(d) < .03) this['c' + n] = 0; this[n] += d * q; }
    const acc = clamp(this.ax, -9, 6); this.pv += (-this.pit * 170 - this.pv * 14 + acc * 1.35) * dt; this.pit += this.pv * dt; this.bv += (-this.bob * 210 - this.bv * 11 - Math.abs(this.lean) * av * .35) * dt; this.bob = clamp(this.bob + this.bv * dt, -.06, .05); this.hit = Math.max(0, this.hit - dt * 2); this.jolt = Math.max(0, this.jolt - dt * 12);
  }
  collide(dt) {
    const c = Math.cos(this.h), sn = Math.sin(this.h); let Vx = this.fx * this.v + c * this.s, Vz = this.fz * this.v - sn * this.s, touched = false;
    const contact = (px, pz, ox, vx, vz, what) => { // push out, then resolve the approach speed along the contact normal
      this.x += px; this.z += pz; const l = Math.hypot(px, pz); if (l < 1e-7) return; const nx = px / l, nz = pz / l, vn = (Vx - vx) * nx + (Vz - vz) * nz; if (vn >= -.02) return; touched = true; const imp = -vn, e = imp > 2 ? .22 : 0; Vx -= (1 + e) * vn * nx; Vz -= (1 + e) * vn * nz;
      const tx = -nz, tz = nx, vt = (Vx - vx) * tx + (Vz - vz) * tz, fr = Math.min(Math.abs(vt), imp * .3) * sgn(vt); Vx -= tx * fr; Vz -= tz * fr;
      const go = sgn(this.fx * tx + this.fz * tz), ax = tx * go, az = tz * go, cr = this.fx * az - this.fz * ax; if (this.v > .5 && ox > 0) this.h -= clamp(cr, -.5, .5) * Math.min(1, dt * 9);       // the bars get knocked along the wall
      if (imp > 1.6) { this.hit = Math.max(this.hit, Math.min(1, imp / 9)); this.ev.push({ k: 'crash', imp, what, own: this.speed, x: this.x - nx * .3, z: this.z - nz * .3 }); if (imp > 8.2 && !this.fall) { this.fall = 2; this.side = sgn(this.lean || cr); this.ev.push({ k: 'fall', imp, what }); } }
    };
    for (const o of [.62, -.5]) {
      const p = this.col.push(this.x + this.fx * o, this.z + this.fz * o, .3); if (p) contact(p.x, p.z, o, 0, 0, p.tag || 'wall');
      for (const d of this.dyn) { const dx = this.x + this.fx * o - d.x, dz = this.z + this.fz * o - d.z; if (dx * dx + dz * dz > 16) continue; const C = Math.cos(d.a), S = Math.sin(d.a), U = dx * C + dz * S, V = -dx * S + dz * C, qu = clamp(U, -d.hl, d.hl), qv = clamp(V, -d.hw, d.hw); let eu = U - qu, ev = V - qv, L = Math.hypot(eu, ev), push; if (L > .3) continue; if (L < 1e-5) { const au = d.hl - Math.abs(U), aw = d.hw - Math.abs(V); if (au < aw) { eu = sgn(U); ev = 0; push = au + .3; } else { eu = 0; ev = sgn(V); push = aw + .3; } } else { eu /= L; ev /= L; push = .3 - L; } contact((eu * C - ev * S) * push, (eu * S + ev * C) * push, o, d.vx, d.vz, d); }
    }
    if (touched) { const C = Math.cos(this.h), S = Math.sin(this.h); this.v = Vx * -S + Vz * -C; this.s = Vx * C - Vz * S; }
  }
  apply(dt) {
    const r = this.rig, y = (this.yf + this.yr) / 2, av = Math.abs(this.v); this.y = y; r.root.position.set(this.x, y, this.z); r.root.rotation.set(0, this.h, 0);
    const T = 2 - this.fall, over = this.fall > 0 ? this.side * 1.28 * ss(0, .28, T) * (1 - ss(1.25, 1.95, T)) : 0, idle = av < .4 && !this.fall ? .045 * (1 - av / .4) : 0;
    r.lean.rotation.z = clamp(this.lean + this.beta * .22, -.8, .8) * (this.fall > 0 ? 1 - ss(0, .3, T) : 1) + idle + over; r.pitch.rotation.x = this.pit * .3 + Math.atan2(this.yf - this.yr, WB); r.pitch.position.y = clamp(-Math.abs(this.pit) * .02 + this.bob * .25, -.02, .02);
    const vis = clamp((av < 5 ? this.st : Math.atan(this.r * WB / av)) - this.beta * .9 - this.lv * .035, -.62, .62); r.steerGroup.setRotationFromAxisAngle(r.AX, vis); r.steerU.value = vis; r.wf.rotation.x = -(this.rollF || 0); r.wr.rotation.x = -this.roll;
    const k = clamp(this.lean * .13, -.08, .08); r.rider.rotation.z = k; r.rider.position.set(Math.sin(k) * .8, this.bob * .35, 0); r.head.rotation.set(this.pit * -.12, clamp(this.st * .55 + this.lean * .4 - this.beta * .5, -.7, .7), -this.lean * .55); const stop = av < .6 && !this.fall; r.legA.visible = !stop; r.legB.visible = stop;
  }
}
export class Collider {        // spatial hash of wall segments and round obstacles
  constructor(cell = 8) { this.c = cell; this.g = new Map(); }
  _ins(o, x0, z0, x1, z1) { for (let i = Math.floor(x0 / this.c); i <= Math.floor(x1 / this.c); i++) for (let j = Math.floor(z0 / this.c); j <= Math.floor(z1 / this.c); j++) { const k = i * 4096 + j; (this.g.get(k) || this.g.set(k, []).get(k)).push(o); } }
  seg(ax, az, bx, bz, tag) { this._ins({ ax, az, bx, bz, tag }, Math.min(ax, bx) - 1, Math.min(az, bz) - 1, Math.max(ax, bx) + 1, Math.max(az, bz) + 1); }
  poly(P, tag) { P.forEach((p, i) => { const q = P[(i + 1) % P.length]; this.seg(p[0], p[1], q[0], q[1], tag); }); }
  circle(x, z, r) { this._ins({ x, z, r }, x - r - 1, z - r - 1, x + r + 1, z + r + 1); }
  obb(x, z, a, hl, hw, tag) { const c = Math.cos(a), s = Math.sin(a); this.poly([[-hl, -hw], [hl, -hw], [hl, hw], [-hl, hw]].map(([u, v]) => [x + c * u - s * v, z + s * u + c * v]), tag); }
  near(x, z) { return this.g.get(Math.floor(x / this.c) * 4096 + Math.floor(z / this.c)) || []; }
  push(x, z, r) { let X = 0, Z = 0, any = false, tag; for (const o of this.near(x, z)) { let cx, cz, R = r; if (o.r !== undefined) { cx = o.x; cz = o.z; R += o.r; } else { const dx = o.bx - o.ax, dz = o.bz - o.az, t = Math.max(0, Math.min(1, ((x - o.ax) * dx + (z - o.az) * dz) / (dx * dx + dz * dz || 1))); cx = o.ax + dx * t; cz = o.az + dz * t; } const dx = x + X - cx, dz = z + Z - cz, d = Math.hypot(dx, dz); if (d < R) { any = true; tag = o.tag || tag; const k = (R - d) / (d || 1e-3); X += dx * k; Z += dz * k; } } return any ? { x: X, z: Z, tag } : null; }
  /** is a trunk or a bin standing in the line of sight? */
  blocked(x0, z0, x1, z1) { const dx = x1 - x0, dz = z1 - z0, L = dx * dx + dz * dz || 1, n = Math.ceil(Math.sqrt(L) / 4); for (let i = 0; i <= n; i++) for (const o of this.near(x0 + dx * i / n, z0 + dz * i / n)) { if (!(o.r >= .2)) continue; const t = ((o.x - x0) * dx + (o.z - z0) * dz) / L; if (t < .12 || t > 1) continue; if (Math.hypot(x0 + dx * t - o.x, z0 + dz * t - o.z) < o.r + .32) return true; } return false; }
  /** first wall hit along a segment, 0..1 */
  cast(x0, z0, x1, z1) { let best = 1; const seen = new Set(), n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 2) + 1; for (let i = 0; i <= n; i++) for (const o of this.near(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n)) { if (o.r !== undefined || o.low || seen.has(o)) continue; seen.add(o); const rx = x1 - x0, rz = z1 - z0, sx = o.bx - o.ax, sz = o.bz - o.az, D = rx * sz - rz * sx; if (Math.abs(D) < 1e-9) continue; const t = ((o.ax - x0) * sz - (o.az - z0) * sx) / D, u = ((o.ax - x0) * rz - (o.az - z0) * rx) / D; if (t > 0 && t < best && u >= 0 && u <= 1) best = t; } return best; }
}
