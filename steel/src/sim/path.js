// A* and whole-map distance fields over the tile grid. Ties are broken by insertion order, so results are identical everywhere.
export class Pather {
  constructor(w) { this.w = w; const n = w.N * w.N; this.g = new Float64Array(n); this.from = new Int32Array(n); this.mark = new Int32Array(n); this.done = new Int32Array(n); this.stamp = 0; this.hk = new Float64Array(n * 4); this.hv = new Int32Array(n * 4); this.hn = 0; this.spent = 0; }
  push(k, v) { const { hk, hv } = this; let i = this.hn++; while (i > 0) { const p = (i - 1) >> 1; if (hk[p] <= k) break; hk[i] = hk[p]; hv[i] = hv[p]; i = p; } hk[i] = k; hv[i] = v; }
  pop() { const { hk, hv } = this, r = hv[0], n = --this.hn, k = hk[n], v = hv[n]; let i = 0; for (;;) { let c = i * 2 + 1; if (c >= n) break; if (c + 1 < n && hk[c + 1] < hk[c]) c++; if (hk[c] >= k) break; hk[i] = hk[c]; hv[i] = hv[c]; i = c; } hk[i] = k; hv[i] = v; return r; }
  // from tile s to any tile inside the rectangle (grown by one tile when it is solid itself)
  find(s, x0, y0, x1, y1, team, cap = 14000) {
    const { w, g, from, mark, done } = this, N = w.N, cost = w.cost, st = ++this.stamp; this.hn = 0;
    const hx = t => { const x = t % N, y = (t - x) / N, dx = x < x0 ? x0 - x : x > x1 ? x - x1 : 0, dy = y < y0 ? y0 - y : y > y1 ? y - y1 : 0; return dx > dy ? dx + dy * .41421356 : dy + dx * .41421356; };
    let best = s, bh = hx(s), n = 0; g[s] = 0; from[s] = -1; mark[s] = st; this.push(bh, s);
    while (this.hn && n < cap) {
      const t = this.pop(); if (done[t] === st) continue; done[t] = st; n++;
      const h = hx(t); if (h < bh) { bh = h; best = t; } if (h === 0) { best = t; break; }
      const x = t % N, y = (t - x) / N;
      for (let d = 0; d < 8; d++) {
        const dx = DX[d], dy = DY[d], nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue; const u = ny * N + nx;
        if (done[u] === st || !w.pass(u, team)) continue; if (d > 3 && (!w.pass(y * N + nx, team) || !w.pass(ny * N + x, team))) continue;
        const ng = g[t] + (d > 3 ? 1.41421356 : 1) * (cost[t] + cost[u]) * .5; if (mark[u] === st && ng >= g[u]) continue;
        mark[u] = st; g[u] = ng; from[u] = t; this.push(ng + hx(u), u);
      }
    }
    this.spent += n; const r = []; for (let t = best; t >= 0; t = from[t]) r.push(t); r.reverse(); return r;
  }
  // distance from one goal to the whole map, stops once all tiles in `need` are reached; then trace(t) walks downhill
  field(goal, need, team) {
    const { w, g, from, mark, done } = this, N = w.N, cost = w.cost, st = ++this.stamp; this.hn = 0; let left = new Set(need); g[goal] = 0; from[goal] = -1; mark[goal] = st; this.push(0, goal);
    while (this.hn && left.size) { const t = this.pop(); if (done[t] === st) continue; done[t] = st; left.delete(t); const x = t % N, y = (t - x) / N;
      for (let d = 0; d < 8; d++) { const nx = x + DX[d], ny = y + DY[d]; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue; const u = ny * N + nx; if (done[u] === st || !w.pass(u, team)) continue; if (d > 3 && (!w.pass(y * N + nx, team) || !w.pass(ny * N + x, team))) continue;
        const ng = g[t] + (d > 3 ? 1.41421356 : 1) * (cost[t] + cost[u]) * .5; if (mark[u] === st && ng >= g[u]) continue; mark[u] = st; g[u] = ng; from[u] = t; this.push(ng, u); } }
    return t => { if (mark[t] !== st) return null; const r = []; for (; t >= 0; t = from[t]) r.push(t); return r; };
  }
  // string pulling: keep only the corners
  pull(tiles, team) {
    const N = this.w.N, out = []; let i = 0;
    while (i < tiles.length - 1) { let j = Math.min(tiles.length - 1, i + 24); while (j > i + 1 && !this.w.clear(tiles[i] % N, (tiles[i] / N) | 0, tiles[j] % N, (tiles[j] / N) | 0, team)) j = j - i > 6 ? j - 3 : j - 1; if (j <= i) j = i + 1; out.push((tiles[j] % N) * 2 + 1, ((tiles[j] / N) | 0) * 2 + 1); i = j; }
    return out;
  }
}
const DX = [1, -1, 0, 0, 1, 1, -1, -1], DY = [0, 0, 1, -1, 1, -1, 1, -1];
