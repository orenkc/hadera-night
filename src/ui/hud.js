
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), nis = v => (v < 0 ? '-' : '') + '₪' + (Math.abs(v) % 1 > .049 && Math.abs(v) % 1 < .951 ? Math.abs(v).toFixed(1) : Math.round(Math.abs(v))), mmss = s => { const a = Math.abs(s), t = s < 0 ? Math.floor(a) : Math.ceil(a); return `${s < 0 && t ? '-' : ''}${t / 60 | 0}:${String(t % 60).padStart(2, '0')}`; };
const txt = (id, v) => { const e = $(id); if (e._v !== v) { e._v = v; e.textContent = v; } };
const WHY = { turn: 'פנייה חדה', slide: 'החלקה', brake: 'בלימה חזקה', kerb: 'אבן שפה', crash: 'התרסקות' };
export class Hud {
  constructor(map) {
    this.map = map; this.c = $('map'); this.g = this.c.getContext('2d'); this.k = 0; const S = 2.6, [x0, z0, x1, z1] = map.meta.world; this.S = S; this.x0 = x0; this.z0 = z0; const b = this.base = document.createElement('canvas'); b.width = (x1 - x0) * S; b.height = (z1 - z0) * S; const g = b.getContext('2d'); g.scale(S, S); g.translate(-x0, -z0);
    const fill = (L, c) => { g.fillStyle = c; for (const p of L) { g.beginPath(); for (const r of [p.o, ...p.h]) { for (let i = 0; i < r.length; i += 2) g[i ? 'lineTo' : 'moveTo'](r[i], r[i + 1]); g.closePath(); } g.fill('evenodd'); } }; g.fillStyle = '#0b1020'; g.fillRect(x0, z0, x1 - x0, z1 - z0); fill(map.park, '#10261f'); fill(map.water, '#17456b'); fill(map.buildings.map(q => ({ o: q.p, h: [] })), '#262f49'); fill(map.service, '#39425c'); fill(map.asphalt, '#77819a'); this.segs = map.roads.filter(r => r.n);
    $('padkeys').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => `<button data-k="${k}">${k}</button>`).join(''); this.pops = [];
  }
  street(x, z) { let b = 1e9, n = ''; for (const r of this.segs) { const p = r.p; for (let i = 0; i + 3 < p.length; i += 2) { const dx = p[i + 2] - p[i], dz = p[i + 3] - p[i + 1], t = Math.max(0, Math.min(1, ((x - p[i]) * dx + (z - p[i + 1]) * dz) / (dx * dx + dz * dz || 1))), d = (p[i] + dx * t - x) ** 2 + (p[i + 1] + dz * t - z) ** 2; if (d < b) { b = d; n = r.n; } } } return b < 900 ? n : ''; }
  toast(s) { const e = $('toast'); e.textContent = s; e.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => e.classList.remove('on'), 1800); }
  pop(h, sub = '', cls = '') { const e = document.createElement('div'); e.className = 'pop ' + cls; e.innerHTML = `<span dir="auto">${esc(h)}</span>${sub ? `<small>${esc(sub)}</small>` : ''}`; const P = $('pops'); P.append(e); while (P.children.length > 3) P.firstChild.remove(); setTimeout(() => e.remove(), /big/.test(cls) ? 2800 : 1500); }
  delta(v) { const s = document.createElement('span'); s.textContent = (v > 0 ? '+' : '') + nis(v); if (v < 0) s.className = 'bad'; $('delta').replaceChildren(s); }
  msg({ from, text, code, sys, shop, bad }) { const e = document.createElement('div'); e.className = `msg ${sys ? 'sys' : ''} ${shop ? 'shop' : ''} ${bad ? 'bad' : ''}`; e.innerHTML = `<b>${esc(from)}</b><p>${code ? esc(text).replace(code, `<mark>${code}</mark>`) : esc(text)}</p>`; const C = $('chat'); if (code) for (const m of C.querySelectorAll('mark')) m.style.textDecoration = 'line-through'; C.append(e); e.dataset.code = code || ''; const old = [...C.children].filter(q => !q.classList.contains('out')); if (old.length > 4) old[0].remove(); if (!code) this.fade(e, 6500 + text.length * 45); }
  fade(e, t) { setTimeout(() => { e.classList.add('out'); setTimeout(() => e.remove(), 520); }, t); }
  clearCodes() { for (const e of $('chat').children) if (e.dataset.code) this.fade(e, 1200); }
  keypad(on) { $('pad').hidden = !on; $('pad').className = ''; this.type(''); $('padNote').textContent = 'מקלידים את הקוד שהלקוח שלח'; }
  type(s) { [...$('digits').children].forEach((b, i) => { b.textContent = s[i] || ''; }); $('pad').classList.remove('no'); }
  padSay(cls, t) { const p = $('pad'); p.classList.remove('no', 'ok'); void p.offsetWidth; p.classList.add(cls); $('padNote').textContent = t; }
  flash(k) { const f = $('flash'); f.style.transition = 'none'; f.style.opacity = Math.min(.8, k); void f.offsetWidth; f.style.transition = ''; f.style.opacity = 0; }
  food(e) { const f = $('food'); f.classList.remove('ouch'); void f.offsetWidth; f.classList.add('ouch'); const n = performance.now(); if (e.v > 1.5 || n - (this.fw || 0) > 1600) { this.fw = n; this.pop(e.v > 1.5 ? `האוכל -${Math.round(e.v)}%` : 'האוכל זז', WHY[e.why], e.food < 50 ? 'bad' : 'warn'); } }
  order(o) {
    const E = $('order'); if (!o) { E.hidden = true; return; } E.hidden = false; const off = o.phase === 'offer', carry = !off && o.phase !== 'pickup' && o.phase !== 'wait', late = o.left < 0; E.classList.toggle('late', late);
    txt('oVerb', off ? 'הזמנה חדשה' : o.phase === 'wait' ? 'מחכים למטבח' : carry ? `למסור ל${o.c.n}` : 'לאסוף מ'); txt('oLeft', off ? mmss(o.due) : mmss(o.left)); txt('oWhere', carry ? `${o.door.street} ${o.door.no}` : o.shop.name);
    txt('oItem', off ? `${o.item}. ל${o.door.street} ${o.door.no}, ${Math.round((o.d1 + o.len) / 10) * 10} מ׳` : o.item); txt('oPay', late ? '₪' + o.pay.toFixed(2) : nis(o.base)); txt('oPayNote', off ? 'ועוד טיפ, אם האוכל יגיע שלם' : late ? `מאחרים. היה ${nis(o.base)}` : carry ? 'טיפ לפי מצב האוכל' : '');
    $('offerKeys').hidden = !off; $('offerBar').style.width = off ? o.wait / 15 * 100 + '%' : 0; const F = $('food'); F.hidden = !carry; if (carry) { $('foodBar').style.width = o.food + '%'; txt('foodPct', Math.round(o.food) + '%'); F.classList.toggle('mid', o.food < 80 && o.food >= 50); F.classList.toggle('low', o.food < 50); }
  }
  slip(d, best, record, again) {
    const row = (a, v, c = '', s = '') => `<tr class="${c}"><td>${a}${s ? `<small>${s}</small>` : ''}</td><td dir="ltr">${v}</td></tr>`, st = n => '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));
    $('paper').innerHTML = `<header><h2>תלוש שכר</h2><p>ינשוף משלוחים, חדרה<br>קטנוע 483 · 01:00 עד 05:00</p></header>
<table>${d.log.map(r => row(`${esc(r.shop)} אל ${esc(r.street)} ${r.no}`, r.dead ? '₪0' : r.pay < r.full - .05 ? `<span class="off">${nis(r.full)}</span> ${nis(r.pay)}` : nis(r.pay), '', r.dead ? 'בוטלה באיחור' : `${st(r.stars)} · אוכל ${r.food}% · ${r.late ? `איחור ${mmss(r.late)}` : 'בזמן'}${r.tip ? ` · טיפ ${nis(r.tip)}` : ' · בלי טיפ'}`)).join('') || row('אין משלוחים', '₪0')}</table>
<table>${row('שכר משלוחים', nis(d.base), 'sum', d.late ? `אחרי ${nis(d.late)} שהתאדו באיחורים` : '')}${row('טיפים', nis(d.tips), 'sum', d.log.length ? `דירוג ממוצע ${d.stars.toFixed(1)} מתוך 5` : '')}${row('בונוס כמעט־תאונות', nis(d.bonus), 'sum', d.nears ? `${d.nears} רכבים, רצף שיא ×${d.best}. אנחנו לא ממליצים` : '')}${row('קנסות', d.fined ? nis(-d.fined) : '₪0', 'sum neg', d.fines.map(f => `${esc(f.k)}${f.n > 1 ? ` ×${f.n}` : ''} ${nis(f.v)}`).join(' · ') || 'נקי. חשוד, אבל נקי')}</table>
<div class="net ${d.net < 0 ? 'minus' : ''}"><span>נטו לתשלום</span><b dir="ltr">${nis(d.net)}</b></div><q>${esc(d.verdict)}</q><p class="rec">${record ? 'שיא חדש למשמרת' : `השיא שלכם: <span dir="ltr">${nis(best)}</span>`}</p><button id="again">עוד משמרת</button>`;
    $('slip').hidden = false; $('slip').scrollTop = 0; $('again').onclick = again; $('again').focus({ preventScroll: true });
  }
  update(dt, r, playing, G) {
    if (!playing) return; const km = Math.round(r.speed * 3.6); if (km !== this.km) { this.km = km; txt('kmh', km); $('arc').style.strokeDasharray = `${Math.min(1, km / 70) * 100} 200`; } const m = Math.floor(G.shift.clock); txt('time', `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
    this.shown = this.shown === undefined ? 0 : this.shown + (G.shift.money - this.shown) * Math.min(1, dt * 7); if (Math.abs(G.shift.money - this.shown) < .06) this.shown = G.shift.money; txt('money', nis(this.shown)); this.order(G.shift.o);
    if (this.k++ % 12 === 0) { const n = this.street(r.x, r.z) || 'אקו פארק', s = /פארק|^כיכר/.test(n) ? n : 'רחוב ' + n; txt('streetName', s); }
    if (this.k % 2) return; this.drawMap(r, G);
  }
  drawMap(r, G) {
    const g = this.g, W = this.c.width, z = 1.25, px = this.S * z, C = Math.cos(r.h), Sn = Math.sin(r.h), at = (x, y) => { const a = (x - r.x) * px, b = (y - r.z) * px; return [W / 2 + a * C - b * Sn, W * .6 + a * Sn + b * C]; };
    g.save(); g.clearRect(0, 0, W, W); g.translate(W / 2, W * .6); g.rotate(r.h); g.scale(z, z); g.drawImage(this.base, -(r.x - this.x0) * this.S, -(r.z - this.z0) * this.S); g.restore();
    const t = G.shift.target, drop = G.shift.carrying, colr = drop ? '#6fd0ff' : '#c9f227'; if (t && G.route) { g.lineJoin = g.lineCap = 'round'; for (const [w, c] of [[19, '#0b0f24'], [11, colr]]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(...at(r.x, r.z)); G.route.pts.forEach((p, i) => { if (i || G.route.pts.length === 1) g.lineTo(...at(...p)); }); g.lineTo(...at(t.x, t.z)); g.stroke(); } }
    for (const c of G.traffic.cars) { const p = at(c.x, c.z); if (p[0] < 0 || p[1] < 0 || p[0] > W || p[1] > W) continue; g.fillStyle = '#fff'; g.beginPath(); g.arc(p[0], p[1], 5.5, 0, 7); g.fill(); }
    if (t) { let [x, y] = at(t.x, t.z); const cx = W / 2, cy = W * .6, m = 30, dx = x - cx, dy = y - cy, k = Math.min(1, dx > 0 ? (W - m - cx) / dx : (m - cx) / dx || 1, dy > 0 ? (W - m - cy) / dy : (m - cy) / dy || 1); x = cx + dx * k; y = cy + dy * k; g.fillStyle = colr; g.strokeStyle = '#0b0f24'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 17, 0, 7); g.stroke(); g.fill(); g.fillStyle = '#0b0f24'; g.beginPath(); if (drop) { g.moveTo(x - 9, y); g.lineTo(x, y - 9); g.lineTo(x + 9, y); g.lineTo(x + 6, y); g.lineTo(x + 6, y + 8); g.lineTo(x - 6, y + 8); g.lineTo(x - 6, y); g.fill(); } else { g.rect(x - 7, y - 4, 14, 12); g.fill(); g.lineWidth = 3; g.beginPath(); g.arc(x, y - 4, 4.5, Math.PI, 0); g.stroke(); } }
    g.save(); g.translate(W / 2, W * .6); g.fillStyle = '#fff'; g.strokeStyle = '#0b0f24'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -21); g.lineTo(15, 16); g.lineTo(0, 8); g.lineTo(-15, 16); g.closePath(); g.stroke(); g.fill(); g.restore();
    const N = $('nav'); N.hidden = !t || !G.nav; if (t && G.nav) { N.classList.toggle('drop', drop); $('navA').setAttribute('transform', `rotate(${Math.round(G.nav.a * 57.3)})`); txt('navD', G.nav.d < 1000 ? `${Math.max(5, Math.round(G.nav.d / 5) * 5)} מ׳` : 'מעל ק״מ'); }
  }
}
