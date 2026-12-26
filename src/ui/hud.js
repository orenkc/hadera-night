const $ = id => document.getElementById(id);
export class Hud {
  constructor(map) {
    this.map = map; this.t = 72 * 60 + 20; this.c = $('map'); this.g = this.c.getContext('2d'); this.k = 0; const S = 2.6, [x0, z0, x1, z1] = map.meta.world; this.S = S; this.x0 = x0; this.z0 = z0; const b = this.base = document.createElement('canvas'); b.width = (x1 - x0) * S; b.height = (z1 - z0) * S; const g = b.getContext('2d'); g.scale(S, S); g.translate(-x0, -z0);
    const fill = (L, c) => { g.fillStyle = c; for (const p of L) { g.beginPath(); for (const r of [p.o, ...p.h]) { for (let i = 0; i < r.length; i += 2) g[i ? 'lineTo' : 'moveTo'](r[i], r[i + 1]); g.closePath(); } g.fill('evenodd'); } }; g.fillStyle = '#0b1020'; g.fillRect(x0, z0, x1 - x0, z1 - z0); fill(map.park, '#10261f'); fill(map.water, '#17456b'); fill(map.buildings.map(q => ({ o: q.p, h: [] })), '#262f49'); fill(map.service, '#39425c'); fill(map.asphalt, '#8d97ad'); this.segs = map.roads.filter(r => r.n);
  }
  street(x, z) { let b = 1e9, n = ''; for (const r of this.segs) { const p = r.p; for (let i = 0; i + 3 < p.length; i += 2) { const dx = p[i + 2] - p[i], dz = p[i + 3] - p[i + 1], t = Math.max(0, Math.min(1, ((x - p[i]) * dx + (z - p[i + 1]) * dz) / (dx * dx + dz * dz || 1))), d = (p[i] + dx * t - x) ** 2 + (p[i + 1] + dz * t - z) ** 2; if (d < b) { b = d; n = r.n; } } } return b < 900 ? n : ''; }
  toast(s) { const e = $('toast'); e.textContent = s; e.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => e.classList.remove('on'), 1800); }
  update(dt, r, playing) {
    if (!playing) return; this.t += dt; const m = Math.floor(this.t / 60) % 1440, km = Math.round(Math.abs(r.v) * 3.6); if (km !== this.km) { this.km = km; $('kmh').textContent = km; $('arc').style.strokeDasharray = `${km / 62 * 100} 200`; } if (m !== this.mm) { this.mm = m; $('time').textContent = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; }
    if (this.k++ % 12 === 0) { const n = this.street(r.x, r.z) || 'אקו פארק', s = /פארק/.test(n) ? n : 'רחוב ' + n; if (s !== this.s) { this.s = s; $('streetName').textContent = s; } }
    if (this.k % 2) return; const g = this.g, W = this.c.width, z = 1.35; g.save(); g.clearRect(0, 0, W, W); g.translate(W / 2, W * .6); g.rotate(r.h); g.scale(z, z); g.drawImage(this.base, -(r.x - this.x0) * this.S, -(r.z - this.z0) * this.S); g.restore();
    g.save(); g.translate(W / 2, W * .6); g.fillStyle = '#c9f227'; g.strokeStyle = '#0b0f24'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -20); g.lineTo(14, 15); g.lineTo(0, 7); g.lineTo(-14, 15); g.closePath(); g.stroke(); g.fill(); g.restore(); const a = -Math.PI / 2 + r.h, R = W * .5 - 24; g.fillStyle = '#eef0e6'; g.font = '700 24px Heebo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const nx = W / 2 + Math.cos(a) * R, ny = Math.max(22, Math.min(W - 22, W * .6 + Math.sin(a) * R)); g.fillText('צ', nx, ny);
  }
}
