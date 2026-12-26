export class Geo {                    // growable indexed triangle buffer with uv, colour and optional extra vec4
  constructor(extra = null) { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; this.extra = extra; this.e = []; }
  v(x, y, z, nx, ny, nz, u, v, c, e) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.u.push(u, v); this.c.push(c[0], c[1], c[2]); if (this.extra) this.e.push(...(e || [0, 0, 0, 0])); return this.p.length / 3 - 1; }
  tri(a, b, c) { this.i.push(a, b, c); }
  /** corners counter-clockwise seen from the normal side; uv in metres; cols = one colour or 4 */
  quad(P, n, uv, col, e) { const m = Array.isArray(col[0]); const k = P.map((p, i) => this.v(p[0], p[1], p[2], n[0], n[1], n[2], uv[i][0], uv[i][1], m ? col[i] : col, e)); this.tri(k[0], k[1], k[2]); this.tri(k[0], k[2], k[3]); }
  /** compact typed arrays, ready to be transferred between threads */
  raw(hdr = false) {
    const n = this.p.length / 3, N = new Int8Array(n * 4), C = hdr ? new Float32Array(this.c) : new Uint16Array(n * 4); for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { N[i * 4 + k] = Math.round(Math.max(-1, Math.min(1, this.n[i * 3 + k])) * 127); if (!hdr) C[i * 4 + k] = Math.max(0, Math.min(1, this.c[i * 3 + k])) * 65535; } if (!hdr) C[i * 4 + 3] = 65535; }
    return { p: new Float32Array(this.p), n: N, u: new Float32Array(this.u), c: C, i: new Uint32Array(this.i), e: this.extra ? new Float32Array(this.e) : null, x: this.extra };
  }
}
export const rng = s => { let a = (s >>> 0) || 1; const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.pick = a => a[f() * a.length | 0]; f.range = (a, b) => a + f() * (b - a); return f; };
export const hashStr = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
