import { NODE, FARM_FOOD, FARM_MAX } from '../sim/data.js';
import { icon, RICON } from './icons.js';
const $ = i => document.getElementById(i);
// Names over what can be gathered: what it is, how much is left and how many people work there.
// Amounts are as last seen by this team, so the labels tell nothing that is hidden in the fog.
export class Tags {
  constructor(g) { this.g = g; this.box = $('tags'); this.c = []; this.on = true; }
  open() {
    const w = this.g.w, N = w.N, seen = new Uint8Array(w.nodes.length); this.box.innerHTML = ''; this.c = []; this.of = new Int32Array(w.nodes.length).fill(-1); this.kn = Float32Array.from(w.nodes, n => NODE[n.k].a); this.hv = this.add('hov');
    for (const s of w.nodes) { if (seen[s.i]) continue; const link = s.k ? 4 : 2, far = s.k ? 7 : 8, q = [s], ids = []; seen[s.i] = 1; while (q.length) { const n = q.pop(); ids.push(n.i); for (let y = n.y - link; y <= n.y + link; y++) for (let x = n.x - link; x <= n.x + link; x++) { if (x < 0 || y < 0 || x >= N || y >= N || Math.hypot(x - s.x, y - s.y) > far) continue; const i = w.nodeAt[y * N + x]; if (i >= 0 && !seen[i] && w.nodes[i].k === s.k) { seen[i] = 1; q.push(w.nodes[i]); } } } const c = { k: s.k, ids, el: null, n: 0 }; for (const i of ids) this.of[i] = this.c.length; this.c.push(c); } this.count();
  }
  add(cls) { const e = document.createElement('div'); e.className = 'tag ' + (cls || ''); e.hidden = true; this.box.append(e); return e; }
  put(e, h) { if (e.h !== h) { e.h = h; e.innerHTML = h; e.w = 0; } }
  left(i) { return this.kn[i]; }
  crew(id) { let n = 0; const w = this.g.w, t = w.P[this.g.me].team; for (const u of w.list) if (u.k === 'u' && u.hp > 0 && !u.gar && w.P[u.p].team === t && (id > 0 || Object.is(id, 0) ? u.o.t === 'gath' && u.o.n === id : u.o.t === 'farm' && u.o.id === -id)) n++; return n; }
  // once or twice a second: what is left, who works where
  count() {
    const g = this.g, w = g.w, v = w.vis[g.v.team], my = w.P[g.me].team, men = new Map(); for (const u of w.list) if (u.k === 'u' && u.hp > 0 && u.o.t === 'gath' && w.P[u.p].team === my) { const k = this.of[u.o.n]; men.set(k, (men.get(k) || 0) + 1); }
    this.c.forEach((c, j) => { let sum = 0, n = 0, x = 0, z = 0; for (const i of c.ids) { const q = w.nodes[i], f = v[q.y * w.N + q.x]; if (!f && !g.v.reveal) continue; if (f === 2 || g.v.reveal) this.kn[i] = q.a; if (this.kn[i] <= 0 || (q.k === 5 && w.bldAt[q.y * w.N + q.x])) continue; sum += this.kn[i]; n++; x += q.x; z += q.y; } const show = this.on && (c.k ? n > 0 : n >= 5); if (!show) { if (c.el) c.el.hidden = true; c.show = false; return; } c.show = true; c.x = x / n * 2 + 1; c.z = z / n * 2 + 1; c.y = this.g.v.ter.at(c.x, c.z) + (c.k ? 2.6 : 8.5); c.el ||= this.add(c.k ? '' : 'wood'); const d = NODE[c.k], m = men.get(j) || 0, room = n * d.max; this.put(c.el, `${icon(RICON[d.r])}<b>${n === 1 ? d.n : d.g}</b><i>${Math.round(sum).toLocaleString('he')}</i>${m ? `<u>${icon('pop')}${c.k ? `${m}/${room}` : m}</u>` : ''}`); });
  }
  // every frame: keep them in place, nearest first, never one on top of another
  frame() {
    const g = this.g, v = g.v, W = v.W, H = v.H, n = performance.now(); if (n - (this.at || 0) > 600) { this.at = n; this.count(); this.ui = [...document.querySelectorAll('#hud header,#minibox,#info,#cards,#todo,#side button')].map(x => x.getBoundingClientRect()).filter(r => r.width).map(r => [r.left, r.top, r.right, r.bottom]); } const used = [...this.ui]; const h = g.hover, e = this.hv; let t = null;
    if (h?.n && !g.place) { const q = h.n, d = NODE[q.k]; t = [q.x * 2 + 1, v.ter.at(q.x * 2 + 1, q.y * 2 + 1) + (q.k ? 1.9 : 5.5), q.y * 2 + 1, `${icon(RICON[d.r])}<b>${d.n}</b><i>${Math.ceil(this.kn[q.i])}</i>${d.max ? `<u>${icon('pop')}${this.crew(q.i)}/${d.max}</u>` : ''}`]; } else if (h?.e && h.e.t === 'frm' && h.e.p === g.me && h.e.pr >= 1 && !g.place) t = [h.e.x, v.ter.at(h.e.x, h.e.z) + 1.8, h.e.z, `${icon('food')}<b>שדה</b><i>${Math.ceil(h.e.fd ?? FARM_FOOD)}</i><u>${icon('pop')}${this.crew(-h.e.id)}/${FARM_MAX}</u>`]; e.hidden = !t; if (t) { this.put(e, t[3]); this.place(e, t[0], t[1], t[2], used, W, H, true); }
    const skip = h?.n ? this.of[h.n.i] : -1; const l = this.c.filter((c, i) => c.show && (i !== skip || c.k === 0 || c.ids.length > 1)); for (const c of l) c.d = Math.hypot(c.x - v.cam.x, c.z - v.cam.z); l.sort((a, b) => (a.k ? 0 : 40) + a.d - (b.k ? 0 : 40) - b.d); for (const c of l) this.place(c.el, c.x, c.y, c.z, used, W, H);
  }
  place(e, x, y, z, used, W, H, top) { const p = this.g.v.project(x, y, z); if (p[2] > 1 || p[0] < -60 || p[1] < -20 || p[0] > W + 60 || p[1] > H + 30) { e.hidden = true; return; } e.hidden = false; if (!e.w) { e.w = e.offsetWidth; e.ht = e.offsetHeight; } const r = [p[0] - e.w / 2 - 3, p[1] - e.ht - 2, p[0] + e.w / 2 + 3, p[1] + 2]; if (!top && used.some(u => r[0] < u[2] && r[2] > u[0] && r[1] < u[3] && r[3] > u[1])) { e.hidden = true; return; } used.push(r); e.style.transform = `translate(${(p[0] - e.w / 2).toFixed(1)}px,${(p[1] - e.ht).toFixed(1)}px)`; }
  // the panel of a resource that was clicked
  panel(i) { const w = this.g.w, q = w.nodes[i], d = NODE[q.k], a = this.kn[i], m = this.crew(i); return `<div class="face res">${icon(RICON[d.r])}</div><div class="t"><h3>${d.n}</h3><div class="bar hp"><s style="--v:${(a / d.a).toFixed(3)}"></s><em>${Math.ceil(a)}/${d.a}</em></div><p>${d.max ? `${icon('pop')}${m} מתוך ${d.max} אזרחים. ${m >= d.max ? 'אין מקום לעוד.' : ''} כשהוא נגמר, העובדים עוברים לשכן הקרוב.` : 'מהעידן התעשייתי בונים עליו קידוח נפט. הכמות מוגבלת.'}</p></div>`; }
}
