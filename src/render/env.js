// One set of numbers for sun, sky, lamps and weather. Every material reads them, so the whole city changes together.
import * as THREE from 'three/webgpu';
import { uniform } from 'three/tsl';
const C = (r = 0, g = 0, b = 0) => uniform(new THREE.Color(r, g, b)), F = v => uniform(v);
export const ENV = {
  sunDir: uniform(new THREE.Vector3(0, 1, 0)), sunCol: C(), skyUp: C(), skyDn: C(), zen: C(), hor: C(), cloudLit: C(), cloudDark: C(), glow: C(), moonDir: uniform(new THREE.Vector3(0, 1, 0)),
  night: F(1), day: F(0), lamp: F(1), sign: F(1), room: F(1), wet: F(1), pool: F(1), rain: F(0), wind: F(.4), cover: F(.6), dust: F(0), fogK: F(0), stars: F(1), flash: F(0), t: F(0), shade: F(0), trans: F(1),
};
const K = [ // sun height | zenith | horizon | sunlight | strength | exposure | street lamps | day
  [-14, [0, 0, 0], [0, 0, 0], [1, .4, .2], 0, 1.12, 1, 0], [-8, [.005, .010, .034], [.034, .025, .045], [1, .4, .2], 0, 1.12, 1, 0], [-4, [.022, .038, .12], [.26, .12, .11], [1, .36, .16], 0, 1.1, 1, .15], [-1, [.05, .085, .23], [.72, .29, .14], [1, .36, .14], .25, 1.08, .8, .42],
  [2, [.075, .14, .35], [1.0, .47, .21], [1, .45, .18], 2.6, 1.1, .2, .75], [7, [.09, .2, .52], [.98, .7, .46], [1, .68, .38], 5.6, .94, 0, 1], [18, [.09, .235, .66], [.72, .81, .94], [1, .87, .69], 8.6, .74, 0, 1], [35, [.085, .24, .72], [.6, .79, 1.05], [1, .945, .85], 9.8, .7, 0, 1], [75, [.075, .225, .74], [.55, .77, 1.08], [1, .97, .92], 10.6, .66, 0, 1],
];
const mix = (a, b, t) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lum = c => c[0] * .2126 + c[1] * .7152 + c[2] * .0722, ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export function key(el) { let i = 0; while (i < K.length - 2 && el > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], t = cl((el - a[0]) / (b[0] - a[0])); return a.map((v, j) => mix(v, b[j], t)); }
/** w = Weather.now, wet/pool/flash from Weather. Returns what is not a shader number: exposure, light strength, fog */
export function applyEnv(sun, w, W, t) {
  const [, zen0, hor0, sc, sE, ex, lampK, day] = key(sun.el), E = ENV, night = 1 - ss(-9, -2, sun.el), cov = ss(.45, .95, w.cover), dust = w.dust, fog = w.fog;
  const trans = mix(1, .035, cov) * mix(1, .3, dust * .7) * mix(1, .16, ss(.3, 1, fog)), L = lum(hor0) * .55 + lum(zen0) * .45, gk = mix(.92, .4, w.dark), grey = [L * gk * .93, L * gk, L * gk * 1.1], sand = [L * 1.15, L * .86, L * .55], mist = [L * 1.02, L * 1.03, L * 1.05];
  let zen = mix(zen0, grey.map(v => v * .85), cov), hor = mix(hor0, grey.map(v => v * 1.12), cov * .93); zen = mix(zen, sand.map(v => v * .8), dust * .72); hor = mix(hor, sand, dust * .85); zen = mix(zen, mist.map(v => v * .8), fog * .7); hor = mix(hor, mist, fog * .8);
  const sunE = sE * trans, tint = mix(sc, [1, .74, .45], dust * .7), S = sunE * Math.max(0, sun.y) / Math.PI, lo = ss(14, 0, sun.el), up0 = zen.map((v, i) => v * mix(.8, 1.4, lo) + hor[i] * mix(.78, .24, lo) + S * tint[i] * .07), upL = lum(up0), up = up0.map((v, i) => mix(v, upL * [1.04, 1, .93][i], .38 * day)), fl = W.flash * .9;
  E.sunDir.value.set(sun.x, sun.y, sun.z); E.moonDir.value.set(-sun.x * .8 + .25, Math.max(.35, -sun.y * .9), -sun.z * .8 + .1).normalize(); E.sunCol.value.setRGB(...tint.map(v => v * sunE)); E.zen.value.setRGB(...zen); E.hor.value.setRGB(...hor);
  E.skyUp.value.setRGB(...up.map((v, i) => v + fl * [.5, .56, .75][i])); E.skyDn.value.setRGB(...up.map((v, i) => (v * .55 + S * tint[i] * .5) * [.34, .3, .24][i] + fl * .1));
  const lit = hor.map((v, i) => v * .5 + tint[i] * (sE * .075 * mix(1, .35, cov) + .02 * day)); E.cloudLit.value.setRGB(...mix(lit, grey.map(v => v * 1.3), cov * .8)); E.cloudDark.value.setRGB(...zen.map((v, i) => v * .5 + hor[i] * mix(.34, .28, w.dark))); E.glow.value.setRGB(...tint.map(v => v * sE * .11 * trans));
  // clouds and rain make people switch the lights on early
  const gloom = day > .5 ? cl((w.dark - .5) * .5) * .5 : 0, lk = Math.max(lampK, sun.el < 12 ? gloom : 0); E.night.value = night; E.day.value = day; E.lamp.value = lk; E.sign.value = mix(1, .3, day); E.room.value = mix(1, w.dark > .6 ? .3 : .14, day); E.wet.value = W.wet; E.pool.value = W.pool; E.rain.value = w.rain; E.wind.value = w.wind; E.cover.value = w.cover; E.dust.value = dust; E.fogK.value = fog; E.stars.value = ss(-5, -11, sun.el); E.flash.value = W.flash; E.trans.value = trans; E.t.value = t; E.shade.value = ss(.2, .45, w.cover) * (1 - cov) * .75;
  const now = lum(up) + S * lum(tint) * .5, ref = lum(zen0) * .62 + lum(hor0) * .3 + sE * Math.max(0, sun.y) / Math.PI * lum(sc) * .5, exposure = ex * (day > .02 ? Math.min(1.75, Math.pow(ref / Math.max(now, 1e-4), .52)) : 1);
  const clearFog = mix(.0019, .0003, day), fogD = clearFog + w.cover * .0003 + W.wet * .0005 * (1 - day) + w.rain * .0018 + fog * fog * .013 + dust * .0036;
  return { exposure, sunE, tint, trans, day, night, lamp: lk, fog: fogD, hor, zen, el: sun.el };
}
export { ss, mix as lerp, lum };
