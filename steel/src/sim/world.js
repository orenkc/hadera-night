// The whole match as one deterministic state machine. Runs identically on every player's machine from the same commands;
// no DOM, no Math.random, no clock. Also runs in Node, where the tests play full matches.
import { sin, cos, atan2, clamp, lerp, smooth, dist, wrap, turn, hash2, Rng, PI, TAU } from './fmath.js';
import { TPS, TILE, UNITS, BUILD, TECHS, ERAS, DMG, NODE, LINE, lineUnit, FARM_RATE, FARM_FOOD, FARM_MAX, SOW, OIL_RATE, CARRY, DAY, WONDER_T, SIZES, MAPS } from './data.js';
import { genMap, B_WATER, B_CLIFF, B_NODE, B_BLD } from './map.js';
import { Pather } from './path.js';
import { think } from './ai.js';

const HC = 8, GUNS = { gun: 1, mg: 1, at: 1, cannon: 1 }, FOOT = { inf: 1, rng: 1, spr: 1, wrk: 1 };
const rays = {}; function rayset(r) { if (rays[r]) return rays[r]; const n = Math.ceil(r * 6.6), out = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, dx = sin(a), dy = cos(a), ray = []; let lx = 0, ly = 0; for (let k = 1; k <= r; k += .9) { const x = Math.round(dx * k), y = Math.round(dy * k); if (x === lx && y === ly) continue; lx = x; ly = y; ray.push(x, y, k); } out.push(ray); } return rays[r] = out; }
// light: 1 noon, 0 deep night. The day starts in the morning and the night is short.
export const dayPhase = t => (t / DAY + .08) % 1;
export function daylight(t) { const f = dayPhase(t); return f < .7 ? 1 : f < .76 ? 1 - (f - .7) / .06 : f < .94 ? 0 : (f - .94) / .06; }
export function rainAt(t, seed) { const L = 100 * TPS, i = Math.floor(t / L), on = k => k > 0 && hash2(k, 77, seed) < .22 ? 1 : 0, f = (t % L) / L; const a = on(i), b = on(i + 1); return f < .9 ? a : lerp(a, b, (f - .9) / .1); }

