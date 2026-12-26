// Red lights, speed and pavements. Cameras never blink; patrol cars have to be close enough to see you.
export const LIMIT = 50, TOL = 58 / 3.6;
export class Police {
  constructor(signals, traffic, cams, col) { Object.assign(this, { signals, traffic, cams, col }); this.reset(); }
  reset() { this.ev = []; this.prev = new Map(); this.cool = { red: 0, speed: 0, walk: 0 }; this.fast = 0; this.walk = 0; this.warned = false; }
  /** is a patrol car watching? */
  patrol(r, d = 46) { for (const c of this.traffic.cars) if (c.type === 'police') { const D = Math.hypot(c.x - r.x, c.z - r.z); if (D < d && this.col.cast(c.x, c.z, r.x, r.z) >= .98) return c; } return null; }
  book(k, r, by) { if (this.cool[k] > 0) return; this.cool[k] = k === 'red' ? 8 : 22; const p = this.patrol(r, 60); if (p) p.lights = 9; this.ev.push({ k, by: p ? 'patrol' : by, car: p }); }
  update(dt, r) {
    this.ev.length = 0; if (!(dt > 0)) return; for (const k in this.cool) this.cool[k] -= dt; const v = r.v;
    for (const a of this.signals.all) { const dx = r.x - a.x, dz = r.z - a.z; if (Math.abs(dx) + Math.abs(dz) > 16) { this.prev.delete(a); continue; } const U = dx * a.dx + dz * a.dz, V = dx * -a.dz + dz * a.dx, was = this.prev.get(a); this.prev.set(a, U); if (was !== undefined && was < 0 && U >= 0 && v > 1.4 && V > -a.w && V < a.w + 1.2 && r.fx * a.dx + r.fz * a.dz > .5 && r.mask.at(r.x, r.z) === 2 && this.signals.red(a)) this.book('red', r, 'camera'); }
    this.fast = v > TOL ? this.fast + dt : 0; if (this.fast > 0) for (const c of this.cams) { const d = Math.hypot(c.x - r.x, c.z - r.z); if (d < 26) { if (this.cool.speed <= 0) c.flash = .25; this.book('speed', r, 'camera'); } } if (this.fast > 1 && this.cool.speed <= 0 && this.patrol(r)) this.book('speed', r, 'patrol');
    for (const c of this.cams) c.flash = Math.max(0, (c.flash || 0) - dt);
    const on = r.mask.at(r.x, r.z) === 0 && v > 5.5; this.walk = on ? this.walk + dt : Math.max(0, this.walk - dt * 2); if (this.cool.walk <= 0) { if (this.walk > .9 && !this.warned) { this.warned = true; this.ev.push({ k: 'warn' }); } if (this.walk > 3 || this.walk > 1 && this.patrol(r)) { this.walk = 0; this.warned = false; this.book('walk', r, 'inspector'); } } if (!this.walk) this.warned = false;
  }
  /** speed cameras: long straight stretches of the wide roads */
  static place(roads, mask, col, n = 6) { const S = roads.S.filter(s => /tertiary|secondary/.test(s.c) && s.L > 34).sort((a, b) => b.L - a.L), o = []; for (const s of S) { if (o.length >= n) break; const x = (s.A.x + s.B.x) / 2, z = (s.A.z + s.B.z) / 2; if (o.some(c => Math.hypot(c.x - x, c.z - z) < 190)) continue; const d = s.o < 0 ? -1 : 1, dx = (s.B.x - s.A.x) / s.L * d, dz = (s.B.z - s.A.z) / s.L * d; let e = 1; while (e < 9 && mask.at(x - dz * e, z + dx * e) === 2) e += .25; const px = x - dz * (e + .7), pz = z + dx * (e + .7); if (e >= 9 || col.push(px, pz, .3)) continue; o.push({ x: px, z: pz, dx, dz, rx: x, rz: z }); } return o; }
}
