// Skeletons and motion. Clips are written as goals (where the weapon is, how the legs swing); arms are solved to reach the grips.
// bakeClips() samples every clip into rows of bone matrices that the vertex shader reads.
const S = Math.sin, C = Math.cos, PI = Math.PI, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), key = (t, k) => { for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const a = k[i - 1], b = k[i], f = ease((t - a[0]) / (b[0] - a[0] || 1)); return a.length > 2 ? a.slice(1).map((v, j) => mix(v, b[j + 1], f)) : mix(a[1], b[1], f); } const l = k[k.length - 1]; return l.length > 2 ? l.slice(1) : l[1]; };
const Id = () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
const mm = (a, b) => { const r = new Array(12); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) r[i * 4 + j] = a[i * 4] * b[j] + a[i * 4 + 1] * b[4 + j] + a[i * 4 + 2] * b[8 + j] + (j === 3 ? a[i * 4 + 3] : 0); return r; };
const T = (x, y, z) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z], RX = a => [1, 0, 0, 0, 0, C(a), -S(a), 0, 0, S(a), C(a), 0], RY = a => [C(a), 0, S(a), 0, 0, 1, 0, 0, -S(a), 0, C(a), 0], RZ = a => [C(a), -S(a), 0, 0, S(a), C(a), 0, 0, 0, 0, 1, 0];
const R = (x = 0, y = 0, z = 0) => mm(RY(y), mm(RX(x), RZ(z))), pt = (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3], m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7], m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11]];
// bind pivots of the man: 0 pelvis 1 chest 2 head 3/4 left arm 5/6 right arm 7/8 left leg 9/10 right leg 11 right tool 12 left tool
export const MAN = [[0, .95, 0], [0, 1.1, 0], [0, 1.5, 0], [.2, 1.42, 0], [.215, 1.14, 0], [-.2, 1.42, 0], [-.215, 1.14, 0], [.1, .92, 0], [.105, .5, 0], [-.1, .92, 0], [-.105, .5, 0], [-.22, .88, 0], [.22, .88, 0]];
export const HORSE = [[0, 1.3, 0], [0, 1.5, .62], [0, 2.0, .98], [0, 1.45, -.82], [.17, 1.15, .55], [.17, .66, .55], [-.17, 1.15, .55], [-.17, .66, .55], [.18, 1.2, -.62], [.18, .68, -.66], [-.18, 1.2, -.62], [-.18, .68, -.66]];
// aim the -y axis of a limb at a direction, keeping its front towards `pole`
function limb(from, to, pole) { let y = [from[0] - to[0], from[1] - to[1], from[2] - to[2]]; const l = Math.hypot(...y) || 1; y = y.map(v => v / l); let x = [y[1] * pole[2] - y[2] * pole[1], y[2] * pole[0] - y[0] * pole[2], y[0] * pole[1] - y[1] * pole[0]]; const k = Math.hypot(...x) || 1; x = x.map(v => v / k); const z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]; return [x[0], y[0], z[0], from[0], x[1], y[1], z[1], from[1], x[2], y[2], z[2], from[2]]; }
function arm(sh, tgt, a, b, elbow) { let d = [tgt[0] - sh[0], tgt[1] - sh[1], tgt[2] - sh[2]], L = Math.hypot(...d); const m = (a + b) * .995; if (L > m) { d = d.map(v => v * m / L); L = m; tgt = [sh[0] + d[0], sh[1] + d[1], sh[2] + d[2]]; } L = Math.max(L, .05); const u = d.map(v => v / L), ca = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1), h = a * Math.sqrt(1 - ca * ca); const dot = elbow[0] * u[0] + elbow[1] * u[1] + elbow[2] * u[2]; let p = [elbow[0] - u[0] * dot, elbow[1] - u[1] * dot, elbow[2] - u[2] * dot]; const k = Math.hypot(...p) || 1; p = p.map(v => v / k); const e = [sh[0] + u[0] * a * ca + p[0] * h, sh[1] + u[1] * a * ca + p[1] * h, sh[2] + u[2] * a * ca + p[2] * h]; return [limb(sh, e, [0, .2, 1]), limb(e, tgt, [0, .2, 1]), tgt]; }
// o: root [x y z rx ry rz], chest [rx ry rz], head, legs [thighL shinL thighR shinR spread], w: weapon matrix in root space, gR/gL: grips on it, hl/hr: free hand targets, shield yaw
function man(o, base = Id()) {
  const M = [], r = o.root || [0, 0, 0], root = mm(base, mm(T(r[0], .95 + r[1], r[2]), R(r[3], r[4], r[5]))); M[0] = root; const ch = o.chest || [0, 0, 0]; M[1] = mm(root, mm(T(0, .15, 0), R(...ch))); M[2] = mm(M[1], mm(T(0, .4, 0), R(...(o.head || [0, 0, 0])))); const sL = pt(M[1], [.2, .32, 0]), sR = pt(M[1], [-.2, .32, 0]), W = o.w ? mm(base, mm(T(r[0], r[1], r[2]), o.w)) : null, side = m => [m[0], m[4], m[8]], bk = [-root[2], -root[6], -root[10]], X = side(root);
  const tr = W && o.gR ? pt(W, o.gR) : pt(root, o.hr || [-.27, -.1, .06]), tl = W && o.gL ? pt(W, o.gL) : pt(root, o.hl || [.27, -.1, .06]); const aR = arm(sR, tr, .28, .27, [-X[0] * .7 + bk[0] * .5, -.8, -X[2] * .7 + bk[2] * .5]), aL = arm(sL, tl, .28, .27, [X[0] * .7 + bk[0] * .5, -.8, X[2] * .7 + bk[2] * .5]); M[3] = aL[0]; M[4] = aL[1]; M[5] = aR[0]; M[6] = aR[1];
  const g = o.legs || [0, 0, 0, 0, 0]; M[7] = mm(root, mm(T(.1, -.03, 0), R(g[0], 0, g[4] || .03))); M[8] = mm(M[7], mm(T(.005, -.42, 0), R(g[1]))); M[9] = mm(root, mm(T(-.1, -.03, 0), R(g[2], 0, -(g[4] || .03)))); M[10] = mm(M[9], mm(T(-.005, -.42, 0), R(g[3])));
  M[11] = W || mm(T(...aR[2]), [root[0], root[1], root[2], 0, root[4], root[5], root[6], 0, root[8], root[9], root[10], 0]); const sh = o.shield || [0, 0, 0]; M[12] = o.w2 ? mm(base, mm(T(r[0], r[1], r[2]), o.w2)) : mm(T(...aL[2]), mm([root[0], root[1], root[2], 0, root[4], root[5], root[6], 0, root[8], root[9], root[10], 0], R(...sh))); return M;
}
function horse(t, gait, o = {}) { // gait 0 stand 1 gallop 2 walk
  const p = t * 2 * PI, a = gait === 1 ? .75 : gait === 2 ? .38 : 0, by = gait === 1 ? S(p) * .09 : gait === 2 ? S(p * 2) * .015 : S(p) * .006, pitch = gait === 1 ? -S(p + .8) * .07 : 0, M = [], B = mm(T(0, 1.3 + by + (o.y || 0), o.z || 0), R(pitch + (o.rx || 0), 0, o.rz || 0)); M[0] = B; const rel = (i, j) => HORSE[i].map((v, k) => v - HORSE[j][k]);
  const nod = gait === 1 ? S(p + 1) * .12 + .12 : gait === 2 ? S(p * 2) * .05 : S(p) * .05 + (o.nod || 0); M[1] = mm(B, mm(T(...rel(1, 0)), R(nod))); M[2] = mm(M[1], mm(T(...rel(2, 1)), R(-nod * .6))); M[3] = mm(B, mm(T(...rel(3, 0)), R(gait === 1 ? .75 : .1 + S(p) * .05, 0, S(p * 2) * .08)));
  const ph = gait === 1 ? [0, .5, 2.9, 3.4] : [0, PI, PI * 1.5, PI / 2]; for (let k = 0; k < 4; k++) { const u = 4 + k * 2, q = p + ph[k], sw = a ? -S(q) * a : 0, bend = a ? Math.max(0, C(q)) * a * 1.9 : 0; M[u] = mm(B, mm(T(...rel(u, 0)), R(sw + (o.legs ? o.legs[k] : 0)))); M[u + 1] = mm(M[u], mm(T(...rel(u + 1, u)), R((k < 2 ? 1 : 1) * bend))); } return M;
}
// --- legs
const stand = [-.06, .08, .1, .06, .1], step = (t, a = .5) => { const p = t * 2 * PI; return [-S(p) * a, Math.max(0, C(p)) * a * 1.7 + .08, S(p) * a, Math.max(0, -C(p)) * a * 1.7 + .08, .03]; }, bob = (t, a) => -Math.abs(S(t * 2 * PI)) * a;
// --- weapon holds: each returns {w, gR, gL, w2, ...} at rest. y is up along the shaft for blades and spears, z along the barrel for guns
const breathe = t => S(t * 2 * PI) * .008;
const HOLD = {
  sw: (t, m) => ({ w: mm(T(-.27, .92 + breathe(t), .2 + (m ? S(t * 2 * PI) * .1 : 0)), R(1.15)), gR: [0, 0, 0], hl: [.24, .16, .24], shield: [0, .25, 0] }),
  ax: (t, m) => ({ w: mm(T(-.25, 1.0, .2 + (m ? S(t * 2 * PI) * .1 : 0)), R(.5, 0, .25)), gR: [0, 0, 0], hl: m ? [.26, -.02, -S(t * 2 * PI) * .18 + .05] : [.26, -.06, .06], shield: [0, .25, 0] }),
  sp: (t, m) => ({ w: mm(T(-.3, 1.1 + breathe(t), .14 + (m ? S(t * 2 * PI) * .04 : 0)), R(m ? .12 : .03)), gR: [0, 0, 0], hl: [.24, .14, .22], shield: [0, .25, 0] }),
  pk: (t, m) => ({ w: mm(T(-.2, 1.15, .22), R(m ? .22 : .06)), gR: [0, -.12, 0], gL: [0, .2, 0] }),
  bo: (t, m) => ({ w2: mm(T(.3, .95 + breathe(t), .2 + (m ? S(t * 2 * PI) * .08 : 0)), R(.5, .2)), hl: [.3, 0, .2], hr: [-.27, -.08, m ? -S(t * 2 * PI) * .2 : .05] }),
  gu: (t, m) => ({ w: mm(T(-.14, 1.12 + breathe(t), .14), R(m ? .55 : .62, m ? .95 : .8, 0)), gR: [0, -.03, 0], gL: [0, 0, .36] }),
  jv: (t, m) => ({ w: mm(T(-.3, 1.12, .1), R(.25 + (m ? S(t * 2 * PI) * .05 : 0))), gR: [0, 0, 0], hl: [.26, -.05, m ? -S(t * 2 * PI) * .2 : .05] }),
  lz: (t, m) => ({ w: mm(T(-.17, 1.55, .02), R(-.05)), gR: [0, -.16, .1], gL: [.02, -.14, .32] }),
  no: (t, m) => ({ hr: [-.26, -.06, m ? S(t * 2 * PI) * .2 : .05], hl: [.26, -.06, m ? -S(t * 2 * PI) * .2 : .05] }),
};
const ATT = {
  sw: t => { const a = key(t, [[0, 1.15, 0, 0], [.3, -.7, .1, .35], [.5, 1.9, .34, -.35], [.7, 1.7, .22, -.2], [1, 1.15, 0, 0]]); return { w: mm(T(-.22 + a[2] * -.2, 1.12 + (a[0] < .3 ? .32 : 0) * 1, .25 + a[1]), R(a[0], a[2] * 1.3)), gR: [0, 0, 0], hl: [.2, .22, .26], shield: [0, .1, 0], chest: [.1, a[2] * 1.1, 0], legs: [-.45, .35, .35, .15, .1], root: [0, -.05, a[1] * .3] }; },
  ax: t => { const a = key(t, [[0, .5, 0], [.35, -1.1, .1], [.55, 2.1, .3], [.72, 1.9, .2], [1, .5, 0]]); return { w: mm(T(-.14, 1.25 - Math.max(0, a[0]) * .14, .22 + a[1]), R(a[0], 0, .1)), gR: [0, .1, 0], gL: [0, -.18, 0], chest: [a[0] * .13, 0, 0], legs: [-.4, .3, .3, .15, .12], root: [0, -.05, 0] }; },
  sp: t => { const a = key(t, [[0, 0], [.35, -.28], [.52, .42], [.7, .3], [1, 0]]); return { w: mm(T(-.25, 1.18, .12 + a), R(1.5)), gR: [0, 0, 0], hl: [.2, .2, .28], shield: [0, .1, 0], chest: [.12, -a * .9, 0], legs: [-.5, .4, .38, .15, .1], root: [0, -.07, a * .25] }; },
  pk: t => { const a = key(t, [[0, 0], [.35, -.22], [.55, .4], [.75, .25], [1, 0]]); return { w: mm(T(-.16, 1.1, .1 + a), R(1.5)), gR: [0, -.15, 0], gL: [0, .35, 0], chest: [.15, .5 - a * .5, 0], legs: [-.55, .45, .42, .15, .12], root: [0, -.09, a * .2] }; },
  bo: t => { const d = key(t, [[0, 0], [.2, 0], [.55, 1], [.66, 1], [.7, 0], [1, 0]]), up = key(t, [[0, .6], [.2, 1], [.8, 1], [1, .6]]); return { w2: mm(T(.1, 1.12 + up * .28, .5), R(-.18, .1)), hl: [.1, .17 + up * .28, .5], hr: [-.05 - d * .06, .17 + up * .27, .42 - d * .42], chest: [0, -.75, 0], head: [-.05, .7, 0], legs: [-.25, .1, .25, .1, .14] }; },
  gu: t => { const k = key(t, [[0, 0], [.03, 1], [.12, .25], [.2, 0], [1, 0]]); return { w: mm(T(-.1, 1.44 + k * .02, .1 - k * .07), R(-k * .07)), gR: [0, -.03, 0], gL: [0, 0, .36], chest: [0, -.35, 0], head: [.05, .25, -.1], legs: [-.3, .15, .28, .1, .1], root: [0, -.02, 0] }; },
  jv: t => { const a = key(t, [[0, 0, 1.4], [.45, -.5, 1.55], [.6, .5, 1.3], [.8, .3, 1.2], [1, 0, 1.4]]); return { w: mm(T(-.24, 1.55, a[0]), R(t > .6 && t < .97 ? 1.3 : a[1])), gR: [0, 0, 0], hl: [.28, .35, .3 - a[0] * .4], chest: [a[0] * .25, -a[0] * .9 - .3, 0], legs: [-.45, .2, .4, .2, .1] }; },
  lz: t => { const k = key(t, [[0, 0], [.03, 1], [.2, 0], [1, 0]]); return { w: mm(T(-.17, 1.5, .04 - k * .06), R(-.02 - k * .05)), gR: [0, -.16, .1], gL: [.02, -.14, .32], root: [0, -.36, 0], legs: [-1.45, 1.35, .05, 1.45, .12], chest: [.02, 0, 0] }; },
  mg: t => { const k = (Math.floor(t * 8) % 2) * .012; return { w: mm(T(-.1, .9, .24 - k), R(0)), gR: [0, -.03, -.02], gL: [.06, -.02, .1], root: [0, -.38, 0], legs: [-1.5, 1.4, .05, 1.5, .14], chest: [.22, 0, 0], head: [-.12, 0, 0] }; },
};
const WORKC = {
  chop: t => { const a = key(t, [[0, .9, -.9], [.35, -.3, -1.1], [.5, 1.55, .5], [.62, 1.5, .45], [1, .9, -.9]]); return { w: mm(T(-.05 + a[1] * .12, 1.12, .34), R(1.35, a[1] * .9, a[0] * .25)), gR: [0, -.1, 0], gL: [0, .16, 0], chest: [.12, a[1] * .55, 0], legs: [-.35, .2, .3, .12, .16] }; },
  mine: t => { const a = key(t, [[0, .2], [.4, -1.2], [.58, 2.0], [.7, 1.9], [1, .2]]); return { w: mm(T(-.04, 1.28 - Math.max(0, a) * .2, .25 + Math.max(0, a) * .05), R(a)), gR: [0, .12, 0], gL: [0, -.14, 0], chest: [.1 + Math.max(0, a) * .22, 0, 0], legs: [-.35, .3, .3, .15, .16], root: [0, -.05, 0] }; },
  hoe: t => { const a = key(t, [[0, 1.3], [.4, .5], [.6, 2.1], [.8, 2.3], [1, 1.3]]); return { w: mm(T(-.03, 1.06, .3), R(a)), gR: [0, -.16, 0], gL: [0, .2, 0], chest: [.35, 0, 0], legs: [-.35, .25, .25, .1, .14], root: [0, -.05, 0], head: [.1, 0, 0] }; },
  hammer: t => { const a = key(t, [[0, .9], [.4, -.5], [.55, 1.7], [.7, 1.5], [1, .9]]); return { w: mm(T(-.18, 1.25, .28), R(a)), gR: [0, 0, 0], hl: [.16, .12, .38], chest: [.15, .1, 0], legs: [-.3, .2, .25, .12, .12] }; },
  carry: t => ({ ...{ legs: step(t, .45), root: [0, bob(t, .03), 0] }, hr: [-.13, .18, .28], hl: [.13, .18, .28], chest: [-.06, 0, 0], w: mm(T(0, .2, -.9), R(0)) }),
  pick: t => { const a = S(t * 2 * PI); return { hr: [-.12, .05 + a * .1, .42], hl: [.12, .05 - a * .1, .42], chest: [.55, 0, 0], legs: [-.7, .8, .1, .5, .12], root: [0, -.16, 0], w: mm(T(0, .1, -.6), R(0)) }; },
};
// riders sit: legs forward and apart
const SEAT = [0, .62, -.08], RIDE = [-.95, 1.0, -.95, 1.0, .42];
const clips = { man: {}, rider: {}, cart: {}, mach: {}, deer: {} };
for (const k of Object.keys(HOLD)) { clips.man['idle_' + k] = [16, 2.4, t => man({ legs: stand, head: [0, S(t * 6.283) * .25, 0], ...HOLD[k](t, 0) })]; clips.man['walk_' + k] = [16, .95, t => man({ legs: step(t), root: [0, bob(t, .035), 0, .04], chest: [.03, S(t * 2 * PI) * .09, 0], ...HOLD[k](t, 1) })]; clips.man['run_' + k] = [14, .62, t => man({ legs: step(t, .85), root: [0, bob(t, .07), 0, .2], chest: [.08, S(t * 2 * PI) * .16, 0], ...HOLD[k](t, 1) })]; }
for (const k of Object.keys(ATT)) clips.man['att_' + k] = [20, 1, t => man(ATT[k](t))];
for (const k of Object.keys(WORKC)) clips.man[k] = [20, k === 'carry' ? 1 : 1.25, t => man(WORKC[k](t))];
clips.man.die1 = [16, 1.1, t => { const f = Math.min(1, t * 1.35), a = f * f * 1.5; return man({ root: [0, -.86 * ease(f) + (f > .99 ? 0 : 0), -.45 * f, -a], legs: [-.2 * f, .35 * f, .15, .5 * f, .14], hr: [-.45 * f - .2, .2 * f, .2], hl: [.5 * f + .2, .25 * f, .1], head: [.2, .3 * f, 0], w: mm(T(-.55 * f - .2, 1 - .96 * ease(f), .25), R(1.55 * f + .2, .9 * f)) }); }];
clips.man.die2 = [16, 1.0, t => { const f = Math.min(1, t * 1.3), a = f * f * 1.5; return man({ root: [.1 * f, -.86 * ease(f), .5 * f, a, .4 * f], legs: [.15 * f, .2, -.3 * f, .6 * f, .1], hr: [-.35, .45 * f, .15], hl: [.35, .5 * f, .1], head: [-.3 * f, .5 * f, 0], w: mm(T(-.4 * f - .2, 1 - .96 * ease(f), .5), R(1.5 * f + .2, -.8 * f)) }); }];
const onH = (h, o) => { const M = man({ root: [0, 0, 0], legs: RIDE, ...o }, mm(h[0], T(SEAT[0], SEAT[1] - .95 - .07, SEAT[2]))); return [...M, ...h]; };
const RH = { sw: HOLD.sw, sp: t => ({ w: mm(T(-.3, 1.15, .1), R(.25)), gR: [0, 0, 0], hl: [.15, .1, .3] }) };
for (const k of ['sw', 'sp']) {
  clips.rider['idle_' + k] = [16, 3, t => onH(horse(t, 0), RH[k](t, 0))]; clips.rider['walk_' + k] = [16, .56, t => onH(horse(t, 1), { chest: [.16 + S(t * 6.28) * .05, 0, 0], ...RH[k](t, 0) })];
  clips.rider['att_' + k] = [20, 1, t => { const a = ATT[k](t); return onH(horse(t, 0, { nod: -.15, rx: -.05 - S(t * PI) * .06 }), { ...a, legs: RIDE, root: [0, 0, 0] }); }]; }
