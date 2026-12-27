// Orders without end: offers, pickup, drop-off, door codes, money. No DOM and no rendering, so it runs in node too.
import { CUSTOMERS, MENU, SHOP_WAIT, DISPATCH, DOORS, AGAIN, VERDICT, LATE_DONE } from './texts.js';
export const REACH = 3.4;
const r1 = v => Math.round(v * 10) / 10, cl = (v, a, b) => Math.max(a, Math.min(b, v));
export class Shift {
  constructor(places, roads, emit, rnd = Math.random) { Object.assign(this, { places, roads, emit, rnd }); this.min = 600; this.rate = 2.4; this.biz = null; this.reset(); }
  reset() { this.t = 0; this.o = null; this.next = 5; this.base = this.tips = this.bonus = this.late = 0; this.fines = []; this.log = []; this.combo = 0; this.comboT = 0; this.best = 0; this.nears = 0; this.over = false; this.on = false; this.cust = this.shuffle(CUSTOMERS); this.lastDoor = null; this.hitCool = 0; this.q = []; this.n = 0; this.told = false; }
  shuffle(a) { a = [...a]; for (let i = a.length; i-- > 1;) { const j = this.rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
  pick(a) { return a[this.rnd() * a.length | 0]; }
  get fined() { return this.fines.reduce((s, f) => s + f.v, 0); } get money() { return r1(this.base + this.tips + this.bonus - this.fined); }
  get clock() { return this.min; }
  /** a multiplier bought at the garage */
  k(n) { return this.biz ? this.biz.k(n) : 1; }
  get wallet() { return r1((this.biz?.bank || 0) + this.money); }
  after(s, f) { this.q.push([s, f]); }
  start() { this.reset(); this.on = true; this.after(1.5, () => this.emit('msg', { from: 'סידור ינשוף', text: DISPATCH.start[this.hello || 'night'], sys: 1 })); }
  fine(k, v, text, why) { v = r1(v * (why ? this.k(why) : 1)); this.fines.push({ k, v }); this.emit('fine', { k, v }); if (text) this.emit('msg', { from: 'סידור ינשוף', text, sys: 1, bad: 1 }); }
  offer(ride) {
    const { shops, doors } = this.places, S = shops.map(s => ({ s, d: Math.hypot(s.x - ride.x, s.z - ride.z) })).filter(q => q.d > 14 || shops.length < 3).sort((a, b) => a.d - b.d), shop = this.pick(S.slice(0, this.n ? 6 : 3)).s;
    const reach = doors.filter(d => { const q = Math.hypot(d.x - shop.x, d.z - shop.z); return q > 60 && q < (this.n ? 480 : 300); }); let door = null, len = 0; for (let k = 0; k < 40 && reach.length; k++) { const d = this.pick(reach), L = this.roads.route(shop.x, shop.z, d.x, d.z).len; if (d !== this.lastDoor && L > (this.n ? 170 : 150) && L < (this.n ? 620 : 380)) { door = d; len = L; break; } } if (!door) { this.next = 1; return; }
    const d1 = this.roads.route(ride.x, ride.z, shop.x, shop.z, ride.h).len, c = this.cust[this.n % this.cust.length], base = r1(15 + len * .026 + d1 * .008 + this.rnd() * 4), tip = r1(7 + this.rnd() * 9), due = Math.round((d1 + len) / 9 + 33);
    const code = () => String(1000 + (this.rnd() * 9000 | 0)), real = code(); let wrong = code(); if (wrong === real) wrong = String(1000 + (+real + 1 - 1000) % 9000); const lies = this.n === 0 || this.rnd() < .55, item = this.pick(MENU[shop.name] || ['ארוחה בשקית']);
    this.o = { id: ++this.n, shop, door, item, c, base, tip, due, left: due, len, d1, food: 100, phase: 'offer', wait: 15, hold: 0, code: real, told: lies ? wrong : real, sent: false, typed: '', misses: 0, late: 0, pay: base, cause: {} }; this.emit('offer', this.o);
  }
  accept() { const o = this.o; if (o?.phase !== 'offer') return false; o.phase = 'pickup'; this.emit('accept', o); if (!this.told) { this.told = true; this.after(7, () => this.emit('msg', { from: 'סידור ינשוף', text: DISPATCH.tip, sys: 1 })); } return true; }
  decline(auto) { const o = this.o; if (o?.phase !== 'offer') return false; this.o = null; this.n--; this.cust.push(this.cust.splice(this.n % this.cust.length, 1)[0]); this.next = 4; this.emit('decline', { auto }); return true; }
  get target() { const o = this.o; return !o || o.phase === 'offer' ? null : o.phase === 'pickup' || o.phase === 'wait' ? o.shop : o.door; }
  get carrying() { const p = this.o?.phase; return p === 'drop' || p === 'code' || p === 'hand'; }
  say(k, extra = '') { const o = this.o; if (o) this.emit('msg', { from: o.c.n, text: (o.c[k] || k).replace('{c}', extra), code: extra }); }
  hurt(v, why) { v *= this.k('soft'); const o = this.o; if (!this.carrying || o.phase === 'hand' || v <= 0) return; const a = Math.ceil(o.food / 5); o.food = Math.max(0, o.food - v); o.cause[why] = (o.cause[why] || 0) + v; if (v > 1.5 || Math.ceil(o.food / 5) < a) this.emit('food', { v, why, food: o.food }); }
  update(dt, ride, traffic, law, peds) {
    if (!this.on || this.over || !(dt > 0)) return; this.t += dt; const day = Math.floor(this.min / 1440); this.min += dt * this.rate; if (this.biz) this.biz.min = this.min; if (Math.floor(this.min / 1440) > day) this.emit('day', day + 2); for (const e of this.q) e[0] -= dt; const due = this.q.filter(e => e[0] <= 0); this.q = this.q.filter(e => e[0] > 0); due.forEach(e => e[1]());
    this.comboT -= dt; if (this.comboT <= 0) this.combo = 0; this.hitCool -= dt;
    // ---- what the ride did to the food and to the city
    if (Math.abs(ride.ay) > 4.7) this.hurt((Math.abs(ride.ay) - 4.7) * 4.2 * dt, 'turn'); if (ride.drift > .15) this.hurt(6.5 * dt, 'slide'); if (ride.ax < -6.9) this.hurt((-ride.ax - 6.9) * 2.6 * dt, 'brake');
    for (const e of ride.ev) {
      if (e.k === 'kerb' && e.j > 2.4) this.hurt(e.j * .42, 'kerb');
      if (e.k === 'crash') { this.hurt(Math.min(40, (e.imp - 1.9) * 4), 'crash'); if (e.imp > 2.6) { this.combo = 0; if (typeof e.what === 'object') { if (this.hitCool <= 0) { this.hitCool = 6; e.own > 2.5 ? this.fine('פגיעה ברכב נוסע', 35, this.pick(DISPATCH.car), 'guard') : this.emit('msg', { from: 'סידור ינשוף', text: DISPATCH.rammed, sys: 1 }); } } else if (e.what === 'car' && e.imp > 3.2 && this.hitCool <= 0) { this.hitCool = 6; this.fine('שריטה ברכב חונה', 20, this.pick(DISPATCH.parked), 'guard'); } } }
      if (e.k === 'fall') { this.hurt(18, 'crash'); this.fine('פלסטיקה לקטנוע', 15, this.pick(DISPATCH.fall), 'guard'); }
    }
    for (const e of traffic?.ev || []) if (e.k === 'near') { this.combo = Math.min(5, this.combo + 1); this.comboT = 9; const v = r1((1 + (1.05 - e.gap) * 2) * this.combo); this.bonus = r1(this.bonus + v); this.nears++; this.best = Math.max(this.best, this.combo); this.emit('near', { v, combo: this.combo, gap: e.gap }); }
    for (const e of law?.ev || []) { if (e.k === 'warn') this.emit('warn', { text: DISPATCH.walkWarn }); else { const [n, v] = { red: ['רמזור אדום', 50], speed: ['מהירות מופרזת', 40], walk: ['רכיבה על מדרכה', 25] }[e.k], t = DISPATCH.law[e.k]; this.emit('law', e); this.fine(n, v, this.pick(e.by === 'patrol' ? DISPATCH.law.patrol : t), 'law'); } }
    for (const e of peds?.ev || []) if (e.k === 'bump') { ride.v *= .4; this.hurt(6, 'crash'); this.fine('התנגשות בהולך רגל', 60, this.pick(DISPATCH.ped), 'law'); }
    // ---- order state machine
    const o = this.o; if (!o) { if (!this.hold) this.next -= dt; if (this.next <= 0) this.offer(ride); return; }
    if (o.phase === 'offer') { o.wait -= dt; if (o.wait <= 0) this.decline(true); return; }
    if (o.phase !== 'hand') { o.left -= dt; if (o.left < 0) { if (!o.late) { this.emit('late', o); if (o.sent || this.carrying) this.say('late'); } o.late = -o.left; o.pay = Math.max(0, o.base * (1 - o.late / 75)); if (o.pay <= 0) return this.cancel(); } }
    const g = this.target, d = Math.hypot(ride.x - g.x, ride.z - g.z), here = d < REACH && ride.speed < 1 && !ride.fall; o.dist = d; o.here = here;
    if (o.phase === 'pickup') { o.hold = here ? o.hold + dt : 0; if (o.hold > .7) { o.hold = 0; if (o.id > 1 && this.rnd() < .4) { o.phase = 'wait'; o.cook = 2 + this.rnd() * 3.5; this.emit('msg', { from: o.shop.name, text: this.pick(SHOP_WAIT), shop: 1 }); } else this.take(); } }
    else if (o.phase === 'wait') { o.cook -= dt; if (o.cook <= 0) { if (d < REACH * 2) this.take(); else o.phase = 'pickup'; } }
    else if (o.phase === 'drop') { o.since += dt; if (!o.sent && o.since > 5 && (d < Math.max(110, o.len * .5) || o.since > 28)) { o.sent = true; this.say('code', o.told); } o.hold = here ? o.hold + dt : 0; if (o.hold > .5) { o.phase = 'code'; o.typed = ''; if (!o.sent) { o.sent = true; this.say('code', o.told); } this.emit('keypad', o); } }
    else if (o.phase === 'code') { if (d > REACH + 1.5) { o.phase = 'drop'; o.hold = 0; this.emit('keypad', null); } }
    else if (o.phase === 'hand') { o.hand -= dt; if (o.hand <= 0) this.complete(); }
  }
  take() { const o = this.o; o.phase = 'drop'; o.since = 0; o.food = 100; this.emit('pickup', o); this.after(2.2, () => { if (this.o === o && o.phase === 'drop') this.say('hi'); }); }
  key(ch) {
    const o = this.o; if (o?.phase !== 'code') return false; if (o.lock) return true; if (ch === 'del') { o.typed = o.typed.slice(0, -1); this.emit('type', o); return true; } if (!/^\d$/.test(ch)) return false; o.typed += ch; this.emit('type', o); if (o.typed.length < 4) return true;
    if (o.typed === o.code) { o.phase = 'hand'; o.hand = 1.6; this.emit('open', { o, text: this.pick(DOORS.ok) }); return true; }
    const lied = o.typed === o.told; o.misses++; o.lock = true; this.emit('wrong', { o, text: this.pick(DOORS.bad) }); this.after(.8, () => { o.typed = ''; o.lock = false; if (this.o === o) this.emit('type', o); });
    if (lied) this.after(2, () => { if (this.o === o && o.told !== o.code) { o.told = o.code; this.say('wrong', o.code); } }); else if (o.misses % 2 === 0) this.after(1.5, () => { if (this.o === o) this.say(AGAIN, o.told); }); return true;
  }
  complete() {
    const o = this.o, tip = r1(o.tip * (this.rainy > .25 ? 1.35 : 1) * this.k('box') * cl((o.food - 40) / 52, 0, 1) * cl(1 - o.late / 50, 0, 1)); let stars = 5; if (o.late > 0) stars--; if (o.late > 25) stars--; if (o.food < 80) stars--; if (o.food < 50) stars--; if (o.food < 25) stars--; stars = Math.max(1, stars);
    const pay = r1(o.pay); this.base = r1(this.base + pay); this.late = r1(this.late + o.base - pay); this.tips = r1(this.tips + tip); const row = { shop: o.shop.name, street: o.door.street, no: o.door.no, pay, full: o.base, tip, stars, food: Math.round(o.food), late: Math.round(o.late) }; this.log.push(row); if (this.biz) { this.biz.sum.orders++; } this.lastDoor = o.door;
    this.say(o.food < 60 ? 'bad' : o.late > 12 ? this.pick(LATE_DONE) : 'good'); this.o = null; this.next = 5.5; this.emit('done', row);
  }
  cancel() { const o = this.o; this.say('cancel'); this.late = r1(this.late + o.base); this.base = r1(this.base); this.log.push({ shop: o.shop.name, street: o.door.street, no: o.door.no, pay: 0, full: o.base, tip: 0, stars: 1, food: Math.round(o.food), late: Math.round(o.late), dead: 1 }); this.o = null; this.next = 7; this.emit('cancel', o); this.fine('הזמנה שבוטלה', 12, DISPATCH.noanswer); }
  quit() { if (!this.on || this.over) return; this.o = null; this.finish(); }
  finish() { this.over = true; this.on = false; const L = this.log.filter(r => !r.dead), g = {}; for (const f of this.fines) (g[f.k] ??= { k: f.k, n: 0, v: 0 }, g[f.k].n++, g[f.k].v = r1(g[f.k].v + f.v)); this.emit('end', { log: this.log, base: this.base, late: this.late, tips: this.tips, bonus: this.bonus, nears: this.nears, best: this.best, fines: Object.values(g), fined: r1(this.fined), net: this.money, done: L.length, stars: this.log.length ? this.log.reduce((s, r) => s + r.stars, 0) / this.log.length : 0, verdict: this.log.length ? VERDICT.find(v => this.money >= v[0])[1] : 'לא יצא אף משלוח. האוויר היה נעים, לפחות' }); }
}
