import { clamp, lerp, smooth, fbm, noise, hash2, Rng, sin, cos, dist, TAU } from './fmath.js';
import { NODE } from './data.js';
// block bits
export const B_WATER = 1, B_CLIFF = 2, B_NODE = 4, B_BLD = 8;

// Terrain is a height per tile corner (metres, 0 = water surface). Same seed, same map, on every machine.
export function genMap({ size: N, type, seed, slots }) {
  const V = N + 1, H = new Float32Array(V * V), rng = new Rng(seed ^ 0x51ed270b), c = N / 2, at = (x, y) => y * V + x;
  const ang0 = rng.next() * TAU, ends = ang0 + TAU / 4 + rng.range(-.3, .3);
  // river: a bent line across the map, perpendicular to the first start for two players
  const rdx = sin(ends), rdy = cos(ends), phase = rng.next() * 9;
  const riverD = (x, y) => { const u = (x - c) * rdx + (y - c) * rdy, v = (x - c) * rdy - (y - c) * rdx; return v - (sin(u * .045 + phase) * 9 + sin(u * .11 + phase * 2) * 3.2); };
  const fords = []; for (let k = -2; k <= 2; k++) fords.push(k * N * .2 + rng.range(-5, 5));
  const lakes = []; if (type !== 'river') for (let i = 0; i < (type === 'coast' ? 4 : 2); i++) { const a = rng.next() * TAU, r = rng.range(.12, .42) * N; lakes.push([c + sin(a) * r, c + cos(a) * r, rng.range(6, 11)]); }
  const starts = []; const R = N * (slots <= 2 ? .345 : .36);
  for (let i = 0; i < slots; i++) { const a = ang0 + i / slots * TAU; starts.push([Math.round(c + sin(a) * R), Math.round(c + cos(a) * R)]); }
  const seaA = ang0 + TAU / 2 / slots * (type === 'coast' ? 1 : 0), sx = sin(seaA), sy = cos(seaA);
  for (let y = 0; y < V; y++) for (let x = 0; x < V; x++) {
    const f = fbm(x * .021, y * .021, seed, 5), d = fbm(x * .07, y * .07, seed + 91, 3);
    let h = 4.2 + f * 6 + d * 1.1;
    const edge = Math.max(Math.abs(x - c), Math.abs(y - c)) / c;
    if (type === 'high') { const r = 1 - Math.abs(fbm(x * .024 + 5, y * .024, seed + 7, 4)) * 2.6; h = 4 + f * 4 + Math.max(0, r) * Math.max(0, r) * 15 * smooth(-.25, .25, noise(x * .03, y * .03, seed + 33) + .25); }
    if (type === 'plain') h = 3.4 + f * 3.4 + d * .7;
    if (type === 'river') {
      const w = riverD(x, y), aw = Math.abs(w), u = (x - c) * rdx + (y - c) * rdy; let bed = -2.6;
      for (const fo of fords) bed = Math.max(bed, lerp(-.35, -2.6, smooth(3.5, 7, Math.abs(u - fo))));
      h = lerp(h, 1.4, smooth(22, 9, aw) * .75); h = lerp(bed, h, smooth(3.2, 8, aw));
    }
    for (const l of lakes) { const q = dist(x - l[0], y - l[1]) / l[2] + d * .25; h = lerp(-2.4, h, smooth(.72, 1.35, q)); }
    if (type === 'coast') { const u = ((x - c) * sx + (y - c) * sy) / c + f * .14; h = lerp(h, -3.2, smooth(.62, .86, u)); }
    else h += smooth(.86, 1, edge) * 9 * (type === 'river' ? smooth(6, 18, Math.abs(riverD(x, y))) : 1) * (.55 + .45 * noise(x * .09, y * .09, seed + 4));
    H[at(x, y)] = h;
  }
  // level ground for every start
  for (const [sx0, sy0] of starts) {
    let m = 0, n = 0; for (let y = -10; y <= 10; y += 2) for (let x = -10; x <= 10; x += 2) { m += H[at(clamp(sx0 + x, 0, N), clamp(sy0 + y, 0, N))]; n++; } m = clamp(m / n, 2.2, 8);
    for (let y = Math.max(0, sy0 - 26); y <= Math.min(N, sy0 + 26); y++) for (let x = Math.max(0, sx0 - 26); x <= Math.min(N, sx0 + 26); x++) { const k = smooth(26, 12, dist(x - sx0, y - sy0)), i = at(x, y); H[i] = lerp(H[i], m + (H[i] - m) * .1, k); }
  }
  const block = new Uint8Array(N * N);
  const scan = () => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const a = H[at(x, y)], b = H[at(x + 1, y)], d = H[at(x, y + 1)], e = H[at(x + 1, y + 1)], lo = Math.min(a, b, d, e), hi = Math.max(a, b, d, e);
    block[y * N + x] = (lo + hi) / 2 < -.75 ? B_WATER : hi - lo > 2 || x < 1 || y < 1 || x >= N - 1 || y >= N - 1 ? B_CLIFF : 0; } };
  const reach = (s) => { const seen = new Uint8Array(N * N), q = [s[1] * N + s[0]]; seen[q[0]] = 1; while (q.length) { const t = q.pop(), x = t % N, y = (t - x) / N; for (const n of [x > 0 ? t - 1 : -1, x < N - 1 ? t + 1 : -1, y > 0 ? t - N : -1, y < N - 1 ? t + N : -1]) if (n >= 0 && !seen[n] && !block[n]) { seen[n] = 1; q.push(n); } } return seen; };
  scan();
  // make sure the starts are connected by land: soften a winding corridor through the middle where they are not
  for (let pass = 0; pass < 6; pass++) {
    const seen = reach(starts[0]), cut = starts.filter(s => !seen[s[1] * N + s[0]]); if (!cut.length) break;
    for (const s of pass < 2 ? cut : starts) { const L = Math.ceil(dist(s[0] - c, s[1] - c)); const line = [];
      for (let i = 0; i <= L * 2; i++) { const t = i / (L * 2), w = sin(t * 9 + pass) * 5 * sin(t * 3.14159); const px = lerp(s[0], 2 * c - s[0], t) + w * (s[1] - c) / L, py = lerp(s[1], 2 * c - s[1], t) - w * (s[0] - c) / L; line.push([px, py]); }
      for (let rep = 0; rep < 8 + pass * 6; rep++) for (const [px, py] of line) for (let y = Math.round(py) - 3; y <= py + 3; y++) for (let x = Math.round(px) - 3; x <= px + 3; x++) { if (x < 2 || y < 2 || x > N - 2 || y > N - 2) continue; const i = at(x, y); H[i] = Math.max(-.3, (H[i] * 2 + H[i - 1] + H[i + 1] + H[i - V] + H[i + V]) / 6); } }
    scan();
  }
  for (let i = 0; i < H.length; i++) H[i] = Math.round(H[i] * 128) / 128; scan();
  // resources
  const nodes = [], nodeAt = new Int32Array(N * N).fill(-1);
  const put = (k, x, y, v = rng.int(1000)) => { const t = y * N + x; if (x < 3 || y < 3 || x >= N - 3 || y >= N - 3 || block[t] || nodeAt[t] >= 0) return false; nodeAt[t] = nodes.length; nodes.push({ i: nodes.length, k, x, y, a: NODE[k].a, v }); return true; };
  const nearStart = (x, y) => { let d = 1e9; for (const s of starts) d = Math.min(d, dist(x - s[0], y - s[1])); return d; };
  const cluster = (k, cx, cy, n, r) => { let m = 0; for (let i = 0; i < n * 30 && m < n; i++) { const a = rng.next() * TAU, q = Math.sqrt(rng.next()) * r; if (put(k, Math.round(cx + sin(a) * q), Math.round(cy + cos(a) * q))) m++; } return m; };
  const around = (s, k, n, r, d0, d1, used) => { for (let i = 0; i < 80; i++) { const a = rng.next() * TAU, d = rng.range(d0, d1), x = s[0] + sin(a) * d, y = s[1] + cos(a) * d; if (used.some(u => dist(u[0] - x, u[1] - y) < u[2] + r + 1.5) || x < 5 || y < 5 || x > N - 5 || y > N - 5) continue; const t = Math.round(y) * N + Math.round(x); if (block[t]) continue; if (cluster(k, x, y, n, r) >= n * .7) { used.push([x, y, r]); return; } } };
  for (const s of starts) { const used = [[s[0], s[1], 6]]; around(s, 1, 7, 1.9, 8, 10, used); around(s, 3, 5, 1.8, 10, 14, used); around(s, 4, 5, 1.8, 10, 14, used); around(s, 2, 5, 2.5, 13, 18, used); around(s, 0, 46, 4.2, 12, 16, used); around(s, 0, 46, 4.2, 12, 17, used); around(s, 5, 1, .5, 18, 24, used); around(s, 4, 4, 1.8, 22, 30, used); around(s, 3, 4, 1.8, 22, 30, used); }
  const spots = Math.round(N * N / 3400);
  for (let i = 0; i < spots; i++) for (const k of [4, 3, 2, 1, i % 2 ? 5 : 4]) for (let q = 0; q < 12; q++) { const x = rng.int(N - 12) + 6, y = rng.int(N - 12) + 6; if (nearStart(x, y) < 25 || block[y * N + x]) continue; cluster(k, x, y, k === 5 ? 1 : k === 2 ? 4 : 5, k === 2 ? 3 : 1.9); break; }
  const dens = type === 'plain' ? .12 : type === 'high' ? -.02 : .03;
  for (let y = 4; y < N - 4; y++) for (let x = 4; x < N - 4; x++) {
    const ds = nearStart(x, y); if (ds < 13) continue; const t = y * N + x, h = H[at(x, y)]; if (h < .5 || block[t]) continue;
    const f = fbm(x * .05 + 40, y * .05, seed + 55, 3) - smooth(24, 13, ds) * .4, e = hash2(x, y, seed + 3);
    if ((f > dens + .08 && e < .5) || e < .008) put(0, x, y, Math.floor(hash2(x, y, seed + 8) * 1000));
  }
  return { N, V, H, block, nodes, nodeAt, starts, seed, type };
}