clips.rider.die1 = [16, 1.2, t => { const f = Math.min(1, t * 1.3), e = ease(f), h = horse(0, 0, { rz: 1.45 * e, y: -.95 * e, legs: [.3 * f, -.3 * f, .4 * f, -.2 * f], nod: .2 * f }); return [...man({ root: [-.7 * e - .2, -.4 - .48 * e + (1 - f) * 1.0, .3 * f, -1.45 * e, .6 * e], legs: [-.3, .6, .1, .7, .3], hr: [-.5, .2, .1], hl: [.5, .2, .1], w: mm(T(-1.1, 1.1 * (1 - e) + .05, .4), R(1.55 * e)) }), ...h]; }];
clips.rider.die2 = clips.rider.die1;
// chariot: the rider rig plus wheels (25) and platform (26)
const CARTZ = -2.25, cart = (t, g, o) => { const h = horse(t, g), b = g ? S(t * 2 * PI * 2) * .025 : 0; return [...man({ legs: [-.1, .15, .2, .15, .16], ...o }, T(.22, .66 + b, CARTZ)), ...h, mm(T(0, .55, CARTZ), R(g ? t * 2 * PI * 2 / 6 * 6 : 0)), T(0, .55 + b, CARTZ)]; };
clips.cart.idle_bo = [16, 3, t => cart(t, 0, HOLD.bo(t, 0))]; clips.cart.walk_bo = [16, .6, t => cart(t, 1, HOLD.bo(t, 0))]; clips.cart.att_bo = [20, 1, t => cart(t, 0, ATT.bo(t))]; clips.cart.die1 = clips.cart.die2 = [16, 1.2, t => { const d = clips.rider.die1[2](t), e = ease(Math.min(1, t * 1.3)); return [...d, mm(T(0, .55 - .1 * e, CARTZ), R(0, 0, .5 * e)), mm(T(0, .55 - .2 * e, CARTZ), R(0, 0, .5 * e))]; }];
// deer use the horse bones only
clips.deer.idle = [24, 5, t => horse(t, 0, { nod: key(t, [[0, 0], [.2, 1.5], [.75, 1.5], [.9, -.1], [1, 0]]) })]; clips.deer.walk = [16, 1.1, t => horse(t, 2)];
// machines: 0 body, 1 turret (turned in the shader), 2 barrel or arm, 3 front wheels, 4 rear wheels, 5 rotor, 6 tail rotor, 7 extra
export const PIV = {}; const spin = (i, t, n) => mm(T(...PIV.cur[i]), R(t * 2 * PI * n));
const mach = (p, f) => t => { const M = []; for (let i = 0; i < 8; i++) M[i] = T(...(p[i] || [0, 0, 0])); f && f(M, t, p); return M; };
// pivots per machine, shared by the modeller and the clips. Turreted: bones 1 and 2 turn around pivot 1
export const MACH = {
  ram: [[0, 0, 0], , [0, 1.55, 0], [0, .5, 1.3], [0, .5, -1.3]], cat: [[0, 0, 0], , [0, 1.05, .1], [0, .5, 1.1], [0, .5, -1.1]], trb: [[0, 0, 0], , [0, 4.6, 0], [0, .45, 1.6], [0, .45, -1.6], , , [0, 4.6, 0]],
  can: [[0, 0, 0], , [0, 1.0, .1], [0, .62, .1], [0, .62, .1]], how: [[0, 0, 0], , [0, 1.15, .1], [0, .55, .1], [0, .55, .1]], sup: [[0, 0, 0], , , [0, .5, 1.5], [0, .55, -1]], trk: [[0, 0, 0], , , [0, .48, 1.75], [0, .48, -1.35]], arm: [[0, 0, 0], [0, 1.72, -.15], [0, 1.95, .3], [0, .5, 1.35], [0, .5, -1.25]],
  tk5: [[0, 0, 0], [0, 1.55, .15], [0, 1.85, .95]], ifv: [[0, 0, 0], [0, 1.85, -.2], [0, 2.05, .5]], mbt: [[0, 0, 0], [0, 1.5, -.1], [0, 1.82, 1.2]], spg: [[0, 0, 0], [0, 1.8, -.9], [0, 2.3, .5]], flk: [[0, 0, 0], [0, 1.35, -.9], [0, 1.85, -.9], [0, .48, 1.75], [0, .48, -1.35]], sam: [[0, 0, 0], [0, 1.6, -1.1], [0, 2.1, -1.1], [0, .5, 1.9], [0, .5, -1.3]],
  bpl: [[0, 0, 0], , , , , [0, 1.1, 2.35]], jet: [[0, 0, 0]], hel: [[0, 0, 0], , , , , [0, 2.75, .1], [.18, 2.15, -4.3]],
};
export const MROW = {};
for (const [id, p] of Object.entries(MACH)) {
  const wh = (n) => (M, t) => { for (const i of [3, 4]) if (p[i]) M[i] = mm(T(...p[i]), R(t * 2 * PI * n)); }, roll = (M, t) => { M[0] = mm(M[0], T(0, Math.abs(S(t * 12.566)) * .012, 0)); wh(1)(M, t); }; const c = clips[id] = {}; const rotor = (M, t) => { if (p[5]) M[5] = mm(T(...p[5]), id === 'bpl' ? R(0, 0, t * 2 * PI) : R(0, t * 2 * PI)); if (p[6]) M[6] = mm(T(...p[6]), R(t * 2 * PI)); };
  c.idle = [id === 'hel' || id === 'bpl' ? 12 : 1, id === 'hel' ? .24 : id === 'bpl' ? .14 : 1, mach(p, id === 'hel' || id === 'bpl' ? rotor : null)]; c.walk = p[3] ? [12, 1, mach(p, roll)] : c.idle;
  c.att = id === 'ram' ? [20, 1, mach(p, (M, t) => { M[2] = mm(T(...p[2]), T(0, 0, key(t, [[0, 0], [.45, -.9], [.6, 1.1], [.75, .3], [1, 0]]))); })]
    : id === 'cat' ? [24, 1, mach(p, (M, t) => { M[2] = mm(T(...p[2]), R(key(t, [[0, 0], [.03, 1.5], [.2, 1.45], [.85, 0], [1, 0]]))); })]
    : id === 'trb' ? [24, 1, mach(p, (M, t) => { const a = key(t, [[0, 0], [.07, 2.4], [.16, 2.1], [.3, 2.25], [.9, 0], [1, 0]]); M[2] = mm(T(...p[2]), R(a)); M[7] = mm(M[2], mm(T(0, 0, 1.5), mm(R(-a), T(0, 0, -1.5)))); })]
    : id === 'can' ? [20, 1, mach(p, (M, t) => { const k = key(t, [[0, 0], [.04, -.8], [.5, 0], [1, 0]]); for (let i = 0; i < 5; i++) M[i] = mm(T(0, 0, k), M[i]); })]
    : p[2] ? [20, 1, mach(p, (M, t) => { const k = key(t, [[0, 0], [.03, id === 'flk' ? -.14 : -.42], [.3, 0], [1, 0]]); M[2] = mm(M[2], T(0, 0, k)); })] : c.idle;
}
// builds the texture data: 3 texels (rows of a 3x4 matrix) per bone, one line per frame
export function bakeClips() {
  const list = [], W = 27 * 3, index = {}; let rows = 0; for (const [rig, cs] of Object.entries(clips)) { index[rig] = {}; for (const [n, [f, dur, fn]] of Object.entries(cs)) { index[rig][n] = { row: rows, n: f, dur }; list.push([rows, f, fn, rig]); rows += f + 1; } }
  const data = new Float32Array(W * rows * 4); const bind = rig => rig === 'man' ? MAN : rig === 'deer' ? HORSE : rig === 'rider' ? [...MAN, ...HORSE] : rig === 'cart' ? [...MAN.map(p => [p[0], p[1], p[2]]), ...HORSE, [0, .55, CARTZ], [0, .55, CARTZ]] : Array.from({ length: 8 }, (_, i) => MACH[rig][i] || [0, 0, 0]);
  for (const [row, f, fn, rig] of list) { const piv = bind(rig); for (let k = 0; k <= f; k++) { const M = fn(rig && /^die/.test('') ? 1 : k / f); for (let b = 0; b < M.length; b++) { const m = mm(M[b], T(-piv[b][0], -piv[b][1], -piv[b][2])), o = ((row + k) * W + b * 3) * 4; for (let i = 0; i < 12; i++) data[o + i] = m[i]; } } } return { data, W, rows, index };
}
export const SEATY = SEAT;
