import { World } from '../sim/world.js';
// One match. The host gives every command a tick number and sends the list on; everybody computes the same world from it.
// A guest that drifts, joins late or comes back simply receives the host's whole state and goes on from there.
const pack = async o => { const b = new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('gzip')), u = new Uint8Array(await new Response(b).arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const unpack = async s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < u.length; i++) u[i] = b.charCodeAt(i); return scrub(JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text())); };
// other people's machines send these: no text from outside may carry markup into the page
export const scrub = o => { if (typeof o === 'string') return o.replace(/[<>&"'`]/g, ''); if (Array.isArray(o)) { for (let i = 0; i < o.length; i++) if (typeof o[i] === 'string' || (o[i] && typeof o[i] === 'object')) o[i] = scrub(o[i]); return o; } if (o && typeof o === 'object') for (const k of Object.keys(o)) if (typeof o[k] === 'string' || (o[k] && typeof o[k] === 'object')) o[k] = scrub(o[k]); return o; };
export { pack, unpack };
const HASH = 50;
export class Session {
  // who: Map of transport id -> player index (host only)
  constructor({ net, me, world, who, speed = 1 }) { Object.assign(this, { net, me, w: world, who: who || new Map(), speed }); this.host = !net || net.host; this.pend = []; this.fr = new Map(); this.top = world.t; this.acc = 0; this.last = performance.now(); this.hash = new Map(); this.peer = new Map(); this.paused = false; this.wait = ''; this.seq = 0; this.un = []; this.hist = []; this.away = new Map(); this.desync = 0; this.on = { tick() {}, chat() {}, state() {}, lost() {} }; this.ping = 0; for (const id of this.who.keys()) this.peer.set(id, { t: world.t, at: performance.now(), s: 0 }); this.dead = false;
    const src = URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),50)'], { type: 'text/javascript' })); try { this.timer = new Worker(src); this.timer.onmessage = () => this.pump(); } catch { this.iv = setInterval(() => this.pump(), 50); } }
  get ms() { return 100 / this.speed; }
  get al() { return this.paused || this.wait ? 1 : Math.min(1, this.acc / this.ms); }
  issue(c) { if (this.dead) return; if (this.host) this.pend.push({ ...c, p: this.me }); else { const m = { k: 'cmd', s: ++this.seq, c }; this.un.push([m, performance.now()]); this.net.send(null, m); } }
  chat(t, team) { t = String(t).slice(0, 200); if (!t.trim()) return; if (this.host) this.say(this.me, t, team); else this.net.send(null, { k: 'chat', t, team }); }
  say(p, t, team) { for (const [id, i] of this.who) if (!team || this.w.P[i].team === this.w.P[p].team) this.net?.send(id, { k: 'chat', p, t, team }); if (!team || this.w.P[p].team === this.w.P[this.me].team) this.on.chat(p, t, team); }
  setPause(v) { if (this.host) { this.paused = v; this.by = this.me; this.net?.send(null, { k: 'pause', v, p: this.me }); this.on.state(); } else this.net.send(null, { k: 'pause', v }); }
  // advance to the present. Called by the animation frame and by a worker timer, so a hidden tab keeps up as well
  pump() {
    if (this.dead) return; const n = performance.now(); let dt = Math.min(1000, n - this.last); const nap = n - this.last > 4000; this.last = n; if (this.net && n - (this.hb || 0) > 2000) { this.hb = n; this.net.send(null, { k: 'hb' }); } if (this.host && nap) { for (const q of this.peer.values()) q.at = Math.max(q.at, n); for (const [i, a] of this.away) if (a) this.away.set(i, n); } // this page slept, the others did not leave
    if (!this.host) { if (nap || !this.heard) this.heard = n; else if (n - this.heard > 9000 && !this.gone) { this.gone = true; this.on.lost(); } } if (this.host) this.watch(n); else { for (const u of this.un) if (n - u[1] > 1500) { u[1] = n; this.net.send(null, u[0]); } if (this.gapAt && n - this.gapAt > 700) { this.gapAt = n; this.net.send(null, { k: 'need', t: this.w.t + 1 }); } }
    if (this.paused || this.wait) { this.acc = Math.min(this.acc, this.ms); return; }
    if (this.host) { this.acc += dt; let g = 0; while (this.acc >= this.ms && g++ < 12) { this.acc -= this.ms; const t = this.w.t + 1, c = this.pend; this.pend = []; if (this.net) { this.hist.push([t, c]); if (this.hist.length > 900) this.hist.shift(); this.net.send(null, { k: 'f', t, c, a: this.acks() }); } this.step(c); } if (g >= 12) this.acc = 0; }
    else { const buf = this.top - this.w.t; this.acc += dt * (buf > 40 ? 30 : 1 + Math.max(-.2, Math.min(2, (buf - 2) * .1))); let g = 0; while (this.acc >= this.ms && g++ < 40) { const c = this.fr.get(this.w.t + 1); if (!c) { this.acc = this.ms; if (buf > 0 && !this.gapAt) this.gapAt = n; break; } this.gapAt = 0; this.acc -= this.ms; this.fr.delete(this.w.t + 1); this.step(c, buf > 40); } }
  }
  acks() { const r = {}; for (const [id, p] of this.peer) if (this.who.has(id)) r[this.who.get(id)] = p.s; return r; }
  step(cmds, quick) { const w = this.w; for (const c of cmds) { if (c.c === 'ping') { const p = w.P[c.p]; if (p && p.team === w.P[this.me]?.team) this.on.ping?.(c); } else w.apply(c); } w.tick(); if (w.t % HASH === 0) { const h = w.sum(); if (this.host) { this.hash.set(w.t, h); this.hash.delete(w.t - HASH * 30); } else this.net.send(null, { k: 'ack', t: w.t, h }); } else if (!this.host && w.t % 10 === 0) this.net.send(null, { k: 'ack', t: w.t }); this.on.tick(w.ev, quick); }
  watch(n) { if (!this.net) return; let slow = ''; for (const [id, i] of this.who) { const p = this.peer.get(id); if (!p || this.away.has(i) || !this.w.P[i].alive) continue; const lag = this.w.t - p.t; if (lag > (this.wait ? 25 : 80)) slow = this.w.P[i].name; if (n - p.at > 12000) { this.net.kick(id); this.left(id); } } if (slow !== this.wait) { this.wait = slow; this.net.send(null, { k: 'wait', v: slow }); this.on.state(); }
    for (const [i, at] of this.away) if (at && n - at > 20000) { this.away.set(i, 0); this.pend.push({ c: 'ai', v: 1, p: i }); this.say(i, '— מתנתק, והמחשב ממשיך במקומו —'); } }
  left(id) { const i = this.who.get(id); if (i === undefined) return; this.who.delete(id); this.peer.delete(id); this.away.set(i, performance.now()); this.on.state(i, false); }
  async join(id, i) { // a player (again) at the table: give them everything
    this.who.set(id, i); this.peer.set(id, { t: this.w.t, at: performance.now(), s: 0 }); const was = this.away.get(i); this.away.delete(i); if (was === 0) this.pend.push({ c: 'ai', v: 0, p: i }); const t = this.w.t, snap = await pack(this.w.save()); this.net.send(id, { k: 'start', me: i, snap, speed: this.speed }); for (const [q, c] of this.hist) if (q > t) this.net.send(id, { k: 'f', t: q, c, a: {} }); if (this.paused) this.net.send(id, { k: 'pause', v: true, p: this.me }); this.peer.get(id) && (this.peer.get(id).at = performance.now() + 15000); this.on.state(i, true); }
  // returns true when the message belonged to the match
  msg(id, m) {
    if (!this.host) { this.heard = performance.now(); if (this.gone) { this.gone = false; this.on.found?.(); } }
    if (this.host) { const i = this.who.get(id), p = this.peer.get(id); if (i === undefined) return false; if (p) p.at = Math.max(p.at, performance.now()); if (m.k === 'hb') return true;
      if (m.k === 'cmd') { if (Number.isInteger(m.s) && m.s === p.s + 1 && m.c && typeof m.c === 'object') { p.s = m.s; if (m.c.c !== 'ai' && this.pend.length < 400) this.pend.push({ ...m.c, p: i }); } return true; }
      if (m.k === 'ack') { if (m.t > p.t) p.t = m.t; if (m.h !== undefined && this.hash.has(m.t) && this.hash.get(m.t) !== m.h && performance.now() - (p.fix || -1e9) > 6000) { p.fix = performance.now(); this.desync++; console.warn('resync', i, m.t); this.resync(id); } return true; }
      if (m.k === 'need') { const f = this.hist.filter(([t]) => t >= m.t); if (f.length && f[0][0] === m.t) for (const [t, c] of f) this.net.send(id, { k: 'f', t, c, a: {} }); else if (this.w.t >= m.t) this.resync(id); return true; }
      if (m.k === 'chat') { this.say(i, String(m.t).slice(0, 200), !!m.team); return true; } if (m.k === 'pause') { this.paused = !!m.v; this.by = i; this.net.send(null, { k: 'pause', v: this.paused, p: i }); this.on.state(); return true; } return false; }
    if (m.k === 'hb') return true; if (m.k === 'f') { if (m.t > this.w.t && Array.isArray(m.c)) { this.fr.set(m.t, m.c); this.top = Math.max(this.top, m.t); } const a = m.a?.[this.me]; if (a) { const k = this.un.find(u => u[0].s === a); if (k) this.ping = performance.now() - k[1]; this.un = this.un.filter(u => u[0].s > a); } return true; }
    if (m.k === 'sync') { this.fix(m.snap); return true; } if (m.k === 'chat') { this.on.chat(m.p, String(m.t), m.team); return true; } if (m.k === 'pause') { this.paused = !!m.v; this.by = m.p; this.on.state(); return true; } if (m.k === 'wait') { this.wait = String(m.v || ''); this.on.state(); return true; } return false;
  }
  async resync(id) { const t = this.w.t, snap = await pack(this.w.save()); this.net.send(id, { k: 'sync', snap }); for (const [q, c] of this.hist) if (q > t) this.net.send(id, { k: 'f', t: q, c, a: {} }); }
  async fix(s) { const w = World.load(await unpack(s)); if (this.dead) return; for (const t of this.fr.keys()) if (t <= w.t) this.fr.delete(t); this.w = w; this.top = Math.max(this.top, w.t); this.on.world?.(w); }
  // the host is gone: everyone may go on alone, the computer takes the other seats
  solo() { this.net?.close(); this.net = null; this.host = true; this.wait = ''; this.paused = false; this.fr.clear(); this.w.P.forEach((p, i) => { if (i !== this.me && p.alive && !p.ai) this.pend.push({ c: 'ai', v: 1, p: i }); }); }
  close() { this.dead = true; this.timer?.terminate(); clearInterval(this.iv); this.net?.close(); }
}
