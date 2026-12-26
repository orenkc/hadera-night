// A calm rider: follows the legal route in the right lane, stops for red, people and cars.
// Drives the film camera's hands-free mode and the automated playtests. Call about ten times a second.
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export class Autopilot {
  constructor({ roads, traffic, signals, peds }) { Object.assign(this, { roads, traffic, signals, peds }); this.stuck = this.back = this.wait = 0; this.goal = null; }
  /** ride round town without a destination */
  roam(r, pace = 10.5) { const g = this.goal; if (!g || Math.hypot(g.x - r.x, g.z - r.z) < 26) { const L = this.roads.list; for (let k = 0; k < 60; k++) { const n = L[Math.random() * L.length | 0], d = Math.hypot(n.x - r.x, n.z - r.z); if (d > 160 && d < 520) { this.goal = { x: n.x, z: n.z, rx: n.x, rz: n.z }; break; } } } return this.goal ? this.drive(r, this.goal, pace) : { gas: 0, brake: 0, steer: 0 }; }
  drive(r, t, pace = 11) {
    const K = { gas: 0, brake: 0, steer: 0 }; if (!t) return r.v > .3 ? { ...K, brake: 1 } : K; if (r.fall) return K;
    const D = Math.hypot(t.x - r.x, t.z - r.z), R = this.roads.route(r.x, r.z, t.x, t.z, r.speed > 2 ? r.h : null), P = []; let prev = R.pts[0]; for (const q of R.pts.slice(1)) { const L = Math.hypot(q[0] - prev[0], q[1] - prev[1]); if (L > .3) { const dx = (q[0] - prev[0]) / L, dz = (q[1] - prev[1]) / L, off = 1.5; for (let s = 1.5; s <= L + .1; s += 1.5) P.push([prev[0] + dx * s - dz * off, prev[1] + dz * s + dx * off]); } prev = q; }
    P.push([t.rx, t.rz], [t.x, t.z]); const left = R.len + Math.hypot(t.x - R.pts.at(-1)[0], t.z - R.pts.at(-1)[1]); let aim, look = 3.2 + Math.abs(r.v) * .55, s = 0; for (const q of P) { aim = q; if (Math.hypot(q[0] - r.x, q[1] - r.z) > look) { if ((q[0] - r.x) * r.fx + (q[1] - r.z) * r.fz > 0 || ++s > 3) break; } } if (left < 9 || D < 7) aim = [t.x, t.z]; else if (r.mask.at(r.x, r.z) !== 2 && Math.hypot(R.pts[0][0] - r.x, R.pts[0][1] - r.z) > 3.5) aim = R.pts[0];
    let e = wrap(Math.atan2(-(aim[0] - r.x), -(aim[1] - r.z)) - r.h), far = 0; { const L2 = 9 + r.v * 1.5; for (const q of P) if (Math.hypot(q[0] - r.x, q[1] - r.z) > L2) { far = Math.abs(wrap(Math.atan2(-(q[0] - r.x), -(q[1] - r.z)) - r.h)); break; } }
    let want = Math.max(2.6, pace - Math.abs(e) * 9 - Math.max(0, far - .25) * 7); want = Math.min(want, Math.sqrt(Math.max(0, left - 1.6) * 5) + .4); if (D < 2.6) want = 0;
    let red = false; for (const a of this.signals.all) { const dx = a.x - r.x, dz = a.z - r.z; if (Math.abs(dx) + Math.abs(dz) > 40 || a.dx * r.fx + a.dz * r.fz < .7 || this.signals.open(a)) continue; const U = dx * a.dx + dz * a.dz - 1.2, V = Math.abs(dx * -a.dz + dz * a.dx); if (U > -.4 && U < 30 && V < 4 && U > r.v * r.v / 15 - 1) { want = Math.min(want, Math.max(0, U - .6) * .8); red = red || U < 6; } }
    for (const w of this.peds.list) { if (w.dead) continue; const dx = w.x - r.x, dz = w.z - r.z, U = dx * r.fx + dz * r.fz, V = Math.abs(dx * -r.fz + dz * r.fx); if (U > 0 && U < 4 + r.v * .9 && V < 1.3) want = Math.min(want, Math.max(1.2, (U - 2.5) * .8)); }
    this.wait = Math.abs(r.v) < .4 && !red ? this.wait + 1 : Math.max(0, this.wait - 3); if (this.wait < 60) for (const c of this.traffic.cars) { const dx = c.x - r.x, dz = c.z - r.z, U = dx * r.fx + dz * r.fz, V = Math.abs(dx * -r.fz + dz * r.fx); if (U > 0 && U < 6 + r.v * 1.1 && V < 1.5) want = Math.min(want, Math.max(0, (U - 4.4) * .7)); }
    this.stuck = Math.abs(r.v) < .4 && want > 1 ? this.stuck + 1 : 0; if (this.stuck > 25) { this.back = 14; this.stuck = 0; } if (this.back-- > 0) return { gas: 0, brake: 1, steer: e > 0 ? -1 : 1 };
    K.gas = r.v < want - .3 ? 1 : 0; K.brake = r.v > want + 1 || want === 0 && r.v > .05 ? 1 : 0; if (want === 0 && r.v <= .05) K.brake = 0; K.steer = Math.max(-1, Math.min(1, e * 2.6)); return K;
  }
}
