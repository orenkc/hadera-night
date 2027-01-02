// Math that gives the same bits in every browser. Math.sin, cos, atan2, pow and hypot may differ between engines,
// and one different bit would split a multiplayer match, so the simulation uses only these and + - * / sqrt.
export const PI = 3.141592653589793, TAU = 6.283185307179586;
export function sin(x) {
  x -= Math.floor(x / TAU + 0.5) * TAU;
  const y = 1.2732395447351628 * x - 0.4052847345693511 * x * Math.abs(x);
  return 0.225 * (y * Math.abs(y) - y) + y;
}
export const cos = x => sin(x + 1.5707963267948966);
export function atan2(y, x) {
  const ax = Math.abs(x), ay = Math.abs(y), m = Math.max(ax, ay); if (m === 0) return 0;
  const r = Math.min(ax, ay) / m, s = r * r;
  let a = ((-0.0464964749 * s + 0.15931422) * s - 0.327622764) * s * r + r;
  if (ay > ax) a = 1.5707963267948966 - a; if (x < 0) a = PI - a; return y < 0 ? -a : a;
}
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const dist = (x, y) => Math.sqrt(x * x + y * y);
export const wrap = a => a - Math.floor((a + PI) / TAU) * TAU;
// yaw convention everywhere: 0 looks along +z, forward = (sin yaw, cos yaw)
export const turn = (a, b, step) => { const d = wrap(b - a); return wrap(Math.abs(d) <= step ? b : a + (d > 0 ? step : -step)); };
export function hash2(x, y, s) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296;
}
export function noise(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y); let u = x - xi, v = y - yi; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10);
  return lerp(lerp(hash2(xi, yi, s), hash2(xi + 1, yi, s), u), lerp(hash2(xi, yi + 1, s), hash2(xi + 1, yi + 1, s), u), v) * 2 - 1;
}
export function fbm(x, y, s, o = 4) { let a = 0, k = 0.5, n = 0; for (let i = 0; i < o; i++) { a += noise(x, y, s + i * 17) * k; n += k; x = x * 2.03 + 11.3; y = y * 2.03 - 7.7; k *= 0.5; } return a / n; }
export class Rng {
  constructor(s) { this.s = s >>> 0; }
  next() { let t = this.s = (this.s + 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  range(a, b) { return a + (b - a) * this.next(); }
  int(n) { return Math.floor(this.next() * n); }
}
