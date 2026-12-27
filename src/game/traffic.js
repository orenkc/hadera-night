// A thin stream of night traffic on the real street graph, plus near-miss detection.
import { LANE } from '../world/roads.js';
const TOP = { secondary: 13, tertiary: 11.5, residential: 9, living_street: 6 }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export class Traffic {
  constructor(roads, n, { seed = 5, signals = null, stops = [], buses = 0, police = 0 } = {}) { Object.assign(this, { roads, seed, signals }); this.main = roads.list.filter(q => q.out.some(e => /tertiary|secondary/.test(e.s.c))); this.stops = stops.map(([x, z, a]) => ({ x, z, a })); this.walkers = [];
    this.cars = Array.from({ length: n + buses }, (_, i) => ({ i, type: i >= n ? 'bus' : i < police ? 'police' : i % 6 === 5 ? 'taxi' : 'car', k: i >= n ? 3 : i < police ? 1 : i % 3, paint: i < police ? 0 : i % 6 === 5 ? 0 : (i * 5 + 1) % 8, hl: i >= n ? 5.95 : 2.1, hw: i >= n ? 1.27 : .88, wb: i >= n ? 5.2 : 2.7, dwell: 0, served: null, lights: 0, x: 1e4, z: 1e4, a: 0, v: 0, vx: 0, vz: 0, stuck: 0, honk: 0, min: 9, last: 1e9, cool: 0, path: [] })); this.ev = []; this.fresh = true; }
  R() { return (this.seed = this.seed * 16807 % 2147483647) / 2147483647; }
  /** append lane points for one more street segment */
  extend(c) {
    const e = c.edge, n = e.to, o1 = n.out.filter(q => q.to !== e.from), o2 = c.type === 'bus' ? o1.filter(q => /tertiary|secondary/.test(q.s.c)) : o1, opts = o2.length ? o2 : o1, pick = (opts.length ? opts : n.out)[this.R() * (opts.length || n.out.length) | 0]; if (!pick) return false;
    this.lay(c, n, pick); return true;
  }
  lay(c, from, e) { const dx = (e.to.x - from.x) / e.L, dz = (e.to.z - from.z) / e.L, off = e.s.o ? 0 : LANE[e.s.c] || 1.6, m = Math.max(1, Math.round(e.L / 3)); for (let i = 1; i <= m; i++) { const t = (i - .5) / m * e.L; c.path.push([from.x + dx * t - dz * off, from.z + dz * t + dx * off, TOP[e.s.c] || 9]); } c.edge = { from, to: e.to }; }
  spawn(c, p, first) {
    const pool = (c.type === 'bus' ? this.main : this.roads.list).filter(n => Math.abs(n.x - p.x) < 262 && Math.abs(n.z - p.z) < 262); if (!pool.length) return;
    for (let t = 0; t < 60; t++) {
      const n = pool[this.R() * pool.length | 0], d = Math.hypot(n.x - p.x, n.z - p.z), ahead = (n.x - p.x) * p.fx + (n.z - p.z) * p.fz; if (d < (first ? 40 : ahead > 0 ? 120 : 70) || d > 260 || this.cars.some(q => q !== c && Math.hypot(q.x - n.x, q.z - n.z) < 16 + q.hl + c.hl - 4.2)) continue;
      const E = c.type === 'bus' ? n.out.filter(q => /tertiary|secondary/.test(q.s.c)) : n.out, e = E[this.R() * E.length | 0]; c.served = null; c.dwell = 0; c.path = []; this.lay(c, n, e); const q = c.path[0], w = c.path[1] || [e.to.x, e.to.z]; c.x = q[0]; c.z = q[1]; c.a = Math.atan2(e.to.z - n.z, e.to.x - n.x); c.v = 6; c.stuck = 0; c.min = 9; c.last = 1e9; return;
    }
  }
  update(dt, ride) {
    this.ev.length = 0; if (!(dt > 0)) return; const p = { x: ride.x, z: ride.z, fx: ride.fx, fz: ride.fz };
    for (const c of this.cars) {
      const D = Math.hypot(c.x - p.x, c.z - p.z); if (this.fresh || !c.edge || D > 300 || c.stuck > 14 && D > 60) this.spawn(c, p, this.fresh);
      if (!c.edge) continue; while (c.path.length < 12) if (!this.extend(c)) break;
      while (c.path.length > 2 && Math.hypot(c.path[0][0] - c.x, c.path[0][1] - c.z) < 2.6 + c.v * .28 + (c.type === 'bus' ? 1.6 : 0)) c.path.shift();
      const t = c.path[0]; if (!t) continue; const e = wrap(Math.atan2(t[1] - c.z, t[0] - c.x) - c.a), C = Math.cos(c.a), S = Math.sin(c.a); let bend = 0; for (let i = 1; i < Math.min(5, c.path.length); i++) bend = Math.max(bend, Math.abs(wrap(Math.atan2(c.path[i][1] - c.path[i - 1][1], c.path[i][0] - c.path[i - 1][0]) - c.a)));
      let want = Math.min((c.type === 'bus' ? .85 : 1) * t[2] * (.88 + c.i % 5 * .05), 13 / (1 + bend * 1.9 + Math.abs(e) * 1.5)), block = null;
      const nose = c.hl - 2.1, side = c.hw - .88, look = (x, z, r, hit, len = 2.1) => { const dx = x - c.x, dz = z - c.z, U = dx * C + dz * S - nose, V = Math.abs(-dx * S + dz * C); if (U > 0 && U < 26 + len && V < r + side + Math.max(0, U - 6) * .03) { const w = Math.max(0, (U - 3.1 - len) * .85); if (w < want) { want = w; block = hit; } } };
      for (const q of this.cars) if (q !== c && Math.abs(q.x - c.x) + Math.abs(q.z - c.z) < 46) { const same = Math.cos(q.a - c.a); if (same > -.3 && !(same < .5 && q.stuck > c.stuck)) { look(q.x, q.z, 1.75 + q.hw - .88, q, q.hl); if (q.hl > 3) look(q.x - Math.cos(q.a) * 4, q.z - Math.sin(q.a) * 4, 2, q); } } look(p.x, p.z, 1.25, 'rider', 1.2); for (const w of this.walkers) if (Math.abs(w.x - c.x) + Math.abs(w.z - c.z) < 30) look(w.x, w.z, 1.7, 'walker', 1.6);
      // ---- signals: stop at the line unless it is already too late to brake
      if (this.signals) for (const a of this.signals.all) { const dx = a.x - c.x, dz = a.z - c.z; if (Math.abs(dx) + Math.abs(dz) > 60) continue; const U = dx * C + dz * S - c.hl, V = Math.abs(-dx * S + dz * C); if (U < -.6 || U > 34 || V > 2.6 || a.dx * C + a.dz * S < .75 || this.signals.open(a)) continue; if (U < c.v * c.v / 13 - .5) continue; const w = Math.max(0, (U - .7) * .75); if (w < want) { want = w; block = 'signal'; } }
      if (c.type === 'bus') { if (c.dwell > 0) { c.dwell -= dt; want = 0; block = 'stop'; } else for (const b of this.stops) { if (b === c.served) continue; const dx = b.x - c.x, dz = b.z - c.z; if (Math.abs(dx) + Math.abs(dz) > 40) continue; const U = dx * C + dz * S - 3, V = -dx * S + dz * C; if (U > -1 && U < 26 && V > 0 && V < 5.2) { const w = Math.max(0, U * .5); if (w < want) want = w; if (U < 1.2 && c.v < 1) { c.dwell = 5.5; c.served = b; this.ev.push({ k: 'doors', c }); } } } }
      c.v += Math.max(-7.5 * dt, Math.min(2.3 * dt, want - c.v)); if (c.v < .02) c.v = 0; c.stuck = c.v < .4 && block !== 'signal' && block !== 'stop' && block !== 'walker' ? c.stuck + dt : 0; c.lights = Math.max(0, c.lights - dt);
      if (block === 'rider' && c.v < 1.5) { c.honk += dt; if (c.honk > 1.6) { c.honk = -4 - this.R() * 4; this.ev.push({ k: 'honk', c }); } } else c.honk = Math.min(c.honk + dt, 0);
      c.a = wrap(c.a + Math.max(-1, Math.min(1, Math.tan(Math.max(-.62, Math.min(.62, e * 1.7))) * c.v / c.wb)) * dt * (1 + c.v * .05)); c.vx = Math.cos(c.a) * c.v; c.vz = Math.sin(c.a) * c.v; c.x += c.vx * dt; c.z += c.vz * dt; c.dist = (c.dist || 0) + c.v * dt; c.brake = want < c.v - .6 || c.v < .3 ? 1 : 0;
      // ---- near miss: smallest gap between bike and bodywork during one pass, paid when the gap opens again
      c.cool = Math.max(0, c.cool - dt); if (D < 9 + c.hl) {
        let gap = 9; for (const o of [.7, 0, -.7]) { const dx = ride.x + p.fx * o - c.x, dz = ride.z + p.fz * o - c.z, U = Math.abs(dx * C + dz * S) - c.hl, V = Math.abs(-dx * S + dz * C) - c.hw; gap = Math.min(gap, Math.hypot(Math.max(0, U), Math.max(0, V))); }
        gap = Math.max(0, gap - .34); const rv = Math.hypot(ride.fx * ride.v - c.vx, ride.fz * ride.v - c.vz); if (gap < c.min) { c.min = gap; c.rv = rv; } if (c.hitT > 0) c.min = 9;
        if (c.min < 1.05 && gap > c.min + .5 && !c.cool) { if (c.rv > 7.5 && ride.v > 5 && !ride.fall) this.ev.push({ k: 'near', c, gap: c.min, rv: c.rv }); c.cool = 4; c.min = 9; }
      } else c.min = 9; c.hitT = Math.max(0, (c.hitT || 0) - dt);
    }
    this.fresh = false;
  }
  hit(c) { c.hitT = 3; c.v *= .25; c.min = 9; c.cool = 4; }
}
