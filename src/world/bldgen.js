// Bauhaus-inspired facades generated on real OSM footprints. Heights are OSM's where it has them.
// Pure arrays, no scene objects: the light version of the whole city is built once on the main thread, the full version
// block by block in a worker. Both walk the same random sequence, so a window that is lit from afar is lit up close.
import Earcut from 'three/src/extras/lib/earcut.js';
import { Geo, rng, hashStr } from './geo.js';
const lin = h => { if (h[0] !== '#') h = '#888888'; return [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); }, mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
const WALLS = ['#f1ede3', '#ece4d2', '#e6e2da', '#efe3c6', '#e3d6c2', '#dfe0dc', '#e9d9c8'].map(lin);
const PASTEL = ['#f2dfc4', '#f3e6c2', '#efd6c4', '#f3ead8', '#dbe5e8', '#e0e5d2', '#edcdb6', '#f4efe2', '#ecd8cc'].map(lin);
const TRIM = ['#2a2623', '#4a4d50', '#d9d6cf', '#3a2b20'].map(lin), SHUT = ['#d8d2c4', '#bfb8a8', '#8f8a80', '#c9c4ba', '#6d5a48'].map(lin);
export const CHUNK = 130, key = b => { let x = 0, z = 0; for (let i = 0; i < b.p.length; i += 2) { x += b.p[i]; z += b.p[i + 1]; } return `${Math.floor(x / b.p.length * 2 / CHUNK)},${Math.floor(z / b.p.length * 2 / CHUNK)}`; };

