const CURB = .15;
/** What is underfoot (0 pavement or grass, 1 service lane, 2 road), from run-length rows: half a megabyte for seven square kilometres */
export class Mask {
  constructor(buf) { const F = new Float32Array(buf, 0, 4), U = new Uint32Array(buf, 16, 4), n = U[2]; [this.x0, this.z0, this.s] = F; [this.w, this.h] = U; let o = 32; this.off = new Uint32Array(buf, o, this.h + 1); o += (this.h + 1) * 4; this.xs = new Uint16Array(buf, o, n); o += n * 2; o += -o & 3; this.v = new Uint8Array(buf, o, n); }
  at(x, z) { const i = (x - this.x0) * this.s | 0, j = (z - this.z0) * this.s | 0; if (i < 0 || j < 0 || i >= this.w || j >= this.h) return 0; let a = this.off[j], b = this.off[j + 1] - 1; while (a < b) { const m = a + b + 1 >> 1; if (this.xs[m] <= i) a = m; else b = m - 1; } return this.v[a]; }
  road(x, z) { return this.at(x, z) === 2; }
  height(x, z) { let s = 0; for (let k = 0; k < 5; k++) s += this.at(x + (k === 1 ? .18 : k === 2 ? -.18 : 0), z + (k === 3 ? .18 : k === 4 ? -.18 : 0)) === 2 ? 0 : CURB; return s / 5; }
  /** how close is the street in direction n? 1 = right here, 0 = none within 30 m */
  street(x, z, n) { for (let d = 1.5; d < 30; d += 1) if (this.road(x + n[0] * d, z + n[1] * d)) return 1 - d / 42; return 0; }
}
