// Original fictional businesses. Letters are real extruded / tube geometry cut from open-licensed Hebrew fonts.
import * as THREE from 'three/webgpu';
import opentype from 'opentype.js';
import { Geo } from './geo.js';
import { toGeometry } from './geometry.js';
export const SHOPS = [   // k = interior tile (0 pizza, 1 sushi/fish, 2 bakery/café, 3 minimarket)
  { t: 'פיצה ירח מלא', c: '#ff5a2a', c2: '#ffd23a', bg: '#1c0f0b', f: 'secular-one', style: 'neon', k: 0, awn: '#8c1f14', blade: 'פיצה' },
  { t: 'קפה ינשופים', c: '#ffc46b', bg: '#20150c', f: 'suez-one', style: 'letters', k: 2, cafe: 1, awn: '#1f4a3a', blade: 'קפה' },
  { t: 'סושי אחרי חצות', c: '#ff3f78', c2: '#6fe7ff', bg: '#0d1218', f: 'karantina', style: 'neon', k: 1, blade: 'סושי' },
  { t: 'מכולת הלילה', c: '#ffffff', bg: '#0f3f86', f: 'rubik', style: 'box', k: 3, blade: '24' },
  { t: 'שווארמה עד הבוקר', c: '#ffb01f', bg: '#2a0d08', f: 'rubik', style: 'letters', k: 0, awn: '#a35c12' },
  { t: 'המבורגר סיבוב שני', c: '#38ffa0', c2: '#ffe14a', bg: '#0c1512', f: 'secular-one', style: 'neon', k: 0, cafe: 1, blade: 'בורגר' },
  { t: 'מאפיית שלוש ורבע', c: '#ffdf9e', bg: '#3a2413', f: 'suez-one', style: 'letters', k: 2, awn: '#b08a4a' },
  { t: 'פלאפל סהר', c: '#8dff4a', c2: '#ffffff', bg: '#10180c', f: 'varela-round', style: 'neon', k: 0 },
  { t: 'גלידה בגשם', c: '#7fd4ff', c2: '#ff7fd0', bg: '#101420', f: 'varela-round', style: 'neon', k: 2, cafe: 1, blade: 'גלידה' },
  { t: 'מרקים של זהרה', c: '#ff9a4a', bg: '#241510', f: 'suez-one', style: 'letters', k: 2 },
  { t: 'טוסט במגהץ', c: '#ff7a3a', c2: '#fff0c0', bg: '#1a100a', f: 'secular-one', style: 'neon', k: 2, cafe: 1, blade: 'טוסט' },
  { t: 'חומוס השכנים', c: '#ffd98a', bg: '#1d3324', f: 'rubik', style: 'letters', k: 0, awn: '#2c5a3a', blade: 'חומוס' },
  { t: 'סינית של שבת', c: '#ff3a30', c2: '#ffd24a', bg: '#190808', f: 'karantina', style: 'neon', k: 1, blade: 'נודלס' },
  { t: 'פיצוחי הלילה', c: '#ffffff', bg: '#7a1f3a', f: 'rubik', style: 'box', k: 3, blade: '24' },
  { t: 'סביח בסוף העולם', c: '#c08aff', c2: '#8dffcf', bg: '#120c1c', f: 'varela-round', style: 'neon', k: 0, cafe: 1, blade: 'סביח' },
  { t: 'קצפת וחברים', c: '#ffb0d8', bg: '#2a1420', f: 'suez-one', style: 'letters', k: 2, awn: '#a34a78' },
  { t: 'מוקפץ ושקט', c: '#58ffd0', c2: '#ff6a9a', bg: '#08161a', f: 'secular-one', style: 'neon', k: 1 },
  { t: 'שניצל בחלה', c: '#ffc04a', bg: '#26140a', f: 'suez-one', style: 'letters', k: 0, awn: '#8a5a1f', blade: 'שניצל' },
  { t: 'מיץ של אתמול', c: '#a4ff3a', c2: '#ff9a3a', bg: '#0e1808', f: 'varela-round', style: 'neon', k: 3, blade: 'מיץ' },
  { t: 'לחם ומשהו', c: '#ffe6b8', bg: '#33241a', f: 'suez-one', style: 'letters', k: 2, awn: '#6a4a2a' },
];
export async function buildSigns(list, M, lights) {
  const fonts = Object.fromEntries(await Promise.all(['secular-one', 'suez-one', 'rubik', 'karantina', 'varela-round'].map(async f => [f, opentype.parse(await (await fetch(`./fonts/${f}.ttf`)).arrayBuffer())])));
  let glow, side; const root = new THREE.Group(), blades = [];
  const by = new Map(); for (const s of list) { const k = `${Math.floor(s.pos[0] / 90)},${Math.floor(s.pos[2] / 90)}`; (by.get(k) || by.set(k, []).get(k)).push(s); } M.glowdisc.side = THREE.DoubleSide;
  for (const sub of by.values()) { glow = new Geo(); side = new Geo(); for (const s of sub) {
    const font = fonts[s.f], chars = [...s.t].reverse(), U = 1 / font.unitsPerEm; let x = 0; const gl = chars.map(ch => { const g = font.charToGlyph(ch), o = { g, x }; x += g.advanceWidth * U * (s.style === 'neon' ? 1.08 : 1.03); return o; });
    const maxH = s.f === 'karantina' ? .84 : .62, size = Math.min(maxH, s.w / x), W = x * size, R = [s.n[1], -s.n[0]], cap = .62 * size * (s.f === 'karantina' ? .8 : 1);   // R = viewer's right
    const P = (a, b, d) => [s.pos[0] + R[0] * a + s.n[0] * d, s.pos[1] + b, s.pos[2] + R[1] * a + s.n[1] * d], N = (a, b, d) => [R[0] * a + s.n[0] * d, b, R[1] * a + s.n[1] * d];
    const base = new THREE.Color(s.c), hot = k => [base.r * k, base.g * k, base.b * k], inten = s.off ? 0 : s.style === 'neon' ? 17 : 6.5, face = s.off ? [.45, .44, .4] : s.style === 'box' ? [.02, .05, .12] : hot(inten);
    if (s.style === 'box') { const h = .74, w = s.w / 2 + .15; glow.quad([P(-w, -h / 2, .02), P(w, -h / 2, .02), P(w, h / 2, .02), P(-w, h / 2, .02)], N(0, 0, 1), [[0, 0], [1, 0], [1, 1], [0, 1]], [1.9, 2.2, 2.6]); }
    for (const { g, x: gx } of gl) {
      const sp = new THREE.ShapePath(); let any = false; for (const c of g.path.commands) { const X = c.x * U * size, Y = c.y * U * size; if (c.type === 'M') { sp.moveTo(X, Y); any = true; } else if (c.type === 'L') sp.lineTo(X, Y); else if (c.type === 'Q') sp.quadraticCurveTo(c.x1 * U * size, c.y1 * U * size, X, Y); else if (c.type === 'C') sp.bezierCurveTo(c.x1 * U * size, c.y1 * U * size, c.x2 * U * size, c.y2 * U * size, X, Y); }
      if (!any) continue; const ox = gx * size - W / 2, oy = -cap / 2, sh = sp.toShapes(false);
      if (s.style === 'neon') { for (const S of sh) for (const C of [S, ...S.holes]) { let pts = C.getPoints(8); const Q = [], step = .05; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], l = a.distanceTo(b), n = Math.max(1, Math.round(l / step)); for (let k = 0; k < n; k++) Q.push(a.clone().lerp(b, k / n)); } const n = Q.length; if (n < 6) continue; const S2 = Q.map((q, i) => new THREE.Vector2().addVectors(Q[(i + n - 1) % n], Q[(i + 1) % n]).multiplyScalar(.25).addScaledVector(q, .5)), r = .019, kk = 5; let pv = null, first = null; for (let i = 0; i <= n; i++) { const a = S2[(i + n - 1) % n], b = S2[(i + 1) % n], p = S2[i % n], t = b.clone().sub(a).normalize(), ring = []; for (let k = 0; k < kk; k++) { const u = k / kk * 6.2832, cs = Math.cos(u) * r, sn = Math.sin(u) * r; ring.push(glow.v(...P(p.x + ox - t.y * cs, p.y + oy + t.x * cs, .07 + sn), ...N(-t.y * Math.cos(u), t.x * Math.cos(u), Math.sin(u)), 0, 0, hot(inten * (.9 + .5 * Math.max(0, Math.sin(u)))))); } if (pv) for (let k = 0; k < kk; k++) { const m = (k + 1) % kk; glow.tri(pv[k], ring[k], ring[m]); glow.tri(pv[k], ring[m], pv[m]); } pv = ring; } } }
      else for (const S of sh) { const e = new THREE.ExtrudeGeometry(S, { depth: .07, bevelEnabled: false, curveSegments: 6 }), p = e.attributes.position, n = e.attributes.normal; for (const gr of e.groups) { const T = gr.materialIndex === 0 ? glow : side; for (let i = gr.start; i < gr.start + gr.count; i += 3) { if (gr.materialIndex === 0 && n.getZ(i) < 0) continue; const id = [0, 1, 2].map(k => T.v(...P(p.getX(i + k) + ox, p.getY(i + k) + oy, p.getZ(i + k) + .03), ...N(n.getX(i + k), n.getY(i + k), n.getZ(i + k)), 0, 0, gr.materialIndex === 0 ? face : s.off ? [.3, .3, .28] : hot(.12))); T.tri(...id); } } }
    }
    if (!s.off) {
      const neon = s.style === 'neon', col = s.style === 'box' ? new THREE.Color('#cfe2ff') : base; lights.add({ pos: new THREE.Vector3(...P(0, -.1, 1.1)), color: col, power: neon ? 78 : 40, radius: 22, size: .9, haze: neon ? .55 : .35 });
      if (s.c2 && neon) { const c2 = new THREE.Color(s.c2), k = 7; for (const y of [-.4, .4]) { const w = s.w / 2 + .1, r = .012; for (const a of [0, Math.PI / 2]) { const q = [Math.cos(a) * r, Math.sin(a) * r]; glow.quad([P(-w, y - q[0], .06 - q[1]), P(w, y - q[0], .06 - q[1]), P(w, y + q[0], .06 + q[1]), P(-w, y + q[0], .06 + q[1])], N(0, 0, 1), [[0, 0], [1, 0], [1, 1], [0, 1]], [c2.r * k, c2.g * k, c2.b * k]); } } }
      if (s.blade) blades.push({ s, P, N, R });
    }
  }
  if (glow.i.length) root.add(new THREE.Mesh(toGeometry(glow.raw(true)), M.glowdisc)); if (side.i.length) root.add(new THREE.Mesh(toGeometry(side.raw(true)), M.trim)); }
  // projecting lightboxes, readable from down the street
  if (blades.length) {
    const c = document.createElement('canvas'), S = 512, uniq = [...new Map(blades.map(b => [b.s.t, b.s])).values()], n = uniq.length; c.width = S * n; c.height = S; const g = c.getContext('2d'); g.direction = 'rtl'; g.textAlign = 'center'; const face = new Geo(), sh = new Geo();
    uniq.forEach((s, i) => {
      g.fillStyle = s.bg; g.fillRect(i * S, 0, S, S); g.save(); g.translate(i * S + S / 2, S / 2); g.strokeStyle = s.c2 || s.c; g.lineWidth = 14; g.beginPath(); g.arc(0, 0, 222, 0, 7); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 200, 0, 7); g.stroke(); g.fillStyle = s.c; let z = 190; do { g.font = `700 ${z}px Rubik`; z -= 6; } while (g.measureText(s.blade).width > 330); g.textBaseline = 'middle'; g.fillText(s.blade, 0, 14); g.restore();
    });
    blades.forEach(({ s, P, N }) => {
      const i = uniq.findIndex(q => q.t === s.t);
      const a = s.w / 2 + .12, d0 = .25, d1 = 1.15, y0 = .55, y1 = 1.45, th = .07, u0 = i / n, u1 = (i + 1) / n; for (const sg of [-1, 1]) { const A = a + sg * th, C = sg > 0 ? [P(A, y0, d1), P(A, y0, d0), P(A, y1, d0), P(A, y1, d1)] : [P(A, y0, d0), P(A, y0, d1), P(A, y1, d1), P(A, y1, d0)]; face.quad(C, N(sg, 0, 0), [[u0, 0], [u1, 0], [u1, 1], [u0, 1]], [1, 1, 1]); }
      const K = [.03, .03, .03]; sh.quad([P(a - th, y0, d1), P(a + th, y0, d1), P(a + th, y1, d1), P(a - th, y1, d1)], N(0, 0, 1), [[0, 0], [1, 0], [1, 1], [0, 1]], K); sh.quad([P(a - th, y1, d1), P(a + th, y1, d1), P(a + th, y1, d0), P(a - th, y1, d0)], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], K); sh.quad([P(a - th, y0, d0), P(a + th, y0, d0), P(a + th, y0, d1), P(a - th, y0, d1)], [0, -1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], K); for (const y of [.75, 1.25]) sh.quad([P(a, y, 0), P(a, y, d0), P(a, y + .04, d0), P(a, y + .04, 0)], N(1, 0, 0), [[0, 0], [1, 0], [1, 1], [0, 1]], K);
    });
    const t = new THREE.CanvasTexture(c); root.add(new THREE.Mesh(toGeometry(face.raw(true)), M.decal(t, { glow: 3.2 })), new THREE.Mesh(toGeometry(sh.raw(true)), M.trim));
  }
  return root;
}
/** Hebrew + English street plates as one atlas */
export function namePlates(signs, M, NAMES) {
  const W = 512, H = 184, all = []; for (const s of signs) s[3].slice(0, 2).forEach((n, k) => all.push({ s, n, k })); const u = [...new Set(all.map(a => a.n))], c = document.createElement('canvas'); c.width = W * 2; c.height = H * Math.ceil(u.length / 2); const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle';
  u.forEach((n, i) => { const x = (i % 2) * W, y = (i >> 1) * H; g.fillStyle = '#123a86'; g.fillRect(x, y, W, H); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(x + 9, y + 9, W - 18, H - 18); g.fillStyle = '#fff'; g.direction = 'rtl'; let z = 84; do { g.font = `700 ${z}px Heebo`; z -= 4; } while (g.measureText(n).width > W - 60); g.fillText(n, x + W / 2, y + 72); g.direction = 'ltr'; g.font = '500 34px Heebo'; g.fillText(NAMES[n] || '', x + W / 2, y + 144); });
  const G = new Geo(), rows = Math.ceil(u.length / 2), W1 = [1, 1, 1];
  for (const { s, n, k } of all) { const i = u.indexOf(n), a = -s[2] + k * Math.PI / 2, cx = Math.cos(a), sx = -Math.sin(a), y = 2.7 - k * .4, U0 = (i % 2) / 2, V1 = 1 - (i >> 1) / rows, V0 = V1 - 1 / rows; for (const f of [-1, 1]) { const nx = sx * f, nz = -cx * f, o = .013, P = (l, h) => [s[0] + cx * l + nx * o, y + h, s[1] + sx * l + nz * o], A = f > 0 ? [.96, .04] : [.04, .96]; G.quad([P(A[0], -.165), P(A[1], -.165), P(A[1], .165), P(A[0], .165)], [nx, 0, nz], [[U0, V0], [U0 + .5, V0], [U0 + .5, V1], [U0, V1]], W1); } }
  return { mesh: new THREE.Mesh(toGeometry(G.raw(true)), M.decal(new THREE.CanvasTexture(c), { glow: .05 })), all };
}
