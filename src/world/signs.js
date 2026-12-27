// Original fictional businesses. Letters are real extruded / tube geometry cut from open-licensed Hebrew fonts.
import * as THREE from 'three/webgpu';
import opentype from 'opentype.js';
import { Geo } from './geo.js';
import { toGeometry } from './geometry.js';
import { Stream } from './stream.js';
export { SHOPS } from './shops.js';
export async function buildSigns(list, M, lights, scene, range, S = 384) {
  const fonts = Object.fromEntries(await Promise.all(['secular-one', 'suez-one', 'rubik', 'karantina', 'varela-round'].map(async f => [f, opentype.parse(await (await fetch(`./fonts/${f}.ttf`)).arrayBuffer())])));
  M.glowdisc.side = THREE.DoubleSide; const lite = S < 300, uniq = [...new Map(list.filter(s => s.blade && !s.off).map(s => [s.t, s])).values()], cols = 5, rows = Math.max(1, Math.ceil(uniq.length / cols)), bladeM = blades(uniq, M, S, cols, rows);
  const stream = new Stream(scene, 90, range, sub => { const glow = new Geo(), side = new Geo(), disc = new Geo(); for (const s of sub) {
    const font = fonts[s.f], chars = [...s.t].reverse(), U = 1 / font.unitsPerEm; let x = 0; const gl = chars.map(ch => { const g = font.charToGlyph(ch), o = { g, x }; x += g.advanceWidth * U * (s.style === 'neon' ? 1.08 : 1.03); return o; });
    const maxH = s.f === 'karantina' ? .84 : .62, size = Math.min(maxH, s.w / x), W = x * size, R = [s.n[1], -s.n[0]], cap = .62 * size * (s.f === 'karantina' ? .8 : 1);   // R = viewer's right
    const P = (a, b, d) => [s.pos[0] + R[0] * a + s.n[0] * d, s.pos[1] + b, s.pos[2] + R[1] * a + s.n[1] * d], N = (a, b, d) => [R[0] * a + s.n[0] * d, b, R[1] * a + s.n[1] * d];
    const base = new THREE.Color(s.c), hot = k => [base.r * k, base.g * k, base.b * k], inten = s.off ? 0 : s.style === 'neon' ? 17 : 6.5, face = s.off ? [.45, .44, .4] : s.style === 'box' ? [.02, .05, .12] : hot(inten);
    if (s.style === 'box') { const h = .74, w = s.w / 2 + .15; glow.quad([P(-w, -h / 2, .02), P(w, -h / 2, .02), P(w, h / 2, .02), P(-w, h / 2, .02)], N(0, 0, 1), [[0, 0], [1, 0], [1, 1], [0, 1]], [1.9, 2.2, 2.6]); }
    for (const { g, x: gx } of gl) {
      const sp = new THREE.ShapePath(); let any = false; for (const c of g.path.commands) { const X = c.x * U * size, Y = c.y * U * size; if (c.type === 'M') { sp.moveTo(X, Y); any = true; } else if (c.type === 'L') sp.lineTo(X, Y); else if (c.type === 'Q') sp.quadraticCurveTo(c.x1 * U * size, c.y1 * U * size, X, Y); else if (c.type === 'C') sp.bezierCurveTo(c.x1 * U * size, c.y1 * U * size, c.x2 * U * size, c.y2 * U * size, X, Y); }
      if (!any) continue; const ox = gx * size - W / 2, oy = -cap / 2, sh = sp.toShapes(false);
      if (s.style === 'neon') { for (const S of sh) for (const C of [S, ...S.holes]) { let pts = C.getPoints(lite ? 4 : 8); const Q = [], step = lite ? .1 : .05; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], l = a.distanceTo(b), n = Math.max(1, Math.round(l / step)); for (let k = 0; k < n; k++) Q.push(a.clone().lerp(b, k / n)); } const n = Q.length; if (n < 6) continue; const S2 = Q.map((q, i) => new THREE.Vector2().addVectors(Q[(i + n - 1) % n], Q[(i + 1) % n]).multiplyScalar(.25).addScaledVector(q, .5)), r = .019, kk = 5; let pv = null, first = null; for (let i = 0; i <= n; i++) { const a = S2[(i + n - 1) % n], b = S2[(i + 1) % n], p = S2[i % n], t = b.clone().sub(a).normalize(), ring = []; for (let k = 0; k < kk; k++) { const u = k / kk * 6.2832, cs = Math.cos(u) * r, sn = Math.sin(u) * r; ring.push(glow.v(...P(p.x + ox - t.y * cs, p.y + oy + t.x * cs, .07 + sn), ...N(-t.y * Math.cos(u), t.x * Math.cos(u), Math.sin(u)), 0, 0, hot(inten * (.9 + .5 * Math.max(0, Math.sin(u)))))); } if (pv) for (let k = 0; k < kk; k++) { const m = (k + 1) % kk; glow.tri(pv[k], ring[k], ring[m]); glow.tri(pv[k], ring[m], pv[m]); } pv = ring; } } }
      else for (const S of sh) { const e = new THREE.ExtrudeGeometry(S, { depth: .07, bevelEnabled: false, curveSegments: 6 }), p = e.attributes.position, n = e.attributes.normal; for (const gr of e.groups) { const T = gr.materialIndex === 0 ? glow : side; for (let i = gr.start; i < gr.start + gr.count; i += 3) { if (gr.materialIndex === 0 && n.getZ(i) < 0) continue; const id = [0, 1, 2].map(k => T.v(...P(p.getX(i + k) + ox, p.getY(i + k) + oy, p.getZ(i + k) + .03), ...N(n.getX(i + k), n.getY(i + k), n.getZ(i + k)), 0, 0, gr.materialIndex === 0 ? face : s.off ? [.3, .3, .28] : hot(.12))); T.tri(...id); } } }
    }
    if (!s.off) {
      const neon = s.style === 'neon'; 
      if (s.c2 && neon) { const c2 = new THREE.Color(s.c2), k = 7; for (const y of [-.4, .4]) { const w = s.w / 2 + .1, r = .012; for (const a of [0, Math.PI / 2]) { const q = [Math.cos(a) * r, Math.sin(a) * r]; glow.quad([P(-w, y - q[0], .06 - q[1]), P(w, y - q[0], .06 - q[1]), P(w, y + q[0], .06 + q[1]), P(-w, y + q[0], .06 + q[1])], N(0, 0, 1), [[0, 0], [1, 0], [1, 1], [0, 1]], [c2.r * k, c2.g * k, c2.b * k]); } } }
      if (s.blade) { const i = uniq.findIndex(q => q.t === s.t); const a = s.w / 2 + .12, d0 = .25, d1 = 1.15, y0 = .55, y1 = 1.45, th = .07, u0 = (i % cols) / cols, u1 = u0 + 1 / cols, w1 = 1 - (i / cols | 0) / rows, w0 = w1 - 1 / rows; for (const sg of [-1, 1]) { const A = a + sg * th, C = sg > 0 ? [P(A, y0, d1), P(A, y0, d0), P(A, y1, d0), P(A, y1, d1)] : [P(A, y0, d0), P(A, y0, d1), P(A, y1, d1), P(A, y1, d0)]; disc.quad(C, N(sg, 0, 0), [[u0, w0], [u1, w0], [u1, w1], [u0, w1]], [1, 1, 1]); }
      const K = [.03, .03, .03]; side.quad([P(a - th, y0, d1), P(a + th, y0, d1), P(a + th, y1, d1), P(a - th, y1, d1)], N(0, 0, 1), [[0, 0], [1, 0], [1, 1], [0, 1]], K); side.quad([P(a - th, y1, d1), P(a + th, y1, d1), P(a + th, y1, d0), P(a - th, y1, d0)], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], K); side.quad([P(a - th, y0, d0), P(a + th, y0, d0), P(a + th, y0, d1), P(a - th, y0, d1)], [0, -1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], K); for (const y of [.75, 1.25]) side.quad([P(a, y, 0), P(a, y, d0), P(a, y + .04, d0), P(a, y + .04, 0)], N(1, 0, 0), [[0, 0], [1, 0], [1, 1], [0, 1]], K); }
    }
  }
  const o = []; for (const [g, m] of [[glow, M.glowdisc], [side, M.trim], [disc, bladeM]]) if (g.i.length) { const q = new THREE.Mesh(toGeometry(g.raw(true)), m); q.name = 'sign'; q.matrixAutoUpdate = false; o.push(q); } return o; });
  for (const s of list) { stream.put(s.pos[0], s.pos[2], s); if (s.off) continue; const neon = s.style === 'neon'; lights.add({ pos: new THREE.Vector3(s.pos[0] + s.n[0] * 1.1, s.pos[1] - .1, s.pos[2] + s.n[1] * 1.1), color: new THREE.Color(s.style === 'box' ? '#cfe2ff' : s.c), power: neon ? 78 : 40, radius: 22, size: .9, haze: neon ? .55 : .35 }); }
  return stream;
}
/** projecting round lightboxes, one atlas */
function blades(uniq, M, S, cols, rows) {
  const c = document.createElement('canvas'), k = S / 512; c.width = S * cols; c.height = S * rows; const g = c.getContext('2d'); g.direction = 'rtl'; g.textAlign = 'center'; g.scale(k, k);
  uniq.forEach((s, j) => { const i = j % cols, y0 = (j / cols | 0) * 512; g.save(); g.translate(0, y0); { const S = 512;
      g.fillStyle = s.bg; g.fillRect(i * S, 0, S, S); g.save(); g.translate(i * S + S / 2, S / 2); g.strokeStyle = s.c2 || s.c; g.lineWidth = 14; g.beginPath(); g.arc(0, 0, 222, 0, 7); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 200, 0, 7); g.stroke(); g.fillStyle = s.c; let z = 190; do { g.font = `700 ${z}px Rubik`; z -= 6; } while (g.measureText(s.blade).width > 330); g.textBaseline = 'middle'; g.fillText(s.blade, 0, 14); g.restore();
  } g.restore(); });
  return M.decal(new THREE.CanvasTexture(c), { glow: 3.2 });
}
/** Hebrew + English street plates as one atlas */
export function namePlates(signs, M, NAMES, k = 1) {
  const W = 512, H = 184, all = []; for (const s of signs) s[3].slice(0, 2).forEach((n, k) => all.push({ s, n, k })); const u = [...new Set(all.map(a => a.n))], c = document.createElement('canvas'); const C = 8, rows = Math.ceil(u.length / C); c.width = W * C * k; c.height = H * rows * k; const g = c.getContext('2d'); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle';
  u.forEach((n, i) => { const x = (i % C) * W, y = (i / C | 0) * H; g.fillStyle = '#123a86'; g.fillRect(x, y, W, H); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(x + 9, y + 9, W - 18, H - 18); g.fillStyle = '#fff'; g.direction = 'rtl'; let z = 84; do { g.font = `700 ${z}px Heebo`; z -= 4; } while (g.measureText(n).width > W - 60); g.fillText(n, x + W / 2, y + 72); g.direction = 'ltr'; g.font = '500 34px Heebo'; g.fillText(NAMES[n] || '', x + W / 2, y + 144); });
  const G = new Geo(), W1 = [1, 1, 1];
  for (const { s, n, k } of all) { const i = u.indexOf(n), a = -s[2] + k * Math.PI / 2, cx = Math.cos(a), sx = -Math.sin(a), y = 2.7 - k * .4, U0 = (i % C) / C, V1 = 1 - (i / C | 0) / rows, V0 = V1 - 1 / rows; for (const f of [-1, 1]) { const nx = sx * f, nz = -cx * f, o = .013, P = (l, h) => [s[0] + cx * l + nx * o, y + h, s[1] + sx * l + nz * o], A = f > 0 ? [.96, .04] : [.04, .96]; G.quad([P(A[0], -.165), P(A[1], -.165), P(A[1], .165), P(A[0], .165)], [nx, 0, nz], [[U0, V0], [U0 + 1 / C, V0], [U0 + 1 / C, V1], [U0, V1]], W1); } }
  return { mesh: new THREE.Mesh(toGeometry(G.raw(true)), M.decal(new THREE.CanvasTexture(c), { glow: .05 })), all };
}