export class World {
  constructor(set) {
    this.set = set; this.t = 0; this.rng = new Rng(set.seed ^ 0xa5a5); this.nid = 1; this.ev = []; this.over = null;
    const m = this.map = genMap({ size: SIZES[set.size].s, type: MAPS[set.type].id, seed: set.seed, slots: set.players.length });
    this.N = m.N; this.H = m.H; this.nodes = m.nodes; this.nodeAt = m.nodeAt; this.block = m.block; const n = this.N * this.N;
    this.bldAt = new Int32Array(n); this.gate = new Uint8Array(n); this.cost = new Float32Array(n);
    for (let y = 0; y < this.N; y++) for (let x = 0; x < this.N; x++) { const i = y * m.V + x, a = m.H[i], b = m.H[i + 1], c = m.H[i + m.V], d = m.H[i + m.V + 1]; this.cost[y * this.N + x] = 1 + (Math.max(a, b, c, d) - Math.min(a, b, c, d)) * .55 + ((a + d) / 2 < 0 ? 1.1 : 0); }
    for (const q of this.nodes) this.block[q.y * this.N + q.x] |= B_NODE;
    this.E = new Map(); this.list = []; this.pj = []; this.pq = []; this.path = new Pather(this); this.hash = new Map(); this.gc = new Map(); this.dirty = new Set();
    this.P = set.players.map((p, i) => ({ i, name: p.name, color: p.color, team: p.team, ai: p.ai ? { lvl: p.lvl ?? 1, next: 0, atk: 0, n: 0 } : null, alive: true, res: set.res === 2 ? [2000, 2000, 1500, 1500, 500] : set.res === 1 ? [700, 600, 400, 350, 0] : [300, 250, 150, 100, 0], era: set.era || 0, pop: 0, cap: 0, tech: [], pr: [1, 1, 1, 1, 1],
      m: { g0: 1, g1: 1, g2: 1, g3: 1, g4: 1, cap: 0, wspd: 1, am: 1, ar: 1, rr: 0, acc: 0, df: 0, dv: 0, sup: 1, heal: 0, bhp: 1, mor: 1, trn: 1 }, st: { k: 0, l: 0, b: 0, g: [0, 0, 0, 0, 0], hist: [] }, wt: 0 }));
    const teams = Math.max(...this.P.map(p => p.team)) + 1; this.vis = Array.from({ length: teams }, () => new Uint8Array(n));
    if (set.fresh !== false) this.P.forEach((p, i) => { const s = m.starts[i], b = this.addBuilding('tc', i, s[0] - 4, s[1] - 4, 0, true); for (let k = 0; k < 6; k++) { const q = this.freeNear(b, b.x + sin(k) * 20, b.z + cos(k) * 20); this.addUnit('wrk', i, q[0], q[1]); } const q = this.freeNear(b, b.x, b.z + 30); this.addUnit('sct', i, q[0], q[1]); });
    for (let i = 0; i < teams; i++) this.look(i); this.count();
  }
  // ---- terrain
  height(x, z) { const V = this.map.V, H = this.H; x = clamp(x / TILE, 0, this.N - .001); z = clamp(z / TILE, 0, this.N - .001); const xi = Math.floor(x), zi = Math.floor(z), u = x - xi, v = z - zi, i = zi * V + xi; return (H[i] * (1 - u) + H[i + 1] * u) * (1 - v) + (H[i + V] * (1 - u) + H[i + V + 1] * u) * v; }
  tile(x, z) { return clamp(Math.floor(z / TILE), 0, this.N - 1) * this.N + clamp(Math.floor(x / TILE), 0, this.N - 1); }
  pass(t, team) { const b = this.block[t]; return b === 0 || (b === B_BLD && this.gate[t] === team + 1); }
  clear(x0, y0, x1, y1, team) { // supercover line over tiles
    const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, N = this.N; let e = dx - dy, c0 = this.cost[y0 * N + x0];
    for (let n = dx + dy + 1; n > 0; n--) { const t = y0 * N + x0; if (!this.pass(t, team) || this.cost[t] > c0 + .9) return false; if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 > -dy && e2 < dx) { if (!this.pass(y0 * N + x0 + sx, team) || !this.pass((y0 + sy) * N + x0, team)) return false; e += dx - dy; x0 += sx; y0 += sy; n--; } else if (e2 > -dy) { e -= dy; x0 += sx; } else { e += dx; y0 += sy; } }
    return true;
  }
  los(x0, z0, h0, x1, z1, h1) { const L = dist(x1 - x0, z1 - z0), n = Math.floor(L / 3); for (let i = 1; i < n; i++) { const f = i / n; if (this.height(lerp(x0, x1, f), lerp(z0, z1, f)) > lerp(h0, h1, f) + .25) return false; } return true; }
  seen(team, x, z) { return this.vis[team][this.tile(x, z)] === 2; }
  // ---- entities
  get(id) { const e = this.E.get(id); return e && e.hp > 0 ? e : null; }
  addUnit(t, p, x, z) { const d = UNITS[t], u = { id: this.nid++, k: 'u', t, p, x, z, yaw: 0, hp: d.hp, o: { t: 'idle' }, q: [], path: null, pi: 0, gx: 0, gz: 0, pw: 0, stk: 0, cd: 0, tg: 0, ty: 0, sup: 100, mor: 100, rt: 0, hit: -999, st: 0, vet: 0, xp: 0, gar: 0, hx: x, hz: z, ca: 0, cr: 0, gs: 0, cov: 0, mv: 0, wk: 0 };
    if (t === 'sup' || t === 'trk') u.load = 400; if (d.cls === 'air') { u.am = d.ammo || 0; u.fly = d.hover ? 1 : 0; u.hm = 0; u.re = 0; } this.E.set(u.id, u); this.list.push(u); return u; }
  bmax(b) { const d = BUILD[b.t], p = this.P[b.p]; return Math.round(d.hp * (1 + (d.flat ? 0 : .22 * Math.max(0, p.era - d.era))) * p.m.bhp); }
  size(t, r) { const d = BUILD[t]; return r ? [d.h, d.w] : [d.w, d.h]; }
  addBuilding(t, p, tx, tz, r, done) { const [w, h] = this.size(t, r), b = { id: this.nid++, k: 'b', t, p, tx, tz, r, w, h, x: (tx + w / 2) * TILE, z: (tz + h / 2) * TILE, hp: 1, pr: done ? 1 : 0, q: [], qp: 0, ral: null, cd: 0, tg: 0, hit: -999, gn: 0, age: this.t }; if (t === 'frm') b.fd = FARM_FOOD;
    if (done) b.hp = this.bmax(b); this.E.set(b.id, b); this.list.push(b); this.stampB(b, true); return b; }
  stampB(b, on) { const d = BUILD[b.t], N = this.N; for (let y = b.tz; y < b.tz + b.h; y++) for (let x = b.tx; x < b.tx + b.w; x++) { const i = y * N + x; this.bldAt[i] = on ? b.id : 0; if (!d.flat) { if (on) this.block[i] |= B_BLD; else this.block[i] &= ~B_BLD; } this.gate[i] = on && d.gate ? this.P[b.p].team + 1 : 0; } }
  canPlace(t, tx, tz, r, p) { const d = BUILD[t], [w, h] = this.size(t, r), N = this.N, V = this.map.V, vis = this.vis[this.P[p].team]; if (tx < 2 || tz < 2 || tx + w > N - 2 || tz + h > N - 2) return false; let lo = 99, hi = -99, oil = 0;
    for (let y = tz; y < tz + h; y++) for (let x = tx; x < tx + w; x++) { const i = y * N + x; if (!vis[i]) return false; if (this.bldAt[i]) { const o = this.E.get(this.bldAt[i]); if (d.gate && o && o.t === 'wal' && o.p === p) continue; return false; } const n = this.nodeAt[i]; if (n >= 0 && d.on === 5 && this.nodes[n].k === 5) { oil = 1; } else if (this.block[i]) return false; const q = this.H[y * V + x]; if (q < .12) return false; lo = Math.min(lo, q); hi = Math.max(hi, q); }
    if (d.on === 5 && !oil) return false; return hi - lo < (d.wall ? 3 : 2.6); }
  freeNear(b, x, z) { const N = this.N; let best = null, bd = 1e9; for (let g = 1; g < 7 && !best; g++) for (let y = b.tz - g; y < b.tz + b.h + g; y++) for (let X = b.tx - g; X < b.tx + b.w + g; X++) { if (y > b.tz - g && y < b.tz + b.h + g - 1 && X > b.tx - g && X < b.tx + b.w + g - 1) continue; if (X < 1 || y < 1 || X >= N - 1 || y >= N - 1 || !this.pass(y * N + X, this.P[b.p].team)) continue; const q = [(X + .5) * TILE, (y + .5) * TILE], d = dist(q[0] - x, q[1] - z); if (d < bd) { bd = d; best = q; } } return best || [b.x, b.z]; }
  openTile(x, z, team) { const N = this.N; let tx = clamp(Math.floor(x / TILE), 1, N - 2), tz = clamp(Math.floor(z / TILE), 1, N - 2); if (this.pass(tz * N + tx, team)) return [x, z]; for (let g = 1; g < 14; g++) { let b = null, bd = 1e9; for (let y = tz - g; y <= tz + g; y++) for (let X = tx - g; X <= tx + g; X++) { if (Math.max(Math.abs(y - tz), Math.abs(X - tx)) !== g || X < 1 || y < 1 || X >= N - 1 || y >= N - 1 || !this.pass(y * N + X, team)) continue; const d = dist((X + .5) * TILE - x, (y + .5) * TILE - z); if (d < bd) { bd = d; b = [(X + .5) * TILE, (y + .5) * TILE]; } } if (b) return b; } return [x, z]; }
  gapB(x, z, b) { const dx = Math.max(Math.abs(x - b.x) - b.w * TILE / 2, 0), dz = Math.max(Math.abs(z - b.z) - b.h * TILE / 2, 0); return dist(dx, dz); }
  gap(u, t) { const r = UNITS[u.t] ? UNITS[u.t].rad : 0; return t.k === 'b' ? this.gapB(u.x, u.z, t) - r : dist(u.x - t.x, u.z - t.z) - r - UNITS[t.t].rad; }
  ally(a, b) { return this.P[a].team === this.P[b].team; }
  can(p, c) { for (let i = 0; i < 5; i++) if (p.res[i] < c[i]) return false; return true; }
  pay(p, c, s = 1) { for (let i = 0; i < 5; i++) p.res[i] -= c[i] * s; }
  has(p, t) { for (const b of this.list) if (b.k === 'b' && b.p === p.i && b.t === t && b.pr >= 1 && b.hp > 0) return true; return false; }
  eraNeed(p) { return Math.min(2 + p.era, 6); }
  eraHave(p) { const s = new Set(); for (const b of this.list) if (b.k === 'b' && b.p === p.i && b.pr >= 1 && b.t !== 'tc' && b.t !== 'wal' && b.t !== 'gat') s.add(b.t); return s.size; }
  tcCost(p) { return BUILD.tc.cost; }
  bEra(t) { return t === 'tc' ? 1 : BUILD[t].era; }
  planeRoom(p) { let a = 0, n = 0; for (const e of this.list) if (e.p === p.i && e.hp > 0) { if (e.t === 'air' && e.pr >= 1) a += 6; if (e.k === 'u' && UNITS[e.t].cls === 'air' && !UNITS[e.t].hover) n++; if (e.t === 'air') for (const q of e.q) if (q.k === 'u' && !UNITS[q.id].hover) n++; } return a - n; }
  // why can this building not do that right now? '' = it can
  deny(b, k, id) { const p = this.P[b.p], d = BUILD[b.t]; if (b.pr < 1) return 'בבנייה'; if (b.q.length >= 10) return 'התור מלא';
    if (k === 'u') { const u = UNITS[id]; if (!u || !d.lines || !d.lines.includes(u.line)) return '-'; if (lineUnit(u.line, p.era) !== u) return 'לא זמין בעידן הזה'; if (!this.can(p, u.cost)) return 'חסרים משאבים'; if (u.cls === 'air' && !u.hover && this.planeRoom(p) < 1) return 'אין מקום בשדה התעופה'; }
    else if (k === 't') { const q = TECHS[id]; if (!q || q.at !== b.t) return '-'; if (p.tech.includes(id)) return 'כבר פותח'; if (this.list.some(e => e.k === 'b' && e.p === p.i && e.q.some(x => x.k === 't' && x.id === id))) return 'בפיתוח'; if (q.era > p.era) return `מ${ERAS[q.era].n}`; if (q.req && !p.tech.includes(q.req)) return `דורש ${TECHS[q.req].n}`; if (!this.can(p, q.cost)) return 'חסרים משאבים'; }
    else if (k === 'e') { const q = ERAS[p.era + 1]; if (!q || b.t !== 'tc') return '-'; if (this.list.some(e => e.k === 'b' && e.p === p.i && e.q.some(x => x.k === 'e'))) return 'כבר בדרך'; if (this.eraHave(p) < this.eraNeed(p)) return `צריך ${this.eraNeed(p)} סוגי מבנים (יש ${this.eraHave(p)})`; if (!this.can(p, q.cost)) return 'חסרים משאבים'; }
    return ''; }
  // ---- commands. c.p is set by the match host, never trusted from the message itself
  apply(c) {
    if (this.evOld) { this.ev.length = 0; this.evOld = false; }
    const p = this.P[c.p]; if (!p || (!p.alive && c.c !== 'ai')) return; const N = this.N;
    const mine = (c.ids || []).slice(0, 400).map(i => this.get(i)).filter(u => u && u.k === 'u' && u.p === c.p && !u.gar), fin = Number.isFinite(c.x) && Number.isFinite(c.z); if (fin) { c.x = clamp(c.x, 3, N * TILE - 3); c.z = clamp(c.z, 3, N * TILE - 3); }
    const give = (u, o) => { u.rt > 0 || (c.q && u.o.t !== 'idle' ? u.q.length < 12 && u.q.push(o) : this.order(u, o, true)); };
    switch (c.c) {
      case 'move': case 'amove': if (fin && mine.length) this.group(mine, c, give); break;
      case 'atk': { const t = this.get(c.id); if (!t || this.ally(t.p, c.p)) break; for (const u of mine) give(u, { t: 'atk', id: t.id }); break; }
      case 'gath': { const n = this.nodes[c.n]; if (!n || n.a <= 0 || n.k === 5) break; const wk = mine.filter(u => u.t === 'wrk'), max = NODE[n.k].max, vis = this.vis[p.team], cw = this.crews(); if (!c.q) for (const u of wk) { const k = u.o.t === 'gath' ? u.o.n : u.o.t === 'farm' ? -u.o.id : 0; if (cw.has(k)) cw.set(k, cw.get(k) - 1); }
        const far = m => Math.max(Math.abs(m.x - n.x), Math.abs(m.y - n.y)), cand = wk.length ? this.nodes.filter(m => m.k === n.k && m.a > 0 && far(m) < 13 && vis[m.y * N + m.x]).sort((a, b) => dist(a.x - n.x, a.y - n.y) - dist(b.x - n.x, b.y - n.y) || a.i - b.i) : []; let i = 0, left = 0; // fill the chosen one first, then its neighbours
        for (const u of wk) { while (i < cand.length && (cw.get(cand[i].i) || 0) >= max) i++; if (i >= cand.length) { left++; continue; } cw.set(cand[i].i, (cw.get(cand[i].i) || 0) + 1); give(u, { t: 'gath', n: cand[i].i, k: n.k }); } if (left) this.ev.push({ e: 'full', p: c.p, k: n.k, n: left }); for (const u of mine) if (u.t !== 'wrk') this.group([u], { ...c, c: 'move', x: n.x * 2 + 1, z: n.y * 2 + 1 }, give); break; }
      case 'work': { const b = this.get(c.id); if (!b || b.k !== 'b' || !this.ally(b.p, c.p)) break; for (const u of mine) if (u.t === 'wrk') give(u, b.pr >= 1 && b.t === 'frm' && b.p === c.p && b.hp >= this.bmax(b) * .99 ? { t: 'farm', id: b.id } : { t: 'build', id: b.id }); break; }
      case 'place': { const d = BUILD[c.t]; if (!d || this.bEra(c.t) > p.era || !Array.isArray(c.at)) break; let first = null; for (const [tx, tz, r] of c.at.slice(0, 60)) { if (!Number.isInteger(tx) || !Number.isInteger(tz) || !this.can(p, d.cost) || !this.canPlace(c.t, tx, tz, r ? 1 : 0, c.p)) continue; if (this.list.filter(b => b.t === c.t && b.p === c.p && b.hp > 0).length >= d.max) break; this.pay(p, d.cost); if (d.gate) { const [w, h] = this.size(c.t, r ? 1 : 0); for (let y = tz; y < tz + h; y++) for (let x = tx; x < tx + w; x++) { const o = this.get(this.bldAt[y * N + x]); if (o) { o.hp = 0; this.stampB(o, false); } } } const b = this.addBuilding(c.t, c.p, tx, tz, r ? 1 : 0, false); this.ev.push({ e: 'place', id: b.id, p: c.p }); mine.forEach((u) => { if (u.t !== 'wrk') return; if (!first && !c.q) this.order(u, { t: 'build', id: b.id }, true); else if (u.q.length < 60) u.q.push({ t: 'build', id: b.id }); }); first ||= b; } break; }
      case 'train': { const b = this.get(c.id); if (!b || b.k !== 'b' || b.p !== c.p) break; for (let i = 0; i < Math.min(5, c.n || 1); i++) { if (this.deny(b, c.k, c.t)) break; const cost = c.k === 'u' ? UNITS[c.t].cost : c.k === 't' ? TECHS[c.t].cost : ERAS[p.era + 1].cost; this.pay(p, cost); b.q.push({ k: c.k, id: c.t || '', cost }); } break; }
      case 'cancel': { const b = this.get(c.id); if (!b || b.k !== 'b' || b.p !== c.p) break; if (b.pr < 1 && !b.q.length) { this.pay(p, BUILD[b.t].cost, -(1 - b.pr) * .9); b.hp = 0; this.kill(b, null, true); break; } const q = b.q.splice(c.i | 0, 1)[0]; if (q) { this.pay(p, q.cost, -1); if (!(c.i | 0)) b.qp = 0; } break; }
      case 'rally': for (const id of c.ids || []) { const b = this.get(id); if (b && b.k === 'b' && b.p === c.p && fin) b.ral = { x: c.x, z: c.z, n: Number.isInteger(c.n) && this.nodes[c.n] ? c.n : -1, id: c.id | 0 }; } break;
      case 'stop': for (const u of mine) { u.q = []; this.order(u, { t: 'idle' }, true); } break;
      case 'stance': for (const u of mine) { u.st = clamp(c.v | 0, 0, 2); u.hx = u.x; u.hz = u.z; } break;
      case 'garr': { const b = this.get(c.id); if (!b || b.k !== 'b' || b.p !== c.p || !BUILD[b.t].gar) break; for (const u of mine) if (FOOT[UNITS[u.t].cls]) give(u, { t: 'garr', id: b.id }); break; }
      case 'bell': { for (const u of this.list) if (u.k === 'u' && u.p === c.p && u.t === 'wrk' && !u.gar && u.hp > 0) { let g = null, gd = 90; for (const b of this.list) if (b.k === 'b' && b.p === c.p && b.pr >= 1 && b.hp > 0 && BUILD[b.t].gar) { const q = this.gapB(u.x, u.z, b); if (q < gd) { gd = q; g = b; } } if (g) { const back = u.o.t === 'gath' || u.o.t === 'farm' ? { ...u.o } : null; this.order(u, { t: 'garr', id: g.id }, true); u.q = back ? [back] : []; } } break; }
      case 'eject': for (const id of c.ids || []) { const b = this.get(id); if (b && b.k === 'b' && b.p === c.p) this.eject(b); } break;
      case 'kill': for (const id of (c.ids || []).slice(0, 200)) { const e = this.get(id); if (e && e.p === c.p) { e.hp = 0; this.kill(e, null, true); } } break;
      case 'up': for (const u of mine) { const d = UNITS[u.t], n = lineUnit(d.line, p.era); if (!n || n === d || d.cls === 'wrk' || d.line === 'sct') continue; const cost = n.cost.map((v, i) => Math.max(0, Math.round((v - d.cost[i] * .6)))); if (!this.can(p, cost) || !this.list.some(b => b.k === 'b' && b.p === c.p && b.pr >= 1 && b.hp > 0 && b.t === n.from && this.gapB(u.x, u.z, b) < 30)) continue; this.pay(p, cost); u.hp = Math.max(1, Math.round(u.hp / d.hp * n.hp)); u.t = n.id; u.path = null; this.ev.push({ e: 'up', id: u.id, x: u.x, z: u.z }); } break;
      case 'trade': { const a = c.a | 0, b = c.b | 0; if (a < 0 || a > 4 || b < 0 || b > 4 || a === b || p.res[a] < 100 || (b === 4 || a === 4) && p.era < 5 || !this.has(p, 'mkt')) break; p.res[a] -= 100; p.res[b] += Math.floor(75 * p.pr[a] / p.pr[b]); p.pr[a] = Math.max(.35, p.pr[a] * .94); p.pr[b] = Math.min(2.8, p.pr[b] * 1.06); break; }
      case 'give': { const o = this.P[c.to | 0], a = c.a | 0; if (!o || !o.alive || o === p || o.team !== p.team || a < 0 || a > 4 || p.res[a] < 100) break; p.res[a] -= 100; o.res[a] += 90; this.ev.push({ e: 'gift', p: o.i, from: p.i, a }); break; }
      case 'resign': this.defeat(p); break;
      case 'ai': if (p.alive) p.ai = c.v ? p.ai || { lvl: 1, next: 0, atk: 0, n: 0 } : null; break;
    }
  }
  group(us, c, give) {
    const team = this.P[c.p].team, rank = { inf: 0, spr: 0, tnk: 0, veh: 1, cav: 1, rng: 2, wrk: 3, air: 3, sge: 4, sup: 5 }; let mx = 0, mz = 0; for (const u of us) { mx += u.x; mz += u.z; } mx /= us.length; mz /= us.length;
    const go = this.openTile(c.x, c.z, team), yaw = Number.isFinite(c.yaw) ? c.yaw : atan2(go[0] - mx, go[1] - mz), fx = sin(yaw), fz = cos(yaw);
    const L = us.map(u => ({ u, d: UNITS[u.t], r: rank[UNITS[u.t].cls], s: (u.x - mx) * fz - (u.z - mz) * fx })); L.sort((a, b) => a.r - b.r || a.u.id - b.u.id);
    const sp = L.reduce((m, q) => Math.max(m, q.d.rad), 0) * 2 + .7, cols = Math.max(1, Math.min(L.length, c.w > 6 ? Math.round(c.w / sp) + 1 : Math.ceil(Math.sqrt(L.length * 2.2)))), rows = Math.ceil(L.length / cols), lat = c.w > 6 && cols > 1 ? clamp(c.w / (cols - 1), sp, sp * 2.4) : sp, slow = c.c === 'amove' ? L.reduce((m, q) => q.d.cls === 'air' ? m : Math.min(m, q.d.spd), 99) : 0;
    const ground = L.filter(q => q.d.cls !== 'air'), trace = ground.length > 4 ? this.path.field(this.tile(go[0], go[1]), ground.map(q => this.tile(q.u.x, q.u.z)), team) : null;
    for (let r = 0; r < rows; r++) { const row = L.slice(r * cols, (r + 1) * cols).sort((a, b) => a.s - b.s || a.u.id - b.u.id); row.forEach((q, i) => {
      const a = (i - (row.length - 1) / 2) * lat, b = -r * sp, u = q.u; let x = clamp(go[0] + fz * a + fx * b, 2, this.N * 2 - 2), z = clamp(go[1] - fx * a + fz * b, 2, this.N * 2 - 2); if (L.length === 1) { x = go[0]; z = go[1]; } else if (q.d.cls !== 'air') { [x, z] = this.openTile(x, z, team); const gt = this.tile(go[0], go[1]), st = this.tile(x, z); if (!this.clear(gt % this.N, (gt / this.N) | 0, st % this.N, (st / this.N) | 0, team)) { x = go[0] + sin(i * 2.4) * 2; z = go[1] + cos(i * 2.4) * 2; [x, z] = this.openTile(x, z, team); } }
      const queued = c.q && u.o.t !== 'idle'; give(u, { t: c.c, x, z }); u.gs = slow < q.d.spd ? slow : 0; if (!u.q.length || !queued) { u.hx = x; u.hz = z; }
      if (trace && !queued && q.d.cls !== 'air' && u.rt <= 0) { const t = trace(this.tile(u.x, u.z)); if (t && t.length > 1) { u.path = this.path.pull(t, team); u.path.splice(-2, 2, x, z); u.pi = 0; u.gx = x; u.gz = z; u.pw = 0; u.stk = 0; } } }); }
  }
  order(u, o, fresh) { u.o = o; u.tg = 0; u.wk = 0; u.gs = 0; if (fresh) { u.q = []; u.path = null; u.pw = 0; } u.stk = 0; if (o.t === 'idle' || o.t === 'move') { if (o.t === 'idle') { u.hx = u.x; u.hz = u.z; } } if (u.am !== undefined && !UNITS[u.t].hover && o.t !== 'idle') u.re = 0; }
  next(u) { const o = u.q.shift(); u.path = null; this.order(u, o || { t: 'idle' }); }
  eject(b) { for (const u of this.list) if (u.k === 'u' && u.gar === b.id && u.hp > 0) { const q = this.freeNear(b, u.x + 5, u.z + 20); u.gar = 0; u.x = q[0]; u.z = q[1]; this.next(u); } b.gn = 0; }
  // ---- tick
  tick() {
    if (this.over && this.t > this.over.t + 50) { this.ev.length = 0; return; }
    if (this.evOld !== false) this.ev.length = 0; this.evOld = false; this.t++; const t = this.t; this.light = daylight(t); this.rain = rainAt(t, this.set.seed);
    this.hash.clear(); this.gc.clear(); for (const u of this.list) if (u.k === 'u' && u.hp > 0 && !u.gar) { const k = Math.floor(u.x / HC) * 1000 + Math.floor(u.z / HC), a = this.hash.get(k); if (a) a.push(u); else this.hash.set(k, [u]); if (u.o.t === 'gath') this.gc.set(u.o.n, (this.gc.get(u.o.n) || 0) + 1); else if (u.o.t === 'farm') this.gc.set(-u.o.id, (this.gc.get(-u.o.id) || 0) + 1); }
    this.path.spent = 0; while (this.pq.length && this.path.spent < 26000) { const u = this.get(this.pq.shift()); if (u && u.pw) this.solve(u); }
    const L = this.list, n = L.length; for (let i = 0; i < n; i++) { const e = L[i]; if (e.hp <= 0) continue; if (e.k === 'u') this.unit(e); else this.building(e); }
    this.separate(); this.shots(); const nt = this.vis.length; if (t % 5 < nt) this.look(t % 5); if (nt > 5 && t % 5 === 4) for (let k = 5; k < nt; k++) this.look(k);
    for (const p of this.P) { if (p.ai && p.alive && !this.over && (t + p.i * 3) % 10 === 0) think(this, p); if (t % 10 === 0) for (let i = 0; i < 5; i++) p.pr[i] += (1 - p.pr[i]) * .004; }
    if (this.list.some(e => e.hp <= 0)) this.list = this.list.filter(e => { if (e.hp > 0) return true; this.E.delete(e.id); return false; });
    this.count(); this.evOld = true; if (t % 10 === 0) this.victory(); if (t % (TPS * 15) === 0) for (const p of this.P) { let a = 0; for (const u of this.list) if (u.k === 'u' && u.p === p.i && UNITS[u.t].cls !== 'wrk') a += UNITS[u.t].cost.reduce((x, y) => x + y, 0) * u.hp / UNITS[u.t].hp; p.st.hist.push([Math.round(a), Math.round(p.st.g[0] + p.st.g[1] + p.st.g[2] + p.st.g[3] + p.st.g[4]), p.era]); }
  }
  count() { for (const p of this.P) { p.pop = 0; p.cap = 0; } for (const e of this.list) { if (e.hp <= 0) continue; if (e.k === 'u') this.P[e.p].pop += UNITS[e.t].pop; else if (e.pr >= 1 && BUILD[e.t].pop) this.P[e.p].cap += BUILD[e.t].pop; } for (const p of this.P) p.cap = Math.min(p.cap, this.set.pop || 120); }
  victory() {
    for (const p of this.P) if (p.alive) { let ok = false; for (const e of this.list) if (e.p === p.i && e.k === 'b' && e.pr >= 1 && (e.t === 'tc' || BUILD[e.t].prod)) { ok = true; break; } if (!ok) this.defeat(p); const w = this.list.find(e => e.p === p.i && e.t === 'wnd' && e.pr >= 1 && e.hp > 0); if (w) { p.wt += 10; if (p.wt === 10) this.ev.push({ e: 'wonder', p: p.i }); if (p.wt >= WONDER_T && !this.over) this.over = { team: p.team, t: this.t, why: 'wonder' }; } else p.wt = 0; }
    const teams = new Set(this.P.filter(p => p.alive).map(p => p.team)); if (teams.size <= 1 && !this.over && this.P.some(p => !p.alive)) this.over = { team: [...teams][0] ?? -1, t: this.t, why: 'conquest' };
  }
  defeat(p) { if (!p.alive) return; p.alive = false; this.ev.push({ e: 'defeat', p: p.i }); for (const e of this.list) if (e.p === p.i && e.hp > 0) { e.hp = 0; this.kill(e, null, true); } this.victoryCheck = 1; }
  look(team) {
    const v = this.vis[team], N = this.N, V = this.map.V, H = this.H; for (let i = 0; i < v.length; i++) if (v[i] === 2) v[i] = 1; const night = .68 + .32 * this.light0(), wet = 1 - .12 * (this.rain || 0);
    for (const e of this.list) { if (e.hp <= 0 || this.P[e.p].team !== team || e.gar) continue; const d = e.k === 'u' ? UNITS[e.t] : BUILD[e.t]; let r = e.k === 'b' ? (e.pr < 1 ? 4 : d.sight * (.5 + .5 * night)) : d.sight * (d.nv ? 1 : night) * wet; const tx = clamp(Math.floor(e.x / TILE), 0, N - 1), tz = clamp(Math.floor(e.z / TILE), 0, N - 1), fly = d.cls === 'air' && e.fly, eye = this.height(e.x, e.z) + (fly ? 24 : d.high || 2.2); r = Math.max(3, Math.round(r));
      v[tz * N + tx] = 2; if (e.k === 'b') for (let y = Math.max(0, e.tz - 1); y <= Math.min(N - 1, e.tz + e.h); y++) for (let x = Math.max(0, e.tx - 1); x <= Math.min(N - 1, e.tx + e.w); x++) v[y * N + x] = 2;
      for (const ray of rayset(r)) { let top = -99; for (let i = 0; i < ray.length; i += 3) { const x = tx + ray[i], y = tz + ray[i + 1]; if (x < 0 || y < 0 || x >= N || y >= N) break; const k = ray[i + 2] * TILE, h = H[y * V + x]; const s = (h + 1.4 - eye) / k; if (s >= top) v[y * N + x] = 2; const g = (h - eye) / k; if (g > top) top = g; } } }
  }
  light0() { return this.light ?? 1; }
  // ---- paths
  walk(u, gx, gz, b) { // b: building to reach instead of a point
    if (!u.path || dist(u.gx - gx, u.gz - gz) > (b ? .1 : 2)) { if (!u.pw || dist(u.gx - gx, u.gz - gz) > 2) { u.gx = gx; u.gz = gz; const team = this.P[u.p].team, a = this.tile(u.x, u.z), z = this.tile(gx, gz), N = this.N; if (UNITS[u.t].hover) { u.path = [gx, gz]; u.pi = 0; u.pw = 0; } else if (!b && this.clear(a % N, (a / N) | 0, z % N, (z / N) | 0, team)) { u.path = [gx, gz]; u.pi = 0; u.pw = 0; } else if (!u.pw) { u.pw = b ? b.id : -1; this.pq.push(u.id); } else u.pw = b ? b.id : -1; } }
    return this.follow(u);
  }
  solve(u) { const team = this.P[u.p].team, N = this.N, s = this.tile(u.x, u.z), b = u.pw > 0 ? this.E.get(u.pw) : null; u.pw = 0; let r; const gt = this.tile(u.gx, u.gz), gx = gt % N, gy = (gt - gx) / N;
    if (b && b.k === 'b') r = this.path.find(s, b.tx - 1, b.tz - 1, b.tx + b.w, b.tz + b.h, team); else if (!this.pass(gt, team)) r = this.path.find(s, gx - 1, gy - 1, gx + 1, gy + 1, team); else r = this.path.find(s, gx, gy, gx, gy, team);
    const e = r[r.length - 1]; u.path = this.path.pull(r, team); u.pi = 0; if (!b && e === gt) { if (u.path.length) u.path.splice(-2, 2, u.gx, u.gz); else u.path = [u.gx, u.gz]; } if (!u.path.length) u.path = [u.x, u.z]; }
  // moves along the path, returns true at its end
  follow(u) {
    const d = UNITS[u.t], P = u.path; if (!P) return false; const p = this.P[u.p]; if (u.pi >= P.length) return true; const wx = P[u.pi], wz = P[u.pi + 1], dx = wx - u.x, dz = wz - u.z, L = dist(dx, dz), last = u.pi + 2 >= P.length;
    let v = (u.gs || d.spd) / TPS; if (d.cls === 'wrk') v *= p.m.wspd; if (u.rt > 0) v *= 1.25; else if (u.sup <= 0) v *= .75; const mech = d.cls === 'veh' || d.cls === 'tnk' || d.cls === 'sge' || d.cls === 'sup' || u.t === 'cht';
    if (L <= Math.max(v, last ? .15 : .9)) { if (last) { u.pi = P.length; return true; } u.pi += 2; return false; }
    const yaw = atan2(dx, dz); u.yaw = turn(u.yaw, yaw, mech ? .16 : .45); let hx = dx / L, hz = dz / L; if (mech) { const a = Math.abs(wrap(yaw - u.yaw)); v *= a > 1.2 ? .15 : 1 - a * .55; }
    if (!d.hover) { const h0 = this.height(u.x, u.z), sl = (this.height(u.x + hx * 1.5, u.z + hz * 1.5) - h0) / 1.5; v *= clamp(1 - sl * .8, .45, 1.1); if (h0 < 0) v *= .55; if (this.rain > .5 && mech) v *= .88; }
    v = Math.min(v, L); u.mv = 1; const nx = u.x + hx * v, nz = u.z + hz * v, team = p.team; if (d.hover) { u.x = nx; u.z = nz; return false; }
    if (this.pass(this.tile(nx, nz), team) || !this.pass(this.tile(u.x, u.z), team)) { u.x = nx; u.z = nz; u.stk = Math.max(0, u.stk - .2); } else if (this.pass(this.tile(nx, u.z), team) && Math.abs(hx) > .1) { u.x = nx; u.stk += .6; } else if (this.pass(this.tile(u.x, nz), team) && Math.abs(hz) > .1) { u.z = nz; u.stk += .6; } else u.stk += 1;
    if (u.stk > 9) { u.stk = 0; u.path = null; u.fail = (u.fail || 0) + 1; if (u.fail > 5) { u.fail = 0; return true; } } return false;
  }
  separate() {
    for (const [k, a] of this.hash) for (const q of [0, 1, 1000, 1001, 999]) { const b = q ? this.hash.get(k + q) : a; if (!b) continue; for (let i = 0; i < a.length; i++) { const u = a[i], du = UNITS[u.t], fu = du.cls === 'air'; if (u.hp <= 0 || (fu && !du.hover) || u.wk) continue; for (let j = q ? 0 : i + 1; j < b.length; j++) { const v = b[j], dv = UNITS[v.t]; if (v.hp <= 0 || v.wk || (dv.cls === 'air') !== fu || (fu && !dv.hover)) continue; const dx = v.x - u.x, dz = v.z - u.z, r = (du.rad + dv.rad) * .92, s = dx * dx + dz * dz; if (s >= r * r) continue; const L = Math.sqrt(s), ov = r - L; let nx, nz; if (L < .01) { const g = (u.id * 7 + v.id * 13) % 63 / 10; nx = sin(g); nz = cos(g); } else { nx = dx / L; nz = dz / L; }
      const hu = du.rad * du.rad * (u.mv ? 1 : u.cd > 0 ? 3 : 1.4), hv = dv.rad * dv.rad * (v.mv ? 1 : v.cd > 0 ? 3 : 1.4), f = Math.min(ov * .35, .22) / (hu + hv); this.shove(u, -nx * f * hv * 2, -nz * f * hv * 2, du); this.shove(v, nx * f * hu * 2, nz * f * hu * 2, dv); } } }
  }
  shove(u, x, z, d) { const nx = clamp(u.x + x, 2, this.N * 2 - 2), nz = clamp(u.z + z, 2, this.N * 2 - 2); if (d.hover || this.pass(this.tile(nx, nz), this.P[u.p].team)) { u.x = nx; u.z = nz; } }
  // ---- units
  unit(u) {
    const d = UNITS[u.t], p = this.P[u.p]; if (u.cd > 0) u.cd--; if ((this.t + u.id) % 10 === 0) this.upkeep(u, d, p); if (u.hp <= 0) return; if (u.gar) { const b = this.get(u.gar); if (!b) u.gar = 0; else { u.x = b.x; u.z = b.z; u.hp = Math.min(d.hp, u.hp + .12); } return; }
    u.mv = 0; u.wk = 0; if (d.cls === 'air' && !d.hover) return this.plane(u, d, p); if (u.rt > 0) return this.rout(u);
    const o = u.o;
    switch (o.t) {
      case 'idle': if (d.atk && u.t !== 'wrk' && u.t !== 'sct') this.guard(u, d); break;
      case 'move': if (this.walk(u, o.x, o.z)) { u.hx = u.x; u.hz = u.z; this.next(u); } break;
      case 'amove': { if (d.atk && this.fight(u, d, 1)) break; if (this.walk(u, o.x, o.z)) { u.hx = u.x; u.hz = u.z; this.next(u); } break; }
      case 'atk': { const t = this.get(o.id); if (!t || this.ally(t.p, u.p) || t.gar || !d.atk || !(DMG[d.dt][this.cls(t)] > 0) || (t.k === 'u' && !this.seen(p.team, t.x, t.z))) { this.next(u); if (u.o.t === 'idle' && d.atk && u.t !== 'wrk') { u.hx = u.x; u.hz = u.z; } break; } this.engage(u, d, t); break; }
      case 'gath': this.gather(u, p); break; case 'farm': this.farm(u, p); break; case 'build': this.build(u, p); break;
      case 'garr': { const b = this.get(o.id); if (!b || b.pr < 1 || b.gn >= BUILD[b.t].gar) { this.next(u); break; } if (this.gapB(u.x, u.z, b) < 2.6) { u.gar = b.id; b.gn++; u.path = null; break; } this.walk(u, b.x, b.z, b); break; }
    }
    if (d.turret && u.o.t !== 'idle' && u.o.t !== 'atk' && !(u.o.t === 'amove' && u.tg)) { // turrets fire on the move
      let t = u.tg ? this.get(u.tg) : null; if (!t || this.gap(u, t) > this.reach(u, d, t)) { t = (this.t + u.id) % 4 === 0 ? this.seek(u, d, d.r + d.rad + 2, 0) : null; u.tg = t ? t.id : 0; } if (t) this.aim(u, d, t); else u.ty = turn(u.ty, u.yaw, .12);
    } else if (d.turret && !u.tg && u.o.t === 'idle') u.ty = turn(u.ty, u.yaw, .05);
  }
  cls(t) { return t.k === 'b' ? 'bld' : t.am !== undefined && !t.fly ? 'veh' : UNITS[t.t].cls; }
  upkeep(u, d, p) {
    if (u.gar) { u.sup = 100; return; } if (d.cls === 'wrk' || u.t === 'sct') { if (p.m.heal && u.hp < d.hp && this.t - u.hit > 80) u.hp = Math.min(d.hp, u.hp + 1); return; }
    let near = 0, heal = 0; for (const b of this.list) if (b.k === 'b' && b.pr >= 1 && b.hp > 0 && BUILD[b.t].sup && this.ally(b.p, u.p) && this.gapB(u.x, u.z, b) < BUILD[b.t].sup) { near = 1; break; }
    if (u.load !== undefined) { if (near) u.load = Math.min(400, u.load + 20); return; }
    if (!near) this.around(u.x, u.z, 18, v => { if (v.load > 0 && !heal && this.ally(v.p, u.p)) { heal = 1; if (u.sup < 95 || u.hp < d.hp) v.load = Math.max(0, v.load - 1.2); } });
    u.sup = near || heal ? Math.min(100, u.sup + 12) : Math.max(0, u.sup - (u.mv ? .42 : .3) * (d.supx || 1) * p.m.sup); const calm = this.t - u.hit > 60;
    if (calm && u.hp < d.hp) { if (heal) u.hp = Math.min(d.hp, u.hp + d.hp * .012); else if (near) u.hp = Math.min(d.hp, u.hp + d.hp * (p.m.heal ? .011 : .004)); }
    if (u.sup <= 0 && u.hp > d.hp * .4) u.hp -= d.hp * .004; u.mor = Math.min(u.sup > 0 ? 100 : 55, u.mor + (calm ? 5 : .8) + (near ? 1.5 : 0));
    u.cov = 0; if (d.men > 1 && FOOT[d.cls]) { const t = this.tile(u.x, u.z), N = this.N; let c = 0; for (const q of [1, -1, N, -N, N + 1, N - 1, -N + 1, -N - 1]) { const k = this.nodeAt[t + q]; if (k >= 0 && this.nodes[k].k === 0) c++; } if (c >= 2) u.cov = 1; }
  }
  around(x, z, r, f) { const a = Math.floor((x - r) / HC), b = Math.floor((x + r) / HC), c = Math.floor((z - r) / HC), d = Math.floor((z + r) / HC); for (let i = a; i <= b; i++) for (let j = c; j <= d; j++) { const l = this.hash.get(i * 1000 + j); if (l) for (const u of l) if (u.hp > 0 && !u.gar && (u.x - x) * (u.x - x) + (u.z - z) * (u.z - z) <= r * r) f(u); } }
  seek(u, d, r, blds) { const team = this.P[u.p].team; let b = null, s = 1e9; this.around(u.x, u.z, r, v => { if (this.P[v.p].team === team) return; const m = DMG[d.dt][this.cls(v)]; if (!m || !this.seen(team, v.x, v.z)) return; const q = dist(v.x - u.x, v.z - u.z); if (d.min && q < d.min + 1) return; const w = (q + 3) / (.35 + Math.min(m, 2)) * (v.t === 'wrk' ? 1.5 : 1) * (v.rt > 0 ? 1.7 : 1) * (v.id === u.tg ? .7 : 1); if (w < s) { s = w; b = v; } });
    if ((!b || d.dt === 'ram' || d.dt === 'stone') && blds) { let bs = d.dt === 'ram' || d.dt === 'stone' ? 1e9 : s; for (const v of this.list) if (v.k === 'b' && v.hp > 0 && this.P[v.p].team !== team) { const q = this.gapB(u.x, u.z, v); if (q > r + 2 || (d.min && q < d.min) || !this.visB(team, v)) continue; const w = (q + 3) * (v.t === 'wal' ? 4 : v.t === 'frm' ? 2.5 : BUILD[v.t].atk ? .7 : 1); if (w < bs) { bs = w; b = v; } } }
    return b; }
  visB(team, b) { const N = this.N, v = this.vis[team]; return v[b.tz * N + b.tx] === 2 || v[(b.tz + b.h - 1) * N + b.tx + b.w - 1] === 2 || v[(b.tz + (b.h >> 1)) * N + b.tx + (b.w >> 1)] === 2; }
  // idle or attack-moving: find something to fight. Returns true while engaged
  fight(u, d, blds) { let t = u.tg ? this.get(u.tg) : null; if (t && (t.gar || (t.k === 'u' && !this.seen(this.P[u.p].team, t.x, t.z)) || this.gap(u, t) > d.sight * TILE + 6)) t = null; if (!t || (this.t + u.id) % 12 === 0) { if (!t && (this.t + u.id) % 4) return false; t = this.seek(u, d, Math.max(d.r + 5, d.sight * TILE * (d.cls === 'sge' ? 1.6 : .85)), blds) || t; } u.tg = t ? t.id : 0; if (!t) return false; this.engage(u, d, t); return true; }
  guard(u, d) { const away = dist(u.x - u.hx, u.z - u.hz), lim = u.st === 0 ? 34 : u.st === 1 ? 12 : 0;
    if (u.st === 2) { let t = u.tg ? this.get(u.tg) : null; if (!t || this.gap(u, t) > this.reach(u, d, t) || (this.t + u.id) % 12 === 0) { t = (this.t + u.id) % 4 ? null : this.seek(u, d, d.r + d.rad + 3, 0); u.tg = t ? t.id : 0; } if (t && this.gap(u, t) <= this.reach(u, d, t)) this.engage(u, d, t); return; }
    if (u.back) { if (away < 3 || this.walk(u, u.hx, u.hz)) { u.back = 0; u.path = null; } return; } if (away > lim && !u.tg) { u.back = 1; return; } if (this.fight(u, d, 0)) { if (away > lim) { u.tg = 0; u.back = 1; u.path = null; } } else if (away > 4) u.back = 1; }
  reach(u, d, t) { if (d.r < 4) return d.r + .6; const p = this.P[u.p], dh = this.height(u.x, u.z) - this.height(t.x, t.z); return d.r + (d.cls === 'rng' || d.dt === 'arrow' ? p.m.rr : 0) + clamp(dh * .6, -3, 7); }
  engage(u, d, t) {
    const g = this.gap(u, t), R = this.reach(u, d, t); if (d.min && g < d.min) { if (u.o.t === 'atk' && g < d.min - 2) this.next(u); u.tg = 0; return; }
    if (g <= R && !(u.blk > this.t)) { u.path = null; if (this.aim(u, d, t) === 2) u.blk = this.t + 12; return; }
    if (u.st === 2 && u.o.t !== 'atk') return; if (t.k === 'b') this.walk(u, t.x, t.z, t); else { if (u.path && (this.t + u.id) % 8 === 0 && dist(u.gx - t.x, u.gz - t.z) > 1.5) u.path = null; this.walk(u, t.x, t.z); if (d.r < 4 && g < 1.2 && u.path && u.pi >= u.path.length) u.path = null; } u.gs = 0;
  }
  // turn to the target and fire when ready. 2 = a hill is in the way
  aim(u, d, t) {
    const yaw = atan2(t.x - u.x, t.z - u.z); if (d.turret) u.ty = turn(u.ty, yaw, .2); else u.yaw = turn(u.yaw, yaw, d.cls === 'sge' ? .1 : .5); u.act = this.t; if (u.cd > 0 || Math.abs(wrap((d.turret ? u.ty : u.yaw) - yaw)) > .25) return 0; const hu = this.height(u.x, u.z), ht = this.height(t.x, t.z);
    if (GUNS[d.dt] && !(t.fly) && !d.hover && !this.los(u.x, u.z, hu + 1.6, t.x, t.z, ht + (t.k === 'b' ? 3 : 1.6))) return 2;
    const p = this.P[u.p], wet = d.rain && this.rain > .5 ? d.rain : 1; u.cd = Math.round(d.cd * TPS / wet); u.sup = Math.max(0, u.sup - (d.r < 4 ? .12 : .22) * (d.supx || 1) * p.m.sup * Math.min(1, d.cd)); const ranged = d.r >= 4;
    let a = d.atk * (d.men > 1 ? .35 + .65 * Math.ceil(u.hp / d.hp * d.men) / d.men : 1) * (1 + u.vet * .1) * (u.sup <= 0 ? .55 : 1) * (ranged ? p.m.ar : p.m.am); const dh = hu - ht; if (!d.hover) a *= dh > 1.5 ? 1.15 : dh < -1.5 ? .9 : 1;
    if (!ranged) { this.ev.push({ e: 'hit', id: u.id, to: t.id }); this.hurt(t, a, d.dt, u); return 1; }
    const g = this.gap(u, t), acc = d.acc ?? 1, ca = 1 - (1 - acc) * (1 - p.m.acc); this.fire(u, d.proj, u.x, u.z, t, a, d.dt, d.spl || 0, (d.spread || 0) * (1 - p.m.acc) * g, d.pierce || 0, ca * (t.cov ? .75 : 1) * (this.light < .5 && !d.nv ? .85 : 1)); return 1;
  }
  fire(src, proj, x, z, t, a, dt, spl, spread, pierce, acc) {
    const V = { jav: 20, arrow: 32, bolt: 44, boulder: 22, grenade: 14, shot: 62, ball: 300, shell: dt === 'cannon' ? 150 : 48, rocket: 48, missile: 42, flak: 160, bomb: 26 }[proj], L = dist(t.x - x, t.z - z); let T = Math.max(1, Math.round(L / V * TPS)); if (proj === 'bomb') T = 7;
    let tx = t.x, tz = t.z; if (t.k === 'u' && t.mv && !t.fly && proj !== 'ball') { const s = UNITS[t.t].spd * T / TPS * (spl && dt !== 'cannon' ? .55 : .9); tx += sin(t.yaw) * s; tz += cos(t.yaw) * s; } if (spread) { const r = spread * Math.sqrt(this.rng.next()), g = this.rng.next() * TAU; tx += sin(g) * r; tz += cos(g) * r; } const miss = !spl && this.rng.next() > acc ? 1 : 0; if (miss) { tx += this.rng.range(-3, 3); tz += this.rng.range(-3, 3); }
    const q = { id: this.nid++, k: proj, p: src.p, s: src.id, t: t.id, x0: x, z0: z, x1: tx, z1: tz, t0: this.t, t1: this.t + T, a, dt, spl, pc: pierce, miss, hg: proj === 'missile' || proj === 'flak' ? 1 : 0 }; this.pj.push(q); this.ev.push({ e: 'shot', q, id: src.id });
  }
  shots() { if (!this.pj.length) return; let w = 0; for (const q of this.pj) { if (q.t1 > this.t) { this.pj[w++] = q; continue; } const t = this.get(q.t), src = this.E.get(q.s) || { p: q.p, id: 0, x: q.x0, z: q.z0, k: 'x' };
      if (q.hg && t && !t.gar) { q.x1 = t.x; q.z1 = t.z; } this.ev.push({ e: 'land', q });
      if (q.spl) { const team = this.P[q.p].team; this.around(q.x1, q.z1, q.spl + 2, v => { const g = Math.max(0, dist(v.x - q.x1, v.z - q.z1) - UNITS[v.t].rad * .7); if (g > q.spl || (v.fly && !q.hg)) return; const own = this.P[v.p].team === team; this.hurt(v, q.a * (1 - .65 * g / q.spl) * (own ? .25 : 1), q.dt, src, q.x0, q.z0, q.pc); }); const done = new Set(); for (let y = -q.spl; y <= q.spl; y += 1.5) for (let x = -q.spl; x <= q.spl; x += 1.5) { const id = this.bldAt[this.tile(q.x1 + x, q.z1 + y)]; if (id && !done.has(id)) { done.add(id); const b = this.get(id); if (b && this.P[b.p].team !== team) { const g = this.gapB(q.x1, q.z1, b); if (g <= q.spl) this.hurt(b, q.a * (1 - .5 * g / q.spl), q.dt, src, q.x0, q.z0); } } } }
      else if (t && !q.miss && !t.gar) { const near = t.k === 'b' ? this.gapB(q.x1, q.z1, t) < 2 : q.hg || q.k === 'ball' || dist(t.x - q.x1, t.z - q.z1) < UNITS[t.t].rad + 1.4; if (near) this.hurt(t, q.a, q.dt, src, q.x0, q.z0, q.pc); } } this.pj.length = w; }
  hurt(t, a, dt, src, sx = src.x, sz = src.z, pierce = 0) {
    if (t.hp <= 0) return; const p = this.P[t.p], ranged = dt !== 'melee' && dt !== 'spear' && dt !== 'ram'; t.hit = this.t; t.by = src.id || 0;
    if (t.k === 'b') { const m = DMG[dt].bld; t.hp -= a * m * (t.pr < 1 ? 1.5 : 1); if (t.hp <= 0) { if (src.p !== undefined) this.P[src.p].st.b++; this.kill(t, src); } return; }
    const d = UNITS[t.t], c = this.cls(t); let m = DMG[dt][c]; if (!m) return; const ang = Math.abs(wrap(atan2(sx - t.x, sz - t.z) - t.yaw)), arm = c === 'veh' || c === 'tnk'; let fl = 1, mf = 1;
    if (dt !== 'aa' && dt !== 'blast' && dt !== 'stone') { if (arm) fl = ang > 2.2 ? 2 : ang > 1 ? 1.45 : 1; else if (d.men > 1) { fl = ang > 2.2 ? 1.45 : ang > 1.1 ? 1.2 : (t.t === 'hop' || t.t === 'pik') && dt === 'melee' ? .8 : 1; mf = ang > 1.1 ? 1.6 : 1; } }
    let ar = d.ar + (c === 'veh' || c === 'tnk' || c === 'air' ? p.m.dv : d.cls === 'sge' || d.cls === 'sup' ? 0 : p.m.df); ar = Math.max(0, ar - pierce); let q = a * m * fl; q = Math.max(q * .22, q - ar * (dt === 'mg' ? .5 : 1)); if (t.rt > 0) q *= 1.25; const h0 = t.hp; t.hp -= q;
    if (d.men > 1 && !arm) t.mor -= q / d.hp * 75 * mf / p.m.mor; if (t.o.t === 'idle' && !t.tg && d.atk && src.k && t.t !== 'wrk' && t.st !== 2) { const e = this.get(src.id); if (e && DMG[d.dt][this.cls(e)] && this.seen(p.team, e.x, e.z)) t.tg = e.id; } this.ev.push({ e: 'hurt', id: t.id, dt, n: Math.ceil(h0 / d.hp * d.men) - Math.max(0, Math.ceil(t.hp / d.hp * d.men)), sx, sz });
    if (t.hp <= 0) { const k = this.P[src.p]; if (k) { k.st.k++; } p.st.l++; if (src.k === 'u' && this.get(src.id)) { src.xp += d.pop; const v = src.xp >= 16 ? 3 : src.xp >= 8 ? 2 : src.xp >= 3 ? 1 : 0; if (v > src.vet) { src.vet = v; this.ev.push({ e: 'vet', id: src.id }); } src.mor = Math.min(100, src.mor + 12); } this.kill(t, src); this.around(t.x, t.z, 11, v => { if (v.p === t.p && v !== t && UNITS[v.t].men > 1) v.mor -= 9 / p.m.mor; }); return; }
    if (t.mor <= 0 && t.rt <= 0 && d.men > 1 && !arm && d.cls !== 'sge') { t.mor = 0; t.rt = 90; t.path = null; t.tg = 0; t.o = { t: 'idle' }; t.q = []; this.ev.push({ e: 'rout', id: t.id }); }
  }
  rout(u) { u.rt--; let h = null, s = 1e9; if (!u.path) { for (const b of this.list) if (b.k === 'b' && b.p === u.p && b.pr >= 1 && b.hp > 0 && !BUILD[b.t].wall && b.t !== 'frm') { const q = dist(b.x - u.x, b.z - u.z) * (b.t === 'tc' ? .8 : 1); if (q < s) { s = q; h = b; } } if (h && s > 16) this.walk(u, h.x, h.z, h); else if (!h) { const q = this.openTile(u.x - sin(u.yaw) * 30, u.z - cos(u.yaw) * 30, this.P[u.p].team); this.walk(u, q[0], q[1]); } } const end = u.path ? this.follow(u) : false; if (u.rt <= 0) { if (u.mor < 45 && !end) u.rt = 10; else { u.mor = Math.max(u.mor, 45); u.hx = u.x; u.hz = u.z; u.path = null; this.order(u, { t: 'idle' }, true); } } }
  kill(t, src, quiet) { t.hp = 0; if (t.k === 'b') { this.stampB(t, false); for (const u of this.list) if (u.k === 'u' && u.gar === t.id) { const q = this.openTile(t.x + this.rng.range(-5, 5), t.z + this.rng.range(-5, 5), this.P[u.p].team); u.gar = 0; u.x = q[0]; u.z = q[1]; u.hp *= .6; this.next(u); } this.ev.push({ e: 'raze', id: t.id, t: t.t, p: t.p, x: t.x, z: t.z, w: t.w, h: t.h, era: this.P[t.p].era, pr: t.pr }); } else this.ev.push({ e: 'die', id: t.id, t: t.t, p: t.p, x: t.x, z: t.z, yaw: t.yaw, sx: src ? src.x : t.x, sz: src ? src.z : t.z, fly: t.fly ? 1 : 0 }); }
  // ---- aircraft: always moving, bombs while passing over, home to rearm
  plane(u, d, p) {
    let home = this.get(u.hm); if (!home || home.pr < 1) { home = null; let s = 1e9; for (const b of this.list) if (b.k === 'b' && b.t === 'air' && b.p === u.p && b.pr >= 1 && b.hp > 0) { const q = dist(b.x - u.x, b.z - u.z); if (q < s) { s = q; home = b; } } u.hm = home ? home.id : 0; } const o = u.o; let t = o.t === 'atk' ? this.get(o.id) : null; if (o.t === 'atk' && !t) { this.next(u); return; }
    const want = o.t !== 'idle' && u.am > 0 && u.hp > d.hp * .3; if (!u.fly) { if (!home) { u.fly = 1; return; } u.x = home.x + ((u.id % 3) - 1) * 4.5; u.z = home.z + ((u.id % 2) - .5) * 6; u.yaw = 0; u.hp = Math.min(d.hp, u.hp + .3); if (u.am < d.ammo) { if (++u.re >= 50) { u.re = 0; u.am++; } } else if (want) { u.fly = 1; u.cd = 5; } return; }
    u.fly = Math.min(1, u.fly + .04); let gx, gz; if (!want) { if (home) { gx = home.x; gz = home.z; if (dist(gx - u.x, gz - u.z) < 7) { u.fly = 0; u.re = 0; if (o.t === 'move') this.next(u); return; } } else { gx = u.hx; gz = u.hz; u.sup -= .15; if (u.sup <= 0) { u.hp = 0; this.kill(u, null); return; } } }
    else if (t) { gx = t.x; gz = t.z; } else { gx = o.x; gz = o.z; if (o.t === 'amove') { if (!this.get(u.tg) && (this.t + u.id) % 5 === 0) { const e = this.seek(u, d, 46, 1); u.tg = e ? e.id : 0; } const e = this.get(u.tg); if (e) { t = e; gx = e.x; gz = e.z; } else if (dist(gx - u.x, gz - u.z) < 10) this.next(u); } else if (dist(gx - u.x, gz - u.z) < 8 && u.q.length) this.next(u); }
    const q = dist(gx - u.x, gz - u.z), yaw = atan2(gx - u.x, gz - u.z), rate = d.spd > 30 ? .17 : .15; if (q > 32 || !t || Math.abs(wrap(yaw - u.yaw)) < .6) u.yaw = turn(u.yaw, yaw, rate); const v = d.spd / TPS; u.x = clamp(u.x + sin(u.yaw) * v, -20, this.N * 2 + 20); u.z = clamp(u.z + cos(u.yaw) * v, -20, this.N * 2 + 20); u.mv = 1;
    if (t && want && u.cd <= 0 && q < d.spd * .7 + 2 + (t.k === 'b' ? t.w : 0) && Math.abs(wrap(yaw - u.yaw)) < .35) { u.cd = Math.round(d.cd * TPS); u.am--; this.fire(u, 'bomb', u.x, u.z, t, d.atk * (1 + u.vet * .1), d.dt, d.spl, d.spread * 20, 0, 1); }
  }
  // ---- economy
  drop(u) { let b = null, s = 1e9; for (const e of this.list) if (e.k === 'b' && e.p === u.p && e.pr >= 1 && e.hp > 0 && BUILD[e.t].drop) { const q = this.gapB(u.x, u.z, e); if (q < s) { s = q; b = e; } } return b; }
  cap(p) { return CARRY + p.m.cap; }
  haul(u, p) { let b = this.get(u.o.d); if (!b || b.pr < 1) { b = this.drop(u); if (!b) { this.next(u); return false; } u.o.d = b.id; u.path = null; } if (this.gapB(u.x, u.z, b) < 2.4) { p.res[u.cr] += u.ca; p.st.g[u.cr] += u.ca; u.ca = 0; u.o.ret = 0; u.o.d = 0; u.path = null; return true; } this.walk(u, b.x, b.z, b); return false; }
  // people on every tree, rock and field, counted afresh: commands run between ticks and right after loading
  crews() { const m = new Map(), add = k => m.set(k, (m.get(k) || 0) + 1); for (const u of this.list) if (u.k === 'u' && u.hp > 0 && !u.gar) { if (u.o.t === 'gath') add(u.o.n); else if (u.o.t === 'farm') add(-u.o.id); } return m; }
  shift(a, b) { this.gc.set(a, (this.gc.get(a) || 1) - 1); if (b !== null) this.gc.set(b, (this.gc.get(b) || 0) + 1); }
  findNode(u, k, x, y, r) { let b = null, s = 1e9; const vis = this.vis[this.P[u.p].team]; for (let j = Math.max(0, y - r); j <= Math.min(this.N - 1, y + r); j++) for (let i = Math.max(0, x - r); i <= Math.min(this.N - 1, x + r); i++) { const n = this.nodeAt[j * this.N + i]; if (n < 0) continue; const q = this.nodes[n]; if (q.k !== k || q.a <= 0 || !vis[j * this.N + i] || (this.gc.get(n) || 0) >= NODE[k].max) continue; const e = dist(i - x, j - y) + dist(i * 2 - u.x, j * 2 - u.z) * .2; if (e < s) { s = e; b = q; } } return b; }
  gather(u, p) {
    const o = u.o, n = this.nodes[o.n], r = NODE[n.k].r; if (u.ca > 0 && u.cr !== r && !o.ret) { u.ca = 0; } if (o.ret) { if (this.haul(u, p) && n.a <= 0) { } return; }
    if (n.a <= 0) { const m = this.findNode(u, n.k, n.x, n.y, 12); if (m) { this.shift(n.i, m.i); o.n = m.i; u.path = null; } else if (u.ca > 0) o.ret = 1; else this.next(u); return; }
    if (o.in !== n.i && (this.gc.get(n.i) || 0) > NODE[n.k].max) { const m = this.findNode(u, n.k, n.x, n.y, 12); this.shift(n.i, m ? m.i : null); if (m) { o.n = m.i; u.path = null; } else { this.ev.push({ e: 'full', p: u.p, k: n.k, n: 1 }); this.next(u); } return; }
    const gx = n.x * 2 + 1, gz = n.y * 2 + 1, q = dist(gx - u.x, gz - u.z); if (q > 2.35 && !(o.on === n.i && q < 3.6)) { if (this.walk(u, gx, gz)) { if (q < 3.5) { o.on = n.i; return; } o.bad = (o.bad || 0) + 1; u.path = null; if (o.bad > 2) { const m = this.findNode(u, n.k, Math.floor(u.x / 2), Math.floor(u.z / 2), 10); if (m && m !== n && o.bad < 6) { this.shift(n.i, m.i); o.n = m.i; } else this.next(u); } } return; }
    u.path = null; u.wk = 1; o.in = n.i; u.yaw = turn(u.yaw, atan2(gx - u.x, gz - u.z), .4); u.act = this.t; u.cr = r; const a = Math.min(n.a, NODE[n.k].rate * p.m['g' + r] * (p.ai && p.ai.lvl === 0 ? .8 : p.ai && p.ai.lvl === 2 ? 1.12 : 1) / TPS); u.ca += a; n.a -= a; this.dirty.add(n.i); if (n.a <= .001) { n.a = 0; const t = n.y * this.N + n.x; this.nodeAt[t] = -1; this.block[t] &= ~B_NODE; this.ev.push({ e: 'node', i: n.i, x: u.x, z: u.z }); } if (u.ca >= this.cap(p)) { o.ret = 1; }
  }
  farm(u, p) { const o = u.o, b = this.get(o.id); if (!b || b.pr < 1) { this.next(u); return; } if (u.ca > 0 && u.cr !== 0) u.ca = 0; if (o.ret) { this.haul(u, p); return; } if (!o.s) { if ((this.gc.get(-b.id) || 0) > FARM_MAX) { const f = this.freeFarm(u); this.shift(-b.id, f ? -f.id : null); if (f) o.id = f.id; else { this.ev.push({ e: 'full', p: u.p, k: -1, n: 1 }); this.next(u); } return; } o.s = 1 + (u.id % 8); } const a = o.s * .7854 + Math.floor(this.t / 90) * 1.1, gx = b.x + sin(a) * 2.9, gz = b.z + cos(a) * 2.9; if (dist(gx - u.x, gz - u.z) > .6) { this.walk(u, gx, gz); if (this.gapB(u.x, u.z, b) > .5) return; } else { u.path = null; } if (!(b.fd > 0)) { if (!this.can(p, SOW)) { if (u.ca > 1) o.ret = 1; this.ev.push({ e: 'dry', p: u.p, x: b.x, z: b.z }); return; } this.pay(p, SOW); b.fd = FARM_FOOD; this.ev.push({ e: 'sow', id: b.id }); } u.wk = 1; u.act = this.t; u.cr = 0; const g = Math.min(b.fd, FARM_RATE * (.85 + .1 * p.era) * p.m.g0 * (p.ai && p.ai.lvl === 0 ? .8 : 1) / TPS); b.fd -= g; u.ca += g; if (u.ca >= this.cap(p)) o.ret = 1; }
  freeFarm(u) { let b = null, s = 1e9; for (const e of this.list) if (e.t === 'frm' && e.p === u.p && e.pr >= 1 && e.hp > 0 && (this.gc.get(-e.id) || 0) < FARM_MAX) { const q = dist(e.x - u.x, e.z - u.z); if (q < s) { s = q; b = e; } } return b; }
  build(u, p) {
    const o = u.o, b = this.get(o.id); if (!b) { this.next(u); return; } const mx = this.bmax(b); if (b.pr >= 1 && b.hp >= mx) { this.after(u, b, p); return; } const near = this.gapB(u.x, u.z, b) < 2.4; if (!near) { if (this.walk(u, b.x, b.z, b) && this.gapB(u.x, u.z, b) > 3) { o.bad = (o.bad || 0) + 1; u.path = null; if (o.bad > 3) this.next(u); } return; }
    u.path = null; u.wk = 1; u.act = this.t; u.yaw = turn(u.yaw, atan2(b.x - u.x, b.z - u.z), .4); if (b.pr < 1) { const n = b.bn === this.t ? ++b.bc : (b.bn = this.t, b.bc = 1), s = (n === 1 ? 1 : n === 2 ? .7 : n === 3 ? .55 : .4) / (BUILD[b.t].t * TPS); b.pr = Math.min(1, b.pr + s); b.hp = Math.min(mx, b.hp + s * mx); if (b.pr >= .9999) { b.pr = 1; this.ev.push({ e: 'built', id: b.id, t: b.t, p: b.p }); } } else b.hp = Math.min(mx, b.hp + mx * .006 / 2);
  }
  after(u, b, p) { if (u.q.length) return this.next(u); const busy = new Set(); for (const e of this.list) if (e.k === 'u' && e !== u && e.o.t === 'build') busy.add(e.o.id); let w = null, d = 44; for (const e of this.list) if (e.k === 'b' && e.p === u.p && e.pr < 1 && e.hp > 0 && !busy.has(e.id)) { const q = this.gapB(u.x, u.z, e); if (q < d) { d = q; w = e; } } if (w) { this.order(u, { t: 'build', id: w.id }); u.path = null; return; } // sites nobody works on come before anything else
    if (b.t === 'frm' && b.p === u.p) { this.order(u, { t: 'farm', id: b.id }); u.path = null; return; } if (BUILD[b.t].drop) { const x = Math.floor(b.x / 2), y = Math.floor(b.z / 2); let best = null, s = 1e9; for (const k of [0, 3, 4, 1]) { const n = this.findNode(u, k, x, y, 9); if (n) { const q = dist(n.x - x, n.y - y); if (q < s) { s = q; best = n; } } } if (best) { this.order(u, { t: 'gath', n: best.i, k: best.k }); u.path = null; return; } } let o = null, s = 40; for (const e of this.list) if (e.k === 'b' && e.p === u.p && e.pr < 1 && e.hp > 0) { const q = this.gapB(u.x, u.z, e); if (q < s) { s = q; o = e; } } if (o) { this.order(u, { t: 'build', id: o.id }); u.path = null; } else this.next(u); }
  // ---- buildings
  building(b) {
    const d = BUILD[b.t], p = this.P[b.p]; if (b.cd > 0) b.cd--; if (b.pr < 1) return; if (!d.wall && !d.flat && b.hp < this.bmax(b) * .33 && this.t - b.hit < 900) { b.hp -= this.bmax(b) * .00022; if (b.hp <= 0) { this.kill(b, null); return; } }
    if (b.t === 'oil') { const n = this.nodeIn(b); if (n && n.a > 0) { const a = OIL_RATE * p.m.g4 / TPS; n.a -= a; p.res[4] += a; p.st.g[4] += a; this.dirty.add(n.i); } }
    if (d.atk && b.cd <= 0) { let t = b.tg ? this.get(b.tg) : null; const R = d.r + (p.era >= 5 ? 5 : 0) + p.m.rr, fake = { x: b.x, z: b.z, p: b.p, tg: b.tg }; if (!t || this.gapB(t.x, t.z, b) > R || !this.seen(p.team, t.x, t.z)) { t = this.t % 5 === b.id % 5 ? this.seek(fake, { dt: p.era >= 5 ? 'mg' : p.era === 4 ? 'gun' : 'arrow' }, R + b.w, 0) : null; b.tg = t ? t.id : 0; } if (t) { const n = 1 + Math.floor(b.gn / 2); b.cd = Math.round(d.cd * TPS * (p.era >= 5 ? .5 : 1)); for (let i = 0; i < n; i++) this.fire(b, p.era >= 4 ? 'ball' : 'arrow', b.x + (i % 3 - 1), b.z + (i % 2), t, d.atk * (1 + p.era * .22) * (p.era >= 5 ? .65 : 1), p.era >= 5 ? 'mg' : p.era === 4 ? 'gun' : 'arrow', 0, 0, 0, .85); } }
    const q = b.q[0]; if (!q) return; const T = (q.k === 'u' ? UNITS[q.id].t / p.m.trn : q.k === 't' ? TECHS[q.id].t : ERAS[p.era + 1].t) * TPS; if (q.k === 'u' && b.qp === 0 && p.pop + UNITS[q.id].pop > p.cap) { b.wait = 1; return; } b.wait = 0; if (++b.qp < T) return;
    if (q.k === 'u') { const dd = UNITS[q.id]; if (p.pop + dd.pop > p.cap) { b.qp = T - 1; b.wait = 1; return; } b.q.shift(); b.qp = 0; const r = b.ral, s = dd.cls === 'air' && !dd.hover ? [b.x, b.z] : this.freeNear(b, r ? r.x : b.x + 3, r ? r.z : b.z + 30), u = this.addUnit(q.id, b.p, s[0], s[1]); u.yaw = r ? atan2(r.x - s[0], r.z - s[1]) : 0; u.ty = u.yaw; if (u.am !== undefined) u.hm = b.id; p.pop += dd.pop; this.ev.push({ e: 'born', id: u.id, p: b.p, b: b.id, t: u.t });
      if (r && !(dd.cls === 'air' && !dd.hover)) { const n = r.n >= 0 ? this.nodes[r.n] : null, tb = r.id ? this.get(r.id) : null; if (u.t === 'wrk' && n) { const m = n.a > 0 && (this.gc.get(n.i) || 0) < NODE[n.k].max ? n : this.findNode(u, n.k, n.x, n.y, 12); if (m) u.o = { t: 'gath', n: m.i, k: m.k }; else u.o = { t: 'move', x: r.x, z: r.z }; } else if (u.t === 'wrk' && tb && tb.k === 'b') u.o = tb.t === 'frm' && tb.pr >= 1 ? { t: 'farm', id: tb.id } : { t: 'build', id: tb.id }; else { const g = this.openTile(r.x + this.rng.range(-3, 3), r.z + this.rng.range(-3, 3), p.team); u.o = { t: 'move', x: g[0], z: g[1] }; } } }
    else if (q.k === 't') { b.q.shift(); b.qp = 0; this.research(p, q.id); } else { b.q.shift(); b.qp = 0; this.advance(p); }
  }
  nodeIn(b) { for (let y = b.tz; y < b.tz + b.h; y++) for (let x = b.tx; x < b.tx + b.w; x++) { const n = this.nodeAt[y * this.N + x]; if (n >= 0) return this.nodes[n]; } return null; }
  rescale(p, f) { const old = new Map(); for (const b of this.list) if (b.k === 'b' && b.p === p.i) old.set(b, this.bmax(b)); f(); for (const [b, m] of old) b.hp = b.hp * this.bmax(b) / m; }
  research(p, id) { if (p.tech.includes(id)) return; const t = TECHS[id]; this.rescale(p, () => { p.tech.push(id); for (const k in t.e) p.m[k] += t.e[k]; }); this.ev.push({ e: 'tech', p: p.i, id }); }
  advance(p) { this.rescale(p, () => { p.era++; }); this.ev.push({ e: 'era', p: p.i, era: p.era }); }
  // ---- save, load, compare
  save() { const rle = v => { const r = []; let c = v[0], n = 0; for (let i = 0; i < v.length; i++) { if (v[i] === c) n++; else { r.push(c, n); c = v[i]; n = 1; } } r.push(c, n); return r; }; return { v: 1, set: this.set, t: this.t, rs: this.rng.s, nid: this.nid, over: this.over, P: this.P, L: this.list, pj: this.pj, pq: this.pq, nd: [...this.dirty].sort((a, b) => a - b).map(i => [i, this.nodes[i].a]), vis: this.vis.map(rle) }; }
  static load(s) { s = JSON.parse(JSON.stringify(s)); const w = new World({ ...s.set, fresh: false }); w.set = s.set; w.t = s.t; w.rng.s = s.rs; w.nid = s.nid; w.over = s.over; w.P = s.P; w.list = s.L; w.pj = s.pj; w.pq = s.pq; w.E.clear(); for (const e of w.list) { w.E.set(e.id, e); if (e.k === 'b' && e.hp > 0) w.stampB(e, true); }
    for (const [i, a] of s.nd) { const n = w.nodes[i], t = n.y * w.N + n.x; n.a = a; w.dirty.add(i); if (a <= 0) { w.nodeAt[t] = -1; w.block[t] &= ~B_NODE; } } s.vis.forEach((r, k) => { let o = 0; for (let i = 0; i < r.length; i += 2) { w.vis[k].fill(r[i], o, o + r[i + 1]); o += r[i + 1]; } }); w.light = daylight(w.t); w.rain = rainAt(w.t, s.set.seed); return w; }
  sum() { let h = 2166136261 ^ this.t ^ this.rng.s; const f = new Float64Array(1), i = new Int32Array(f.buffer), add = v => { f[0] = v + 0; h = Math.imul(h ^ i[0], 16777619); h = Math.imul(h ^ i[1], 16777619); h ^= h >>> 15; }; for (const e of this.list) { add(e.id); add(e.x); add(e.z); add(e.hp); add(e.k === 'u' ? e.mor : e.pr); } for (const p of this.P) for (const r of p.res) add(r); return h >>> 0; }
}
