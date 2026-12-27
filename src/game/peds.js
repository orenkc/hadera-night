// People on the pavements: they stroll, wait for the bus, wait for the green man, cross, and jump out of the way.
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export const YELL = ['היי! מדרכה!', 'לאט, זה לא מרוץ!', 'כמעט דרסת לי את הפיתה!', 'אמא שלך יודעת?', 'איפה הקסדה שלי כשצריך', 'צפצוף היה מספיק', 'אני אדם מבוגר!', 'וואו. קרוב.', 'ראיתי לך את הלוגו!', 'תגיד/י שלום לינשוף!', 'רגע, זה האוכל שלי?', 'שמור על המרחק, גבר או גברת!'];
export class Peds {
  constructor(map, signals, n, kinds = 6, seed = 11) {
    this.seed = seed; this.signals = signals; this.lines = (map.walks || []).map(a => { const P = [], L = [0]; for (let i = 0; i < a.length; i += 2) { P.push([a[i], a[i + 1]]); if (i) L.push(L.at(-1) + Math.hypot(a[i] - a[i - 2], a[i + 1] - a[i - 1])); } return { P, L, T: L.at(-1), x: [] }; });
    this.grid = new Map(); for (const l of this.lines) { const o = { i: 1 }; for (let t = 4; t < l.T - 2; t += 9) { this.at(l, t, o); const k = Math.floor(o.px / 70) * 4096 + Math.floor(o.pz / 70); (this.grid.get(k) || this.grid.set(k, []).get(k)).push([l, t]); } }
    // crossings join two pavement lines
    this.links = []; const link = (a, b, x, z, s) => { const l = { a, b, x, z, s }; this.links.push(l); a.l.x.push([a.t, l, 0]); b.l.x.push([b.t, l, 1]); }, half = [];
    for (const [x, z, a, h] of map.cross) { const e = [1, -1].map(s => { const q = this.project(x - Math.sin(a) * (h + 2.35) * s, z + Math.cos(a) * (h + 2.35) * s); return q && q.d < 4.5 ? q : null; }), s = signals?.near(x, z, 8); if (e[0] && e[1]) link(e[0], e[1], x, z, s); else if (e[0] || e[1]) half.push({ q: e[0] || e[1], x, z, s }); }
    for (let i = 0; i < half.length; i++) for (let j = i + 1; j < half.length; j++) { const A = half[i], B = half[j], d = Math.hypot(A.x - B.x, A.z - B.z); if (!A.used && !B.used && d > 5 && d < 22 && Math.hypot(A.q.x - B.q.x, A.q.z - B.q.z) > d) { A.used = B.used = 1; link(A.q, B.q, (A.x + B.x) / 2, (A.z + B.z) / 2, A.s || B.s); } }   // dual carriageway: both halves in one go
    this.stops = (map.stops || []).map(([x, z, a]) => ({ x, z, a })); this.list = Array.from({ length: n }, (_, i) => ({ i, kind: i % kinds, x: 1e4, z: 1e4, a: 0, t: 0, walk: 1, sp: 1.05 + this.R() * .45, dead: true, c: [this.R(), this.R(), this.R(), this.R()], h: .95 + this.R() * .09 })); this.ev = []; this.onRoad = []; this.fresh = true;
  }
  R() { return (this.seed = this.seed * 16807 % 2147483647) / 2147483647; }
  project(x, z) { let b = null; for (const l of this.lines) for (let i = 1; i < l.P.length; i++) { const [ax, az] = l.P[i - 1], [bx, bz] = l.P[i], L = l.L[i] - l.L[i - 1]; if (L < .01) continue; const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / (L * L))), px = ax + (bx - ax) * t, pz = az + (bz - az) * t, d = Math.hypot(px - x, pz - z); if (!b || d < b.d) b = { l, t: l.L[i - 1] + L * t, x: px, z: pz, d }; } return b; }
  at(l, t, o) { let i = o.i || 1; while (i < l.P.length - 1 && l.L[i] < t) i++; while (i > 1 && l.L[i - 1] > t) i--; o.i = i; const [ax, az] = l.P[i - 1], [bx, bz] = l.P[i], L = l.L[i] - l.L[i - 1] || 1, u = (t - l.L[i - 1]) / L; o.px = ax + (bx - ax) * u; o.pz = az + (bz - az) * u; o.dx = (bx - ax) / L; o.dz = (bz - az) / L; return o; }
  spawn(p, r, first) {
    if (p.i % 5 === 4) { const S = this.stops.filter(s => { const d = Math.hypot(s.x - r.x, s.z - r.z); return d < 120 && (first || d > 45); }); if (S.length) { const s = S[this.R() * S.length | 0], k = this.list.filter(q => q.stop === s && q !== p).length; if (k < 3) { const nx = -Math.cos(s.a), nz = -Math.sin(s.a), u = (k - 1) * .95 + this.R() * .3 - .2; p.stop = s; p.x = s.x + nx * (1.25 + this.R() * .35) - nz * u; p.z = s.z + nz * (1.25 + this.R() * .35) + nx * u; p.a = Math.atan2(-nx, -nz) + Math.PI + (this.R() - .5) * .9; p.walk = 0; p.state = 'wait'; p.dead = false; p.l = null; return; } } }
    p.stop = null; if (p.kind === 5 && this.rain !== undefined && !(this.rain > .12)) return; const gi = Math.floor(r.x / 70), gj = Math.floor(r.z / 70); for (let k = 0; k < 14; k++) { const L = this.grid.get((gi - 1 + (this.R() * 3 | 0)) * 4096 + gj - 1 + (this.R() * 3 | 0)); if (!L) continue; const [l, t] = L[this.R() * L.length | 0], o = this.at(l, t, {}), d = Math.hypot(o.px - r.x, o.pz - r.z); if (d > 105 || d < (first ? 9 : 48)) continue; Object.assign(p, { l, s: t, dir: this.R() < .5 ? 1 : -1, off: this.R() * .7 - .5, state: 'walk', walk: 1, dead: false, i2: 1, cool: 3, link: null, stun: 0 }); p.o = { i: 1 }; this.at(l, t, p.o); p.x = p.o.px; p.z = p.o.pz; p.a = Math.atan2(-p.o.dx * p.dir, -p.o.dz * p.dir); return; }
  }
  update(dt, r, cars = []) {
    this.ev.length = 0; this.onRoad.length = 0; if (!(dt > 0)) return; const rv = r.speed ?? Math.abs(r.v);
    for (const p of this.list) {
      const D = Math.hypot(p.x - r.x, p.z - r.z); if (p.dead || D > 125) { p.dead = true; this.spawn(p, r, this.fresh); if (p.dead) continue; }
      if (p.stun > 0) { p.stun -= dt; p.x += p.jx * dt; p.z += p.jz * dt; p.jx *= 1 - dt * 5; p.jz *= 1 - dt * 5; p.walk = 1; p.t += dt * 1.9; if (p.stun <= 0 && p.l) { const q = this.project(p.x, p.z); if (p.state !== 'cross' && q) { p.l = q.l; p.s = q.t; p.o.i = 1; } } }
      else if (p.state === 'walk') {
        p.s += p.dir * p.sp * dt; if (p.s < .5 || p.s > p.l.T - .5) { p.dir *= -1; p.s = Math.max(.5, Math.min(p.l.T - .5, p.s)); } const o = this.at(p.l, p.s, p.o), tx = o.px - o.dz * p.off, tz = o.pz + o.dx * p.off, k = Math.min(1, dt * 3); p.x += (tx - p.x) * k + o.dx * p.dir * p.sp * dt * (1 - k); p.z += (tz - p.z) * k + o.dz * p.dir * p.sp * dt * (1 - k); this.turn(p, Math.atan2(-o.dx * p.dir, -o.dz * p.dir), dt); p.t += p.sp * dt; p.walk = 1; p.cool -= dt;
        if (p.cool <= 0) for (const [t, l, side] of p.l.x) if (Math.abs(t - p.s) < .25) { p.cool = 6; if (this.R() < (l.s ? .75 : .5)) { p.link = l; p.side = side; p.state = 'curb'; p.wait = 0; } break; }
      } else if (p.state === 'curb') {
        const l = p.link, A = p.side ? l.b : l.a, B = p.side ? l.a : l.b; this.turn(p, Math.atan2(-(B.x - A.x), -(B.z - A.z)), dt); p.walk = 0; p.t += dt * .35; p.wait += dt; const clear = !cars.some(c => { const dx = l.x - c.x, dz = l.z - c.z, d = Math.hypot(dx, dz); return d < 6 || d < 26 && c.v > 1.5 && (dx * c.vx + dz * c.vz) / (d * c.v) > .8; }) && !(Math.hypot(l.x - r.x, l.z - r.z) < 22 && rv > 3);
        if (l.s ? this.signals.walk(l.s) : clear || p.wait > 9 && p.wait % 3 < .1) { p.state = 'cross'; p.u = 0; p.fx = p.x; p.fz = p.z; } else if (p.wait > 45) { p.state = 'walk'; p.cool = 9; }
      } else if (p.state === 'cross') {
        const l = p.link, B = p.side ? l.a : l.b, dx = B.x - p.fx, dz = B.z - p.fz, L = Math.hypot(dx, dz), sp = p.sp * 1.18; p.u += sp * dt / L; if (p.u >= 1) { Object.assign(p, { l: B.l, s: B.t, state: 'walk', cool: 8, dir: this.R() < .5 ? 1 : -1, x: B.x, z: B.z }); p.o.i = 1; } else { p.x = p.fx + dx * p.u; p.z = p.fz + dz * p.u; this.turn(p, Math.atan2(-dx, -dz), dt); p.t += sp * dt; p.walk = 1; this.onRoad.push(p); }
      } else { p.walk = 0; p.t += dt * .3; }
      // ---- the scooter: a jump aside, some words, and trouble if you really touch them
      p.mad = Math.max(0, (p.mad || 0) - dt); if (D < 5 && rv > 2.2) {
        const dx = p.x - r.x, dz = p.z - r.z, U = dx * r.fx + dz * r.fz, V = dx * -r.fz + dz * r.fx, tt = U / Math.max(rv, .1); if (U > -.5 && tt < .55 && Math.abs(V) < 1.15 && p.stun <= 0) { const sd = V >= 0 ? 1 : -1; p.stun = .75; p.jx = -r.fz * sd * 4.6; p.jz = r.fx * sd * 4.6; if (!p.mad) { p.mad = 6; this.ev.push({ k: 'yell', p, text: YELL[this.R() * YELL.length | 0] }); } }
        if (Math.abs(U) < 1 && Math.abs(V) < .42 && !(p.hit > 0)) { p.hit = 4; this.ev.push({ k: 'bump', p, v: rv }); }
      } p.hit = Math.max(0, (p.hit || 0) - dt);
    }
    this.fresh = false;
  }
  turn(p, a, dt) { p.a = wrap(p.a + wrap(a - p.a) * Math.min(1, dt * 6)); }
}
