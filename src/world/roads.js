// Drivable street graph from the OSM centrelines: routing, projection, lane geometry.
export const LANE = { residential: 1.65, living_street: 1.4, tertiary: 1.8, secondary: 1.85, unclassified: 1.7 };
const key = (x, z) => Math.round(x * 2) + ',' + Math.round(z * 2);
export class Roads {
  constructor(map) {
    const I = map.meta.inner, inside = (x, z) => { let r = false; for (let i = 0, j = I.length - 2; i < I.length; j = i, i += 2) if (I[i + 1] > z !== I[j + 1] > z && x < (I[j] - I[i]) * (z - I[i + 1]) / (I[j + 1] - I[i + 1]) + I[i]) r = !r; return r; }; this.N = new Map(); this.S = [];
    for (const r of map.roads) {
      const P = []; for (let i = 0; i < r.p.length; i += 2) P.push([r.p[i], r.p[i + 1]]);
      let o = r.o || 0; if (!o && /tertiary|secondary/.test(r.c)) { // roundabouts are one-way by definition, OSM leaves it implied
        let turn = 0, L = 0, pa = null; for (let i = 1; i < P.length; i++) { const dx = P[i][0] - P[i - 1][0], dz = P[i][1] - P[i - 1][1], a = Math.atan2(dz, dx); L += Math.hypot(dx, dz); if (pa !== null) turn += Math.atan2(Math.sin(a - pa), Math.cos(a - pa)); pa = a; } if (turn < -.35 && L / -turn < 24) o = 1;
      }
      for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; if (!inside(...a) || !inside(...b)) continue; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .01) continue; const A = this.node(a), B = this.node(b), s = { A, B, L, c: r.c, n: r.n, o }; if (A === B) continue; this.S.push(s); if (o >= 0) A.out.push({ to: B, s, L }); if (o <= 0) B.out.push({ to: A, s, L }); }
    }
    this.prune(); this.index();
  }
  /** coarse grid so that nearest-street questions stay cheap on a big map */
  index() { this.G = new Map(); for (const s of this.S) { const x0 = Math.min(s.A.x, s.B.x), x1 = Math.max(s.A.x, s.B.x), z0 = Math.min(s.A.z, s.B.z), z1 = Math.max(s.A.z, s.B.z); for (let i = Math.floor(x0 / 60); i <= Math.floor(x1 / 60); i++) for (let j = Math.floor(z0 / 60); j <= Math.floor(z1 / 60); j++) { const k = i * 4096 + j; (this.G.get(k) || this.G.set(k, []).get(k)).push(s); } } }
  /** nodes within r of a point */
  around(x, z, r) { const o = []; for (const n of this.list) if (Math.abs(n.x - x) < r && Math.abs(n.z - z) < r) o.push(n); return o; }
  node(p) { const k = key(...p); let n = this.N.get(k); if (!n) this.N.set(k, n = { k, x: p[0], z: p[1], out: [] }); return n; }
  /** keep only the largest set of nodes that can all reach each other, so nothing can drive into a trap */
  prune() {
    const nodes = [...this.N.values()], rev = new Map(nodes.map(n => [n, []])); for (const n of nodes) for (const e of n.out) rev.get(e.to).push(n);
    const flood = (s, next) => { const v = new Set([s]), q = [s]; while (q.length) for (const m of next(q.pop())) if (!v.has(m)) { v.add(m); q.push(m); } return v; }; let best = new Set(); const seen = new Set();
    for (const s of nodes) { if (seen.has(s)) continue; const f = flood(s, n => n.out.map(e => e.to)), b = flood(s, n => rev.get(n)), c = new Set([...f].filter(x => b.has(x))); for (const x of c) seen.add(x); if (c.size > best.size) best = c; }
    for (const [k, n] of this.N) if (!best.has(n)) this.N.delete(k); else n.out = n.out.filter(e => best.has(e.to)); this.S = this.S.filter(s => best.has(s.A) && best.has(s.B)); this.list = [...best];
  }
  /** nearest point on the network */
  project(x, z) { const i = Math.floor(x / 60), j = Math.floor(z / 60); for (const r of [1, 3]) { const L = new Set(); for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (const s of this.G.get((i + a) * 4096 + j + b) || []) L.add(s); const q = this.nearest(L, x, z); if (q && q.d < r * 55) return q; } return this.nearest(this.S, x, z); }
  nearest(L, x, z) { let b = null, bd = 1e9; for (const s of L) { const dx = s.B.x - s.A.x, dz = s.B.z - s.A.z, t = Math.max(0, Math.min(1, ((x - s.A.x) * dx + (z - s.A.z) * dz) / (s.L * s.L))), px = s.A.x + dx * t, pz = s.A.z + dz * t, d = Math.hypot(px - x, pz - z); if (d < bd) { bd = d; b = { s, t, x: px, z: pz, d }; } } return b; }
  /** shortest legal ride between two points: [[x,z]…] along the centreline, plus its length. A scooter may push a wrong-way street at a cost. */
  route(x, z, X, Z, heading = null) {
    const a = this.project(x, z), b = this.project(X, Z); if (!a || !b) return { pts: [[x, z], [X, Z]], len: Math.hypot(X - x, Z - z) };
    const D = new Map(), P = new Map(), Q = new Set(), WRONG = 3.5, push = (n, d, p) => { if (d < (D.get(n) ?? 1e9)) { D.set(n, d); P.set(n, p); Q.add(n); } }, f = heading === null ? null : [-Math.sin(heading), -Math.cos(heading)];
    const seg = a.s, ux = (seg.B.x - seg.A.x) / seg.L, uz = (seg.B.z - seg.A.z) / seg.L, along = f ? f[0] * ux + f[1] * uz : 0, back = 12; // turning round costs a little
    if (a.s === b.s && ((b.t >= a.t && seg.o >= 0) || (b.t <= a.t && seg.o <= 0))) return { pts: [[a.x, a.z], [b.x, b.z]], len: Math.abs(b.t - a.t) * seg.L };
    push(seg.B, (1 - a.t) * seg.L * (seg.o < 0 ? WRONG : 1) + (along < -.3 ? back : 0), null); push(seg.A, a.t * seg.L * (seg.o > 0 ? WRONG : 1) + (along > .3 ? back : 0), null);
    const end = { A: b.t * b.s.L * (b.s.o < 0 ? WRONG : 1), B: (1 - b.t) * b.s.L * (b.s.o > 0 ? WRONG : 1) }; let best = 1e9, last = null;
    while (Q.size) { let u = null, du = 1e9; for (const n of Q) { const d = D.get(n); if (d < du) { du = d; u = n; } } Q.delete(u); if (du >= best) break; if (u === b.s.A && du + end.A < best) { best = du + end.A; last = u; } if (u === b.s.B && du + end.B < best) { best = du + end.B; last = u; } for (const e of u.out) push(e.to, du + e.L, u); }
    const pts = [[b.x, b.z]]; for (let n = last; n; n = P.get(n)) pts.unshift([n.x, n.z]); pts.unshift([a.x, a.z]); let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return { pts, len };
  }
}
