// The career that never ends: money, days, scooter upgrades and hired couriers who really ride the streets.
// Plain numbers only, so node can play years of it: tools/test/business.mjs
const r1 = v => Math.round(v * 10) / 10, cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const UPGRADES = {
  soft: { at: 'garage', n: 'משכך זעזועים', d: 'האוכל נפגע פחות', cost: [90, 220, 480], fx: l => `${[0, 30, 50, 65][l]}% פחות נזק לאוכל` },
  guard: { at: 'garage', n: 'מיגון וביטוח', d: 'תאונות ושריטות עולות פחות', cost: [110, 260, 560], fx: l => `${[0, 30, 55, 75][l]}% פחות על נזקים` },
  law: { at: 'garage', n: 'מחשב דרך', d: 'מזהיר ממצלמות ומקטין קנסות', cost: [120, 280, 600], fx: l => `התראות, ${[0, 25, 50, 70][l]}% פחות קנסות` },
  tyre: { at: 'garage', n: 'צמיגים', d: 'אחיזה טובה יותר, גם בגשם', cost: [100, 240, 520], fx: l => `${[0, 7, 14, 21][l]}% יותר אחיזה` },
  motor: { at: 'garage', n: 'מנוע', d: 'תאוצה חזקה יותר', cost: [150, 350, 750], fx: l => `${[0, 12, 24, 36][l]}% יותר כוח` },
  box: { at: 'garage', n: 'ארגז מחמם', d: 'לקוחות מרוצים נותנים טיפ גדול יותר', cost: [130, 300, 650], fx: l => `${[0, 20, 40, 65][l]}% יותר טיפים` },
  pace: { at: 'office', n: 'קטנועים מהירים לשליחים', d: 'כל שליחות מספיקה יותר', cost: [200, 450, 900], fx: l => `${[0, 15, 30, 45][l]}% מהר יותר` },
  school: { at: 'office', n: 'הדרכת שליחים', d: 'יותר כסף מכל משלוח ופחות תקלות', cost: [180, 400, 850], fx: l => `${[0, 20, 40, 65][l]}% יותר הכנסה` },
};
const K = { soft: [1, .7, .5, .35], guard: [1, .7, .45, .25], law: [1, .75, .5, .3], tyre: [1, 1.07, 1.14, 1.21], motor: [1, 1.12, 1.24, 1.36], box: [1, 1.2, 1.4, 1.65], pace: [1, 1.15, 1.3, 1.45], school: [1, 1.2, 1.4, 1.65] };
export const CREW_MAX = 8, NAMES = ['סער', 'נועם', 'שקד', 'עומר', 'ליאור', 'גל', 'רותם', 'עדן'], hireCost = n => Math.round(140 * 1.5 ** n / 10) * 10;
const OOPS = ['דוח חניה. על הקטנוע', 'האוכל נמסר לשכן. השכן מאוד מרוצה', 'קנס על רכיבה עם חיוך', 'הרוטב נשכח, חוזרים להביא אותו'];
/** couriers ride from shop to door along the real street graph */
export class Business {
  constructor({ places, roads, rnd = Math.random, emit = () => {} }) { Object.assign(this, { places, roads, rnd, emit }); this.reset(); }
  reset() { this.bank = 0; this.min = 600; this.up = Object.fromEntries(Object.keys(UPGRADES).map(k => [k, 0])); this.crew = []; this.sum = { mine: 0, crew: 0, spent: 0, orders: 0, crewOrders: 0 }; this.today = { mine: 0, crew: 0 }; this.told = false; }
  k(n) { return K[n][this.up[n]]; }
  get day() { return Math.floor(this.min / 1440) + 1; }
  save(wallet, now = Date.now()) { return JSON.stringify({ v: 1, at: now, bank: r1(wallet), min: Math.round(this.min * 10) / 10, up: this.up, crew: this.crew.map(c => ({ n: c.n, sum: r1(c.sum), done: c.done })), sum: this.sum, today: this.today, told: this.told }); }
  /** returns what the couriers made while the game was closed (a small, capped share) */
  load(s, now = Date.now()) {
    let d; try { d = JSON.parse(s); } catch { return 0; } if (!d || d.v !== 1) return 0; const num = (v, f = 0) => Number.isFinite(v) ? v : f; this.reset(); this.bank = num(d.bank); this.min = Math.max(0, num(d.min, 600)); for (const k in this.up) this.up[k] = cl(Math.floor(num(d.up?.[k])), 0, 3); for (const c of (Array.isArray(d.crew) ? d.crew : []).slice(0, CREW_MAX)) this.add(String(c.n || '').slice(0, 12) || NAMES[this.crew.length], num(c.sum), num(c.done)); for (const k in this.sum) this.sum[k] = num(d.sum?.[k]); for (const k in this.today) this.today[k] = num(d.today?.[k]); this.told = !!d.told;
    const away = cl((now - num(d.at, now)) / 6e4, 0, 180); if (!this.crew.length || away < 5) return 0; const v = r1(this.crew.length * away * .7 * this.k('school')); this.bank = r1(this.bank + v); this.sum.crew = r1(this.sum.crew + v); return v;
  }
  price(k) { return UPGRADES[k].cost[this.up[k]] ?? null; }
  buy(k, wallet) { const c = this.price(k); if (c === null || wallet < c) return false; this.up[k]++; this.told = true; this.bank = r1(this.bank - c); this.sum.spent = r1(this.sum.spent + c); return c; }
  hire(wallet) { const c = hireCost(this.crew.length); if (this.crew.length >= CREW_MAX || wallet < c) return false; this.told = true; this.bank = r1(this.bank - c); this.sum.spent = r1(this.sum.spent + c); this.add(NAMES.find(n => !this.crew.some(q => q.n === n)) || NAMES[0]); return c; }
  add(n, sum = 0, done = 0) { const s = this.places.shops[this.rnd() * this.places.shops.length | 0]; this.crew.push({ n, sum, done, x: s.rx, z: s.rz, a: 0, v: 0, roll: 0, wait: 1 + this.rnd() * 5, phase: 'idle', P: null, i: 0, job: null, id: this.crew.length }); }
  line(ax, az, bx, bz) { const R = this.roads.route(ax, az, bx, bz), P = []; let q = R.pts[0]; for (const p of R.pts.slice(1)) { const L = Math.hypot(p[0] - q[0], p[1] - q[1]); if (L > .3) { const dx = (p[0] - q[0]) / L, dz = (p[1] - q[1]) / L; for (let s = 2; s <= L + .1; s += 2) P.push([q[0] + dx * s - dz * 1.7, q[1] + dz * s + dx * 1.7]); } q = p; } P.push([bx, bz]); return { P, len: R.len }; }
  plan(c) {
    const near = (L, x, z, a, b) => { for (let k = 0; k < 40; k++) { const q = L[this.rnd() * L.length | 0], d = Math.hypot(q.x - x, q.z - z); if (d > a && d < b) return q; } return null; }, s = near(this.places.shops, c.x, c.z, 0, 420) || near(this.places.shops, c.x, c.z, 0, 1500) || this.places.shops[0], pick = () => near(this.places.doors, s.x, s.z, 90, 420); let d = pick(); for (let k = 0; k < 3 && d && this.roads.route(s.rx, s.rz, d.rx, d.rz).len > 650; k++) d = pick(); if (!d) { c.wait = 3; return; }
    c.job = { s, d, len: 0 }; const l = this.line(c.x, c.z, s.rx, s.rz); c.P = l.P; c.i = 0; c.phase = 'shop';
  }
  pay(c) { const bad = this.rnd() < .06 / this.k('school'), v = bad ? -r1(5 + this.rnd() * 5) : r1((15 + c.job.len * .03 + this.rnd() * 5) * this.k('school')); this.bank = r1(this.bank + v); c.sum = r1(c.sum + v); c.done++; this.sum.crew = r1(this.sum.crew + v); this.sum.crewOrders++; this.today.crew = r1(this.today.crew + v); this.emit('crew', { v, n: c.n, text: bad ? `${c.n}: ${OOPS[this.rnd() * OOPS.length | 0]}` : null }); }
  /** me = the player, cars = traffic. Couriers keep their distance from both when anyone could see them */
  step(dt, me, cars = [], signals = null) {
    for (const c of this.crew) {
      if (c.wait > 0) { c.wait -= dt; c.v = Math.max(0, c.v - 7 * dt); if (c.wait <= 0) { if (c.phase === 'idle') this.plan(c); else if (c.phase === 'load') { const l = this.line(c.x, c.z, c.job.d.rx, c.job.d.rz); c.job.len = l.len; c.P = l.P; c.i = 0; c.phase = 'door'; } else if (c.phase === 'hand') { this.pay(c); c.phase = 'idle'; c.wait = .5 + this.rnd() * 3; } } continue; }
      const P = c.P; if (!P) { c.phase = 'idle'; c.wait = 1; continue; } const q = P[Math.min(P.length - 1, c.i)], far = P[Math.min(P.length - 1, c.i + 4)], left = P.length - c.i; let want = 8.6 * this.k('pace'); const turn = Math.abs(Math.atan2(Math.sin(Math.atan2(far[1] - c.z, far[0] - c.x) - c.a), Math.cos(Math.atan2(far[1] - c.z, far[0] - c.x) - c.a))); want = Math.min(want, Math.max(2.6, want * (1.15 - turn)), 1.6 + left * 1.6);
      const seen = me && Math.hypot(me.x - c.x, me.z - c.z) < 260; if (seen) { const fx = Math.cos(c.a), fz = Math.sin(c.a), hold = (x, z, v, w) => { const dx = x - c.x, dz = z - c.z, U = dx * fx + dz * fz, V = Math.abs(dx * -fz + dz * fx); if (U > .5 && U < 5 + c.v && V < w) want = Math.min(want, Math.max(0, v, (U - 4) * .8)); }; hold(me.x, me.z, 0, 1.1); if ((c.stuck || 0) < 7) for (const o of cars) hold(o.x, o.z, Math.max(0, (o.v || 0) * (Math.cos(o.a) * fx + Math.sin(o.a) * fz)), 1.4);
        if (signals) for (const a of signals.all) { const dx = a.x - c.x, dz = a.z - c.z; if (Math.abs(dx) + Math.abs(dz) > 30 || a.dx * fx + a.dz * fz < .7 || signals.open(a)) continue; const U = dx * a.dx + dz * a.dz - 1.4, V = Math.abs(dx * -a.dz + dz * a.dx); if (U > -.4 && U < 22 && V < 4) want = Math.min(want, Math.max(0, U - .5) * .8); } c.stuck = c.v < .3 ? (c.stuck || 0) + dt : Math.max(0, (c.stuck || 0) - dt * .7); }
      c.v += cl(want - c.v, -7 * dt, 3.4 * dt); let go = c.v * dt; while (go > 0 && c.i < P.length) { const t = P[c.i], dx = t[0] - c.x, dz = t[1] - c.z, d = Math.hypot(dx, dz); if (d <= go + 1e-6) { c.x = t[0]; c.z = t[1]; go -= d; c.i++; } else { c.x += dx / d * go; c.z += dz / d * go; go = 0; } }
      if (c.v > .2) { const w = Math.atan2(q[1] - c.z, q[0] - c.x), far2 = c.i < P.length ? Math.atan2(far[1] - c.z, far[0] - c.x) : w, e = Math.atan2(Math.sin(far2 - c.a), Math.cos(far2 - c.a)), r = cl(e * 5, -2.6, 2.6); c.a += r * dt * Math.min(1, c.v / 3); c.lean = (c.lean || 0) + (cl(r * c.v * .07, -.5, .5) - (c.lean || 0)) * Math.min(1, dt * 5); } c.roll += c.v * dt / .278;
      if (c.i >= P.length) { c.P = null; c.phase = c.phase === 'shop' ? 'load' : 'hand'; c.wait = 3 + this.rnd() * 5; }
    }
  }
  cheapest() { let m = hireCost(this.crew.length); if (this.crew.length >= CREW_MAX) m = Infinity; for (const k in UPGRADES) m = Math.min(m, this.price(k) ?? Infinity); return m; }
}
/** two shop fronts in each neighbourhood become the garage and the courier office */
export const SPOTS = { 'טוסט במגהץ': { kind: 'garage', n: 'מוסך נוצה', sign: { t: 'מוסך נוצה', c: '#ff9a2e', c2: '#ffffff', bg: '#1b1206', f: 'secular-one', style: 'neon', k: 3, blade: 'מוסך' } }, 'סינית של שבת': { kind: 'office', n: 'סניף השליחים', sign: { t: 'סניף השליחים', c: '#c9f227', c2: '#ffffff', bg: '#10163f', f: 'secular-one', style: 'neon', k: 3, blade: 'שליחים' } } };
export function takeSpots(shops, signs, starts) {
  const spots = []; for (const [name, S] of Object.entries(SPOTS)) for (const [x, z] of starts) { const s = shops.filter(q => q.name === name).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0]; if (!s || spots.some(q => q.s === s)) continue; const g = signs.filter(q => q.t === name).sort((a, b) => Math.hypot(a.pos[0] - s.door[0], a.pos[2] - s.door[1]) - Math.hypot(b.pos[0] - s.door[0], b.pos[2] - s.door[1]))[0]; if (g) { for (const k of ['c2', 'blade', 'awn', 'cafe']) delete g[k]; Object.assign(g, S.sign); } spots.push({ s, kind: S.kind, n: S.n, x: s.x, z: s.z, rx: s.rx, rz: s.rz, door: s.door }); }
  return { spots, shops: shops.filter(s => !spots.some(q => q.s === s)) };
}