/** outline, orientation and height without building anything */
export function shape(b) { const pts = []; for (let i = 0; i < b.p.length; i += 2) pts.push([b.p[i], b.p[i + 1]]); let A = 0; for (let i = 0; i < pts.length; i++) { const [x, z] = pts[i], [X, Z] = pts[(i + 1) % pts.length]; A += x * Z - X * z; } if (A < 0) pts.reverse(); b.pts = pts; const F = b.f, tower = F >= 12; b.H = .14 + (b.s ? 4.1 : F <= 2 ? 3.1 : 3.5) + (F - 1) * (tower ? 3.4 : 3.1); return b; }
/** silhouettes for the horizon: every building as a slightly shrunken block with windows drawn by the shader (uv = metres, colour = wall) */
export function silhouettes(buildings, cell = 420) {
  const M = new Map(); for (const b of buildings) { const k = `${Math.floor(b.pts[0][0] / cell)},${Math.floor(b.pts[0][1] / cell)}`, g = M.get(k) || M.set(k, new Geo()).get(k), s = hashStr(b.id) % 997 / 997, H = b.H + (b.f <= 2 ? .8 : .5), c = [.3 + s * .12, .28 + s * .1, .24 + s * .1], n = b.pts.length; let u = Math.floor(s * 900) * 3.5; const I = b.pts.map((p, i) => { const a = b.pts[(i + n - 1) % n], q = b.pts[(i + 1) % n], L0 = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, L1 = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n0 = [(p[1] - a[1]) / L0, -(p[0] - a[0]) / L0], n1 = [(q[1] - p[1]) / L1, -(q[0] - p[0]) / L1]; return [p[0] - (n0[0] + n1[0]) * .35, p[1] - (n0[1] + n1[1]) * .35]; });
    I.forEach((p, i) => { const q = I[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < .3) return; const N = [(q[1] - p[1]) / L, 0, -(q[0] - p[0]) / L]; g.quad([[q[0], 0, q[1]], [p[0], 0, p[1]], [p[0], H, p[1]], [q[0], H, q[1]]], N, [[u, 0], [u + L, 0], [u + L, H], [u, H]], c); u += Math.ceil(L / 3.5) * 3.5; });
    const e = Earcut.triangulate ? Earcut.triangulate(I.flat(), null, 2) : Earcut(I.flat(), null, 2), id = I.map(p => g.v(p[0], H, p[1], 0, 1, 0, 0, -9, c)); for (let i = 0; i < e.length; i += 3) { const [a, b2, d] = [I[e[i]], I[e[i + 1]], I[e[i + 2]]]; (b2[0] - a[0]) * (d[1] - a[1]) - (b2[1] - a[1]) * (d[0] - a[0]) > 0 ? g.tri(id[e[i]], id[e[i + 2]], id[e[i + 1]]) : g.tri(id[e[i]], id[e[i + 1]], id[e[i + 2]]); } }
  return [...M.values()].map(g => g.raw());
}
/** hi = full detail. roadsNear null: reuse what an earlier light pass stored on the buildings (b.si, b.es) */
export function generate(buildings, roadsNear, shopNames, hi) {
  const chunks = new Map(), out = { ac: [], boiler: [], planter: [], cafe: [], signs: [], doorLights: [], meshes: [] };
  const mats = ['plaster', 'stone', 'glass', 'trim', 'shutter', 'roll', 'roof', 'glowdisc'];
  const chunk = k => { if (!chunks.has(k)) { const o = { k }; for (const m of mats) o[m] = new Geo(m === 'glass' ? 'room' : null); chunks.set(k, o); } return chunks.get(k); };
  let shopI = 0;
  const D0 = b => Math.hypot(b.p[0] + 216, b.p[1] - 50), ordered = roadsNear ? [...buildings].sort((a, b) => b.s - a.s || D0(a) - D0(b)) : buildings;
  for (const b of ordered) {
    if (roadsNear) { b.si = shopI; b.es = []; } else shopI = b.si;
    const R = rng(hashStr(b.id)), pts = []; for (let i = 0; i < b.p.length; i += 2) pts.push([b.p[i], b.p[i + 1]]);
    let A = 0; for (let i = 0; i < pts.length; i++) { const [x, z] = pts[i], [X, Z] = pts[(i + 1) % pts.length]; A += x * Z - X * z; } if (A < 0) pts.reverse();   // outward normal = (dz,-dx)
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cz = pts.reduce((s, p) => s + p[1], 0) / pts.length, G = chunk(key(b));
    const F = b.f, tower = F >= 12, fh = tower ? 3.4 : 3.1, y0 = .14, gh = b.s ? 4.1 : F <= 2 ? 3.1 : 3.5, H = y0 + gh + (F - 1) * fh;
    const w0 = R.pick(tower ? WALLS.slice(0, 3) : WALLS), hv = hashStr(b.id + 'w') % 100, wall = F <= 3 && !b.s ? hv < 62 ? PASTEL[hv % PASTEL.length] : w0 : hv < 16 && !tower ? PASTEL[hv % 4] : w0, trim = R.pick(TRIM), shut = R.pick(SHUT), balc = tower ? 'solid' : R.pick(['solid', 'solid', 'rail', 'mixed']), eyebrow = R() < .7, br = R.pick([.75, .75, .5]), litP = b.l === 2 ? .36 : .5, back = b.l === 2;
    const parC = R() < .3 ? mul(wall, .86) : wall;
    // edges, plus which one faces the street
    const E = pts.map((p, i) => { const q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), t = [dx / L, dz / L], n = [t[1], -t[0]], mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2; return { p, L, t, n, street: roadsNear ? (b.es[i] = L > 5 ? Math.round(roadsNear(mx, mz, n) * 1e3) / 1e3 : 0) : b.es[i] }; });
    const best = E.reduce((a, e) => e.street * Math.min(e.L, 22) > a.street * Math.min(a.L, 22) ? e : a, E[0]);
    E.forEach((e, ei) => {
      if (e.L < .05) return;
      const { p, t, n, L } = e, N3 = [n[0], 0, n[1]];
      // facade space: s along edge (seen from outside, right-to-left -> we flip so that s grows to the viewer's right), y up, d outward
      const T = [-t[0], -t[1]], O = [p[0] + t[0] * L, p[1] + t[1] * L];
      const W = (s, y, d = 0) => [O[0] + T[0] * s + n[0] * d, y, O[1] + T[1] * s + n[1] * d], N = (a, y, d) => [T[0] * a + n[0] * d, y, T[1] * a + n[1] * d];
      const face = (g, s0, s1, a0, a1, d, col, extra, uv0) => g.quad([W(s0, a0, d), W(s1, a0, d), W(s1, a1, d), W(s0, a1, d)], N3, uv0 || [[s0, a0], [s1, a0], [s1, a1], [s0, a1]], col, extra);
      const boxf = (g, s0, s1, a0, a1, d0, d1, col) => { // box protruding from d0 to d1 (no back)
        if (!hi && (s1 - s0) * (a1 - a0) < .5) return; face(g, s0, s1, a0, a1, d1, col); if (!hi) return; const c2 = mul(col, .92);
        g.quad([W(s0, a1, d1), W(s1, a1, d1), W(s1, a1, d0), W(s0, a1, d0)], [0, 1, 0], [[s0, d1], [s1, d1], [s1, d0], [s0, d0]], col); g.quad([W(s0, a0, d0), W(s1, a0, d0), W(s1, a0, d1), W(s0, a0, d1)], [0, -1, 0], [[s0, d0], [s1, d0], [s1, d1], [s0, d1]], mul(col, .7));
        g.quad([W(s0, a0, d0), W(s0, a0, d1), W(s0, a1, d1), W(s0, a1, d0)], N(-1, 0, 0), [[d0, a0], [d1, a0], [d1, a1], [d0, a1]], c2); g.quad([W(s1, a0, d1), W(s1, a0, d0), W(s1, a1, d0), W(s1, a1, d1)], N(1, 0, 0), [[d1, a0], [d0, a0], [d0, a1], [d1, a1]], c2); };
      const P = G.plaster;
      const holeWall = (g, s0, s1, a0, a1, h0, h1, b0, b1, dep, col, aoTop = 1) => {
        const ct = mul(col, aoTop), grad = [col, col, ct, ct]; if (!hi) { face(g, s0, s1, a0, a1, 0, grad); return; }
        if (h0 > s0) face(g, s0, h0, a0, a1, 0, grad); if (h1 < s1) face(g, h1, s1, a0, a1, 0, grad); if (b0 > a0) face(g, h0, h1, a0, b0, 0, col); if (b1 < a1) face(g, h0, h1, b1, a1, 0, grad);
        if (!dep) return; const r = mul(col, .62), q = mul(col, .8);
        g.quad([W(h0, b0, 0), W(h0, b0, -dep), W(h0, b1, -dep), W(h0, b1, 0)], N(1, 0, 0), [[0, b0], [dep, b0], [dep, b1], [0, b1]], [q, r, r, q]); g.quad([W(h1, b0, -dep), W(h1, b0, 0), W(h1, b1, 0), W(h1, b1, -dep)], N(-1, 0, 0), [[dep, b0], [0, b0], [0, b1], [dep, b1]], [r, q, q, r]);
        g.quad([W(h0, b1, -dep), W(h1, b1, -dep), W(h1, b1, 0), W(h0, b1, 0)], [0, -1, 0], [[h0, 0], [h1, 0], [h1, dep], [h0, dep]], r); g.quad([W(h0, b0, 0), W(h1, b0, 0), W(h1, b0, -dep), W(h0, b0, -dep)], [0, 1, 0], [[h0, 0], [h1, 0], [h1, dep], [h0, dep]], q);
      };
      const room = (s0, s1, floorY, rh, seed, kind) => ({ e: [s1 - s0, rh, seed, kind], uv: (a, y) => [a - s0, y - floorY] });
      const pane = (h0, h1, b0, b1, d, rm) => face(G.glass, h0, h1, b0, b1, hi ? d : Math.max(d, d < -1 ? d : .03), [1, 1, 1], rm.e, [rm.uv(h0, b0), rm.uv(h1, b0), rm.uv(h1, b1), rm.uv(h0, b1)]);
      const frame = (h0, h1, b0, b1, d, mull, w = .055) => { if (!hi) return; const g = G.trim, c = trim; { boxf(g, h0, h1, b0, b0 + w, d - .04, d, c); boxf(g, h0, h1, b1 - w, b1, d - .04, d, c); boxf(g, h0, h0 + w, b0 + w, b1 - w, d - .04, d, c); boxf(g, h1 - w, h1, b0 + w, b1 - w, d - .04, d, c); }
        for (let k = 1; k < mull; k++) { const s = h0 + (h1 - h0) * k / mull; face(g, s - w * .6, s + w * .6, b0, b1, d + .005, c); } };
      const win = (s0, s1, a0, fh_, ww, wh, sill, o = {}) => {
        const c = (s0 + s1) / 2, h0 = c - ww / 2, h1 = c + ww / 2, b0 = a0 + sill, b1 = b0 + wh; holeWall(P, s0, s1, a0, a0 + fh_, h0, h1, b0, b1, .2, wall, o.ao ?? 1);
        const lit = R() < (o.lit ?? litP); pane(h0, h1, b0, b1, -.15, room(s0, s1, a0, fh_ - .25, R(), lit ? 1 : 0)); frame(h0, h1, b0, b1, -.12, ww > 2 ? 3 : 2);
        const u = R(), cov = o.noShut ? 0 : u < .33 ? .1 : u < .5 ? 1 : u < .8 ? R.range(.2, .75) : 0;
        if (cov > 0) { const bs = b1 - wh * cov; face(G.shutter, h0 + .02, h1 - .02, bs, b1, hi ? -.075 : .05, shut); boxf(G.trim, h0 + .02, h1 - .02, bs - .05, bs, -.1, -.06, mul(shut, .7)); }
        boxf(P, h0 - .08, h1 + .08, b0 - .06, b0, 0, .09, mul(wall, .95)); return { h0, h1, b0, b1 };
      };
      if (back) { // backdrop: flat shell + glass
        face(P, 0, L, y0 - .2, H + .9, 0, wall); const nb = Math.max(1, Math.round((L - 1) / 3.6)), bw = L / nb; if (L > 2.5) for (let f = 0; f < F; f++) for (let k = 0; k < nb; k++) { const a = y0 + (f ? gh + (f - 1) * fh : 0), s = k * bw; const wide = (k + ei) % 3 === 1; pane(s + bw * (wide ? .08 : .25), s + bw * (wide ? .92 : .75), a + (wide ? .3 : 1), a + 2.4, .03, room(s, s + bw, a, fh, R(), R() < litP ? 1 : 0)); if (wide && f) boxf(P, s, s + bw, a - .2, a + .8, 0, .9, mul(wall, .95)); } return; }
      const mg = L > 5 ? .35 : 0, nb = L < 2.4 ? 0 : Math.max(1, Math.round((L - 2 * mg) / 3.55)), bw = nb ? (L - 2 * mg) / nb : 0;
      const isMain = e === best && b.l === 0, shops = b.s && (e === best || (e.street > .62 && L > 8)), stair = nb >= 3 && e.street > .2 && !tower ? Math.floor(nb / 2 + (R() < .5 ? 0 : -1)) : tower && nb >= 4 && ei % 2 ? 1 : -1;
      // bay plan: balconies span pairs of bays
      const plan = Array(nb).fill('w'); if (nb >= 3 && F > 2) { let k = R() < .5 ? 0 : 1; while (k < nb - 1) { if (k !== stair && k + 1 !== stair) { plan[k] = 'B'; plan[k + 1] = 'b'; k += R() < .45 ? 2 : 3; } else k++; } } else if (nb === 2 && F > 2) { plan[0] = 'B'; plan[1] = 'b'; } if (stair >= 0 && nb > 2) { if (plan[stair] === 'B') plan[stair + 1] = 'w'; if (plan[stair] === 'b') plan[stair - 1] = 'w'; plan[stair] = 's'; }
      const sizes = plan.map(() => R() < .3 ? [1.0, .9, 1.35] : R() < .55 ? [1.75, 1.3, .95] : [2.3, 1.35, .9]);
      if (!nb) { face(P, 0, L, y0 - .15, H + .95, 0, wall); return; }
      // ---- ground floor
      const y1 = y0 + gh;
      if (mg) { face(P, 0, mg, y0 - .15, H + .95, 0, wall); face(P, L - mg, L, y0 - .15, H + .95, 0, wall); }
      if (shops && nb >= 2) {
        let k = 0; while (k < nb) {
          const rem = nb - k, w = rem <= 3 ? rem : R() < .5 ? 2 : 3, s0 = mg + k * bw, s1 = s0 + w * bw, name = shopNames[shopI % shopNames.length], open = name && (shopI < 14 ? shopI % 5 !== 4 : R() < .5), facing = e.street; shopI++;
          holeWall(G.stone, s0, s1, y0 - .15, y1, s0 + .22, s1 - .22, y0 + .02, y0 + 2.95, .45, mul(wall, .8));
          const kind = open ? 2 + (name.k ?? 3) : 1, rm = room(s0, s1, y0, 3.3, R(), kind), h0 = s0 + .22, h1 = s1 - .22;
          if (open) { boxf(G.trim, h0, h1, y0 + .02, y0 + .4, -.42, -.3, mul(trim, .8)); pane(h0, h1, y0 + .4, y0 + 2.95, -.36, rm); frame(h0, h1, y0 + .4, y0 + 2.95, -.3, Math.round((h1 - h0) / 1.5), .07); const dc = h0 + (h1 - h0) / Math.round((h1 - h0) / 1.5) * (1 + (R() < .5)); boxf(G.trim, dc - .62, dc - .57, y0 + 1.0, y0 + 1.5, -.3, -.24, [.6, .6, .58]); out.shopFronts ??= []; const m = W((s0 + s1) / 2, 0, .6); out.doorLights.push({ x: m[0], y: y0 + 2.5, z: m[2], n, w: s1 - s0, k: kind }); }
          else { face(G.roll, h0, h1, y0 + .02, y0 + 2.95, -.2, R.pick([[.42, .42, .4], [.16, .22, .26], [.34, .3, .26], [.1, .2, .16]])); boxf(G.trim, h0, h1, y0 + .02, y0 + .1, -.2, -.15, [.2, .2, .2]); }
          boxf(G.trim, s0 + .08, s1 - .08, y0 + 3.05, y0 + 3.9, 0, .16, open ? lin(name.bg) : mul(lin('#4b4a47'), R.range(.5, 1)));
          if (open) { const m = W((s0 + s1) / 2, y0 + 3.47, .17); out.signs.push({ ...name, pos: m, n, w: s1 - s0 - .5, y: y0 + 3.47 }); if (name.cafe) for (let c = 0; c < 2; c++) { const q = W(s0 + (s1 - s0) * (.28 + .44 * c), y0, 2 + R()); out.cafe.push([q[0], y0, q[2], R() * 6.28]); } }
          else if (R() < .5) { const m = W((s0 + s1) / 2, y0 + 3.47, .17); out.signs.push({ t: R.pick(['להשכרה', 'מספרה', 'תיווך', 'אופטיקה', 'טבע ונוי']), pos: m, n, w: (s1 - s0) * .6, off: 1, style: 'letters', c: '#d8d4c8', f: 'rubik', y: y0 + 3.47 }); }
          if (open && name.awn) { const a0 = y0 + 3.0, d1 = 1.5, C = lin(name.awn), st = Math.round((s1 - s0) / .42); for (let i = 0; i < st; i++) { const a = s0 + .1 + (s1 - s0 - .2) * i / st, z = s0 + .1 + (s1 - s0 - .2) * (i + 1) / st, c = i % 2 ? C : [.72, .7, .64], nn = N(0, .92, .38); G.trim.quad([W(a, a0 - .5, d1), W(z, a0 - .5, d1), W(z, a0, .1), W(a, a0, .1)], nn, [[0, 0], [1, 0], [1, 1], [0, 1]], c); G.trim.quad([W(a, a0 - .74, d1), W(z, a0 - .74, d1), W(z, a0 - .5, d1), W(a, a0 - .5, d1)], N3, [[0, 0], [1, 0], [1, 1], [0, 1]], c); } }
          if (R() < .5) { const q = W(s0 + .1, y0, .45); out.planter.push([q[0], y0, q[2], Math.atan2(-T[1], T[0])]); }
          k += w;
        }
      } else if (e.street > .3 && nb >= 3 && F > 2) { // pilotis
        const dp = 2.6, cH = y1 - .35, dark = mul(wall, .62), sA = mg, sB = L - mg; face(P, sA, sB, cH, y1, 0, wall);
        P.quad([W(sA, cH, -dp), W(sB, cH, -dp), W(sB, cH, 0), W(sA, cH, 0)], [0, -1, 0], [[sA, 0], [sB, 0], [sB, dp], [sA, dp]], mul(wall, .8));
        P.quad([W(sA, y0, 0), W(sA, y0, -dp), W(sA, cH, -dp), W(sA, cH, 0)], N(1, 0, 0), [[0, y0], [dp, y0], [dp, cH], [0, cH]], dark); P.quad([W(sB, y0, -dp), W(sB, y0, 0), W(sB, cH, 0), W(sB, cH, -dp)], N(-1, 0, 0), [[dp, y0], [0, y0], [0, cH], [dp, cH]], dark); G.roof.quad([W(sA, y0 + .01, 0), W(sB, y0 + .01, 0), W(sB, y0 + .01, -dp), W(sA, y0 + .01, -dp)], [0, 1, 0], [[sA, 0], [sB, 0], [sB, dp], [sA, dp]], [.6, .6, .6]);
        const door = Math.floor(nb / 2);
        for (let k = 0; k < nb; k++) { const s0 = mg + k * bw, s1 = s0 + bw, c = s0 + bw / 2, lob = k === door; const f2 = (a, z, l, h, dd, col) => face(G.stone, a, z, l, h, -dp + dd, col);
          if (lob) { pane(s0 + .1, s1 - .1, y0 + .05, cH - .3, -dp + .06, room(s0, s1, y0, cH - y0, R(), 1)); frame(s0 + .1, s1 - .1, y0 + .05, cH - .3, -dp + .1, 3, .06); f2(s0, s0 + .1, y0, cH, 0, dark); f2(s1 - .1, s1, y0, cH, 0, dark); f2(s0, s1, cH - .3, cH, 0, dark); } else f2(s0, s1, y0, cH, 0, dark);
          if (k % 2 === 0) { const q = hi ? 12 : 4; for (let i = 0; i < q; i++) { const a = i / q * 6.2832, z = (i + 1) / q * 6.2832, r = .21, g = P, v = (u, y) => g.v(...W(s0 + .5 + Math.cos(u) * r, y, -.4 + Math.sin(u) * r), ...N(Math.cos(u), 0, Math.sin(u)), u * r, y, y < 1 ? mul(wall, .75) : wall); const A_ = v(a, y0), B_ = v(z, y0), C_ = v(z, cH), D_ = v(a, cH); g.tri(A_, D_, C_); g.tri(A_, C_, B_); } }
          if (k % 2) { const g = G.glowdisc, r = .16; g.quad([W(c - r, cH - .015, -1.4 - r), W(c + r, cH - .015, -1.4 - r), W(c + r, cH - .015, -1.4 + r), W(c - r, cH - .015, -1.4 + r)], [0, -1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], [7, 5.2, 3.2]); if (k % 4 === 1) { const m = W(c, 0, -1.3); out.doorLights.push({ x: m[0], y: cH - .25, z: m[2], n, k: 1, w: 3, weak: 1 }); } } }
      } else for (let k = 0; k < nb; k++) win(mg + k * bw, mg + (k + 1) * bw, y0 - .15, gh + .15, Math.min(sizes[k][0], bw - .7), 1.3, 1.25, { lit: .3 });
      // ---- upper floors
      for (let f = 1; f < F; f++) {
        const a = y0 + gh + (f - 1) * fh;
        for (let k = 0; k < nb; k++) {
          const s0 = mg + k * bw, s1 = s0 + bw, ty = plan[k];
          if (ty === 's') { // stairwell "thermometer"
            const c = (s0 + s1) / 2, h0 = c - .55, h1 = c + .55; holeWall(P, s0, s1, a, a + fh, h0, h1, a + .12, a + fh - .12, .22, wall); pane(h0, h1, a + .12, a + fh - .12, -.18, room(h0 - .6, h1 + .6, a, fh, .41, 1)); for (let q = 0; q < 4; q++) { const y = a + .12 + (fh - .24) * q / 4; boxf(G.trim, h0, h1, y, y + .06, -.18, -.1, trim); } boxf(G.trim, c - .03, c + .03, a + .12, a + fh - .12, -.18, -.1, trim);
            if (hi) { boxf(P, h0 - .22, h0 - .08, a, a + fh, 0, .16, wall); boxf(P, h1 + .08, h1 + .22, a, a + fh, 0, .16, wall); }
          } else if (ty === 'B') { balcony(s0 + .08, s1 + bw - .08, a, f, k); }
          else if (ty === 'b') { continue; }
          else {
            const [ww, wh, sl] = sizes[k], q = win(s0, s1, a, fh, Math.min(ww, bw - .5), wh, sl, { ao: eyebrow ? .8 : .95 });
            if (eyebrow && ww > 1.1) boxf(P, q.h0 - .3, q.h1 + .3, q.b1 + .16, q.b1 + .27, 0, .48, mul(wall, .97));
            if (R() < (tower ? .22 : .42)) { const left = R() < .5, x = left ? q.h0 - .1 : q.h1 - .5, m = W(Math.min(s1 - .55, Math.max(s0 + .55, x + .3)), a + .36, .01); out.ac.push([m[0], m[1], m[2], Math.atan2(n[0], n[1])]); }
          }
        }
      }
      function balcony(s0, s1, a, f, k) {
        const D = e.street > .3 ? 1.55 : 1.25, r = Math.min(br, D - .12), solid = balc === 'solid' || (balc === 'mixed' && f % 2), w = s1 - s0, sm = (s0 + s1) / 2;
        // back wall: wide sliding door in one bay, window in the other
        const dw = Math.min(2.7, bw - .5), c1 = s0 - .08 + bw / 2, c2 = c1 + bw; const E0 = s0 - .08, Em = E0 + bw, E1 = Em + bw;
        holeWall(P, E0, Em, a, a + fh, c1 - dw / 2, c1 + dw / 2, a + .05, a + 2.3, .2, mul(wall, .86), .55); const lit = R() < litP + .1, sd = R(); pane(c1 - dw / 2, c1 + dw / 2, a + .05, a + 2.3, -.15, room(E0, Em, a, fh - .25, sd, lit ? 1 : 0)); frame(c1 - dw / 2, c1 + dw / 2, a + .05, a + 2.3, -.12, 2);
        if (R() < .35) { const v = R.range(.3, 1); face(G.shutter, c1 - dw / 2, c1 + dw / 2, a + 2.3 - 2.25 * v, a + 2.3, hi ? -.075 : .05, shut); }
        win(Em, E1, a, fh, Math.min(1.7, bw - .7), 1.25, .98, { ao: .55 });
        if (lit && R() < .4) { const g = G.glowdisc, q = .11; g.quad([W(c1 - q, a + fh - .2, .8 - q), W(c1 + q, a + fh - .2, .8 - q), W(c1 + q, a + fh - .2, .8 + q), W(c1 - q, a + fh - .2, .8 + q)], [0, -1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], [6, 4.4, 2.6]); }
        // outline with rounded corners: (s, d, ns, nd)
        const Q = [[s0, 0, -1, 0], [s0, D - r, -1, 0]], seg = hi ? 7 : 2; for (let i = 1; i <= seg; i++) { const u = i / seg * Math.PI / 2; Q.push([s0 + r - Math.cos(u) * r, D - r + Math.sin(u) * r, -Math.cos(u), Math.sin(u)]); } for (let i = 0; i <= seg; i++) { const u = i / seg * Math.PI / 2; Q.push([s1 - r + Math.sin(u) * r, D - r + Math.cos(u) * r, Math.sin(u), Math.cos(u)]); } Q.push([s1, 0, 1, 0]);
        const strip = (g, lo, hi, off, flip, col, colLo = col) => { let u = 0, pv = null; for (let i = 0; i < Q.length; i++) { const [s, d, x, y] = Q[i]; if (i) u += Math.hypot(s - Q[i - 1][0], d - Q[i - 1][1]); const S = s + x * off, Dd = Math.max(0, d + y * off), nn = N(x * (flip ? -1 : 1), 0, y * (flip ? -1 : 1)), a_ = g.v(...W(S, lo, Dd), ...nn, u, lo, colLo), b_ = g.v(...W(S, hi, Dd), ...nn, u, hi, col); if (pv) flip ? (g.tri(pv[0], pv[1], b_), g.tri(pv[0], b_, a_)) : (g.tri(pv[0], a_, b_), g.tri(pv[0], b_, pv[1])); pv = [a_, b_]; } };
        const cap = (g, y, up, col, off = 0) => { const c = g.v(...W(sm, y, D * .4), 0, up ? 1 : -1, 0, sm, D * .4, col), id = Q.map(([s, d, x, yy]) => g.v(...W(s + x * off, y, d + yy * off), 0, up ? 1 : -1, 0, s, d, col)); for (let i = 1; i < id.length; i++) up ? g.tri(c, id[i - 1], id[i]) : g.tri(c, id[i], id[i - 1]); up ? g.tri(c, id.at(-1), id[0]) : g.tri(c, id[0], id.at(-1)); };
        const p1 = R(), p2 = R(), tail = () => { if (p1 < .22 && f < 7) { const m = W(s0 + r + .5, a, D - .45); out.planter.push([m[0], a, m[2], Math.atan2(-T[1], T[0])]); } if (p2 < .4) { const m = W(E1 - .75, a + .42, .01); out.ac.push([m[0], m[1], m[2], Math.atan2(n[0], n[1])]); } };
        const sl = .2; cap(P, a - sl, false, mul(wall, .82)); cap(P, a, true, mul(wall, .7));
        if (solid) { const top = a + (f % 3 === 0 && !tower ? .82 : .9); strip(P, a - sl, top, 0, false, parC, mul(parC, .93)); if (!hi) return void tail(); strip(P, a, top, -.13, true, mul(parC, .75)); let pv = null; for (const [s, d, x, y] of Q) { const A_ = P.v(...W(s, top, d), 0, 1, 0, s, d, parC), B_ = P.v(...W(s - x * .13, top, Math.max(0, d - y * .13)), 0, 1, 0, s, d + .13, parC); if (pv) { P.tri(pv[0], A_, B_); P.tri(pv[0], B_, pv[1]); } pv = [A_, B_]; } { strip(G.trim, top + .1, top + .14, -.05, false, trim); strip(G.trim, top + .1, top + .14, -.09, true, trim); } }
        else { strip(P, a - sl, a + .06, 0, false, parC); for (let q = 0; q < (hi ? 7 : 2); q++) { const y = a + .16 + q * (hi ? .13 : .42); strip(G.trim, y, y + .028, -.05, false, trim); } strip(G.trim, a + 1.02, a + 1.07, -.03, false, trim); if (hi) for (let i = 0; i < Q.length; i += 3) { const [s, d] = Q[i]; if (d > .1) boxf(G.trim, s - .018, s + .018, a, a + 1.02, d - .07, d - .035, trim); } }
        tail();
      }
      // ---- parapet, band, drain pipe
      const ph = tower ? 1.1 : .95; boxf(P, mg, L - mg, H, H + ph, -.2, .0, wall); if (eyebrow) boxf(P, 0, L, H - .1, H + .05, 0, .16, mul(wall, .97));
      if (L > 4) { const s = R() < .5 ? .17 : L - .17, q = hi ? 6 : 0, r = .05; for (let i = 0; i < q; i++) { const a = i / q * 6.2832, z = (i + 1) / q * 6.2832, g = G.trim, v = (u, y) => g.v(...W(s + Math.cos(u) * r, y, .09 + Math.sin(u) * r), ...N(Math.cos(u), 0, Math.sin(u)), 0, y, mul(wall, .6)); const A_ = v(a, y0), B_ = v(z, y0), C_ = v(z, H), D_ = v(a, H); g.tri(A_, D_, C_); g.tri(A_, C_, B_); } }
    });
    // ---- roof: small houses mostly wear tiles, everything else is flat with boilers
    const tiled = F <= 2 && Math.abs(A) < 640 && hashStr(b.id + 'r') % 100 < 62; b.tiled = tiled;
    if (tiled) {
      let ux = 1, uz = 0, bl = 0; for (const e of E) if (e.L > bl) { bl = e.L; [ux, uz] = e.t; } let a0 = 1e9, a1 = -1e9, c0 = 1e9, c1 = -1e9; for (const [x, z] of pts) { const u = x * ux + z * uz, v = -x * uz + z * ux; a0 = Math.min(a0, u); a1 = Math.max(a1, u); c0 = Math.min(c0, v); c1 = Math.max(c1, v); }
      if (c1 - c0 > a1 - a0) { [ux, uz] = [-uz, ux]; [a0, a1, c0, c1] = [c0, c1, -a1, -a0]; } const w2 = (c1 - c0) / 2, mid = (c0 + c1) / 2, r0 = a0 + w2 * .8, r1 = Math.max(r0 + .01, a1 - w2 * .8), hR = Math.min(2.6, w2 * .52), Y = H + .9, tile = [[.34, .085, .035], [.27, .075, .04], [.38, .12, .05]][hashStr(b.id) % 3], ridge = p => { const u = Math.max(r0, Math.min(r1, p[0] * ux + p[1] * uz)); return [u * ux - mid * uz, Y + hR, u * uz + mid * ux]; };
      pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], e = E[i]; if (e.L < .05) return; const n = e.n, o = .45, P0 = [p[0] + n[0] * o, Y - .12, p[1] + n[1] * o], Q0 = [q[0] + n[0] * o, Y - .12, q[1] + n[1] * o], R0 = ridge(p), R1 = ridge(q), nn = [n[0] * .5, .86, n[1] * .5]; G.roof.quad([Q0, P0, R0, R1], nn, [[0, 0], [e.L, 0], [e.L, 3], [0, 3]], tile); if (hi) G.trim.quad([[Q0[0], Y - .3, Q0[2]], [P0[0], Y - .3, P0[2]], P0, Q0], [n[0], 0, n[1]], [[0, 0], [1, 0], [1, 1], [0, 1]], [.5, .47, .42]); });
    }
    const ear = Earcut.triangulate ? Earcut.triangulate(pts.flat(), null, 2) : Earcut(pts.flat(), null, 2), tr = []; for (let i = 0; i < ear.length; i += 3) tr.push([ear[i], ear[i + 1], ear[i + 2]]); const g = tiled ? new Geo() : G.roof, id = pts.map(q => g.v(q[0], H + .02, q[1], 0, 1, 0, q[0], q[1], [.5, .5, .5]));
    for (const [a, c, d] of tr) { const [A1, B1, C1] = [pts[a], pts[c], pts[d]]; ((B1[0] - A1[0]) * (C1[1] - A1[1]) - (B1[1] - A1[1]) * (C1[0] - A1[0])) > 0 ? g.tri(id[a], id[d], id[c]) : g.tri(id[a], id[c], id[d]); }
    const sbx = (x, z, w, d, h, y) => { const a = [[x - w, z - d], [x + w, z - d], [x + w, z + d], [x - w, z + d]], q = G.plaster; for (let i = 0; i < 4; i++) { const A_ = a[i], B_ = a[(i + 1) % 4], n = [(B_[1] - A_[1]), -(B_[0] - A_[0])], l = Math.hypot(...n); q.quad([[B_[0], y, B_[1]], [A_[0], y, A_[1]], [A_[0], y + h, A_[1]], [B_[0], y + h, B_[1]]], [n[0] / l, 0, n[1] / l], [[0, 0], [2, 0], [2, h], [0, h]], wall); } q.quad([[a[3][0], y + h, a[3][1]], [a[2][0], y + h, a[2][1]], [a[1][0], y + h, a[1][1]], [a[0][0], y + h, a[0][1]]], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]], wall); };
    if (!tiled) sbx(cx, cz, 2.2, 1.7, 2.6, H); if (b.l < 2 && !tower && !tiled) for (let k = 0; k < Math.min(8, F * 1.4); k++) { const a = k / 8 * 6.283; const x = cx + Math.cos(a) * 5, z = cz + Math.sin(a) * 5; out.boiler.push([x, H, z, Math.PI]); }
    b.H = H; b.pts = pts; b.cx = cx; b.cz = cz;
  }
  for (const c of chunks.values()) for (const m of mats) if (c[m].i.length) out.meshes.push({ k: c.k, mat: m, raw: c[m].raw(m === 'glowdisc') });
  return out;
}
