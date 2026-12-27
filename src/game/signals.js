// Traffic signals. Israeli order: green, blinking green, yellow, red, red+yellow, green.
export const RED = 1, YEL = 2, GRN = 4, PRED = 8, PGRN = 16;
export class Signals {
  constructor(map, roads) {
    this.t = 0; this.sites = []; const S = (map.signals || []).map(([x, z, n, real]) => ({ x, z, R: n > 2 ? 14 : 5, ped: n <= 2, real }));
    // OSM knows only a few signals here, so a handful of busy zebra crossings get one too
    const busy = map.cross.map(c => ({ c, p: roads.project(c[0], c[1]) })).filter(q => q.p.d < 3 && /tertiary|secondary/.test(q.p.s.c)), hero = map.cross.map(c => ({ c, p: roads.project(c[0], c[1]) })).filter(q => q.p.d < 3 && q.p.s.n === 'שניר' && Math.hypot(q.c[0] + 206, q.c[1] - 52) > 45);
    for (const q of [...hero.slice(0, 1), ...busy]) { if (S.length > 21) break; if (S.every(s => Math.hypot(s.x - q.c[0], s.z - q.c[1]) > 150)) S.push({ x: q.c[0], z: q.c[1], R: 5, ped: true, real: 0 }); }
    for (const s of S) { s.i = this.sites.length; s.off = (s.i * 7.3) % 20; s.at = [[s.x, s.z], ...(s.ped ? map.cross.filter(c => { const d = Math.hypot(c[0] - s.x, c[1] - s.z); return d > 1 && d < 19; }).map(c => [c[0], c[1]]) : [])]; s.in = []; for (const [x, z] of s.at) for (const a of this.approaches({ x, z, R: s.R }, roads)) if (!s.in.some(q => q.dx * a.dx + q.dz * a.dz > .7 && Math.hypot(q.x - a.x, q.z - a.z) < 9)) s.in.push(Object.assign(a, { s })); if (s.in.length) { const a0 = Math.atan2(s.in[0].dz, s.in[0].dx); for (const q of s.in) q.g = s.ped ? 0 : Math.abs(Math.sin(Math.atan2(q.dz, q.dx) - a0)) > .7 ? 1 : 0; } if (s.in.length && s.in.length < 5) this.sites.push(s); } this.all = this.sites.flatMap(s => s.in);
  }
  approaches(s, roads) {
    const o = []; for (const n of roads.list) for (const e of n.out) {
      const ax = n.x - s.x, az = n.z - s.z, dx = (e.to.x - n.x) / e.L, dz = (e.to.z - n.z) / e.L, b = ax * dx + az * dz, c = ax * ax + az * az - s.R * s.R, D = b * b - c; if (D <= 0) continue; const t = -b - Math.sqrt(D); if (t < 0 || t > e.L) continue; const off = e.s.o ? 0 : 1.75, x = n.x + dx * t - dz * off, z = n.z + dz * t + dx * off; if (o.some(q => q.dx * dx + q.dz * dz > .7 && Math.hypot(q.x - x, q.z - z) < 3)) continue; o.push({ x, z, dx, dz, w: e.s.o ? 3.8 : 2.4, c: e.s.c, one: !!e.s.o });
    }
    return o;
  }
  step(dt) { this.t += dt; }
  /** lamp bits for vehicle group g */
  bits(s, g = 0) {
    const G = s.ped ? 13 : 11, half = G + 3 + 3 + 1.5, other = s.ped ? 12 : half, C = half + other; let t = (this.t + s.off + (g ? C - half : 0)) % C; const blink = Math.floor(this.t * 2.5) % 2 ? GRN : 0;
    return t < G ? GRN : t < G + 3 ? blink : t < G + 6 ? YEL : t < C - 1.5 ? RED : RED | YEL;
  }
  /** may a driver enter? blinking green still counts */
  open(a) { const s = a.s, G = s.ped ? 13 : 11, half = G + 7.5, C = half + (s.ped ? 12 : half); return (this.t + s.off + (a.g ? C - half : 0)) % C < G + 3; }
  red(a) { return !!(this.bits(a.s, a.g) & RED) && !(this.bits(a.s, a.g) & YEL); }
  /** pedestrians get the all-red part of the cycle, with time left to finish */
  walk(s) { const half = 20.5, C = 32.5; if (!s.ped) return false; const t = (this.t + s.off) % C; return t > half && t < C - 5.5; }
  pedBits(s) { const C = 32.5, t = (this.t + s.off) % C; if (!s.ped) return PRED; return t > 20.5 && t < C - 5.5 ? PGRN : t >= C - 5.5 && t < C - 2.5 ? (Math.floor(this.t * 2.5) % 2 ? PGRN : 0) : PRED; }
  near(x, z, r = 9) { for (const s of this.sites) for (const c of s.at) if (Math.hypot(c[0] - x, c[1] - z) < r) return s; return null; }
}
