// A thin stream of night traffic on the real street graph, plus near-miss detection.
import { LANE } from '../world/roads.js';
const TOP = { secondary: 13, tertiary: 11.5, residential: 9, living_street: 6 }, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export class Traffic {
  constructor(roads, n, seed = 5) { this.roads = roads; this.seed = seed; this.cars = Array.from({ length: n }, (_, i) => ({ i, k: i % 3, paint: (i * 5 + 1) % 8, hl: 2.1, hw: .88, x: 1e4, z: 1e4, a: 0, v: 0, vx: 0, vz: 0, stuck: 0, honk: 0, min: 9, last: 1e9, cool: 0, path: [] })); this.ev = []; this.fresh = true; }
  R() { return (this.seed = this.seed * 16807 % 2147483647) / 2147483647; }
  /** append lane points for one more street segment */
  extend(c) {
    const e = c.edge, n = e.to, opts = n.out.filter(q => q.to !== e.from), pick = (opts.length ? opts : n.out)[this.R() * (opts.length || n.out.length) | 0]; if (!pick) return false;
    this.lay(c, n, pick); return true;
  }
  lay(c, from, e) { const dx = (e.to.x - from.x) / e.L, dz = (e.to.z - from.z) / e.L, off = e.s.o ? 0 : LANE[e.s.c] || 1.6, m = Math.max(1, Math.round(e.L / 3)); for (let i = 1; i <= m; i++) { const t = (i - .5) / m * e.L; c.path.push([from.x + dx * t - dz * off, from.z + dz * t + dx * off, TOP[e.s.c] || 9]); } c.edge = { from, to: e.to }; }
  spawn(c, p, first) {
    for (let t = 0; t < 60; t++) {
      const n = this.roads.list[this.R() * this.roads.list.length | 0], d = Math.hypot(n.x - p.x, n.z - p.z), ahead = (n.x - p.x) * p.fx + (n.z - p.z) * p.fz; if (d < (first ? 40 : ahead > 0 ? 120 : 70) || d > 260 || this.cars.some(q => q !== c && Math.hypot(q.x - n.x, q.z - n.z) < 16)) continue;
      const e = n.out[this.R() * n.out.length | 0]; c.path = []; this.lay(c, n, e); const q = c.path[0], w = c.path[1] || [e.to.x, e.to.z]; c.x = q[0]; c.z = q[1]; c.a = Math.atan2(e.to.z - n.z, e.to.x - n.x); c.v = 6; c.stuck = 0; c.min = 9; c.last = 1e9; return;
    }
  }
  update(dt, ride) {
    this.ev.length = 0; if (!(dt > 0)) return; const p = { x: ride.x, z: ride.z, fx: ride.fx, fz: ride.fz };
    for (const c of this.cars) {
      const D = Math.hypot(c.x - p.x, c.z - p.z); if (this.fresh || !c.edge || D > 300 || c.stuck > 14 && D > 60) this.spawn(c, p, this.fresh);
      if (!c.edge) continue; while (c.path.length < 12) if (!this.extend(c)) break;
      while (c.path.length > 2 && Math.hypot(c.path[0][0] - c.x, c.path[0][1] - c.z) < 2.6 + c.v * .28) c.path.shift();
      const t = c.path[0]; if (!t) continue; const e = wrap(Math.atan2(t[1] - c.z, t[0] - c.x) - c.a), C = Math.cos(c.a), S = Math.sin(c.a); let bend = 0; for (let i = 1; i < Math.min(5, c.path.length); i++) bend = Math.max(bend, Math.abs(wrap(Math.atan2(c.path[i][1] - c.path[i - 1][1], c.path[i][0] - c.path[i - 1][0]) - c.a)));
      let want = Math.min(t[2] * (.88 + c.i % 5 * .05), 13 / (1 + bend * 1.9 + Math.abs(e) * 1.5)), block = null;
      const look = (x, z, r, hit) => { const dx = x - c.x, dz = z - c.z, U = dx * C + dz * S, V = Math.abs(-dx * S + dz * C); if (U > 0 && U < 26 && V < r + Math.max(0, U - 6) * .03) { const w = Math.max(0, (U - 5.2) * .85); if (w < want) { want = w; block = hit; } } };
      for (const q of this.cars) if (q !== c && Math.abs(q.x - c.x) + Math.abs(q.z - c.z) < 32) { const same = Math.cos(q.a - c.a); if (same > -.3 && !(same < .5 && q.stuck > c.stuck)) look(q.x, q.z, 1.75, q); } look(p.x, p.z, 1.25, 'rider');
      c.v += Math.max(-7.5 * dt, Math.min(2.3 * dt, want - c.v)); if (c.v < .02) c.v = 0; c.stuck = c.v < .4 ? c.stuck + dt : 0;
      if (block === 'rider' && c.v < 1.5) { c.honk += dt; if (c.honk > 1.6) { c.honk = -4 - this.R() * 4; this.ev.push({ k: 'honk', c }); } } else c.honk = Math.min(c.honk + dt, 0);
      c.a = wrap(c.a + Math.max(-1, Math.min(1, Math.tan(Math.max(-.62, Math.min(.62, e * 1.7))) * c.v / 2.7)) * dt * (1 + c.v * .05)); c.vx = Math.cos(c.a) * c.v; c.vz = Math.sin(c.a) * c.v; c.x += c.vx * dt; c.z += c.vz * dt; c.dist = (c.dist || 0) + c.v * dt; c.brake = want < c.v - .6 || c.v < .3 ? 1 : 0;
      // ---- near miss: smallest gap between bike and bodywork during one pass, paid when the gap opens again
      c.cool = Math.max(0, c.cool - dt); if (D < 9) {
        let gap = 9; for (const o of [.7, 0, -.7]) { const dx = ride.x + p.fx * o - c.x, dz = ride.z + p.fz * o - c.z, U = Math.abs(dx * C + dz * S) - c.hl, V = Math.abs(-dx * S + dz * C) - c.hw; gap = Math.min(gap, Math.hypot(Math.max(0, U), Math.max(0, V))); }
        gap = Math.max(0, gap - .34); const rv = Math.hypot(ride.fx * ride.v - c.vx, ride.fz * ride.v - c.vz); if (gap < c.min) { c.min = gap; c.rv = rv; } if (c.hitT > 0) c.min = 9;
        if (c.min < 1.05 && gap > c.min + .5 && !c.cool) { if (c.rv > 7.5 && ride.v > 5 && !ride.fall) this.ev.push({ k: 'near', c, gap: c.min, rv: c.rv }); c.cool = 4; c.min = 9; }
      } else c.min = 9; c.hitT = Math.max(0, (c.hitT || 0) - dt);
    }
    this.fresh = false;
  }
  hit(c) { c.hitT = 3; c.v *= .25; c.min = 9; c.cool = 4; }
}
