import * as THREE from 'three/webgpu';
import { smoothstep } from './ss.js';
import { ENV as E } from './env.js';
import { Fn, vec2, vec3, vec4, float, int, texture, uv, attribute, positionWorld, positionLocal, normalWorld, normalLocal, cameraPosition, cameraViewMatrix, reflector, screenUV, screenCoordinate, interleavedGradientNoise, mix, max, min, abs, sign, dot, normalize, clamp, fract, floor, sin, cos, exp, pow, hash, normalMap, triplanarTexture, uniform, time, Loop, If, vertexColor, frontFacing, cross, step, reflect, faceDirection, instanceIndex, varying } from 'three/tsl';

export const LAYER_GROUND = 1, LAYER_NOREFLECT = 2, LAYER_REFLECT = 3;
const TL = new THREE.TextureLoader(), loadT = u => TL.loadAsync(u);
export const TEX = {};
export async function loadTextures(slots, aniso, base = './textures/', leaf = base) {
  await Promise.all(slots.map(async s => {
    const [c, n, r] = await Promise.all(['c', 'n', 'r'].map(k => loadT(`${base}${s}_${k}.webp`)));
    c.colorSpace = THREE.SRGBColorSpace;
    for (const t of [c, n, r]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; }
    TEX[s] = { c, n, r };
  }));
  const [lc, ln] = await Promise.all([loadT(leaf + 'leaf/leaf_color.webp'), loadT(leaf + 'leaf/leaf_normal.webp')]);
  lc.colorSpace = THREE.SRGBColorSpace; lc.anisotropy = ln.anisotropy = aniso; lc.flipY = ln.flipY = false; lc.wrapS = lc.wrapT = ln.wrapS = ln.wrapT = THREE.RepeatWrapping; TEX.leaf = { c: lc, n: ln };
  TEX.noise = noiseTexture();
}
function noiseTexture(N = 256) {           // 4 independent tileable fbm channels
  const d = new Uint8Array(N * N * 4); let seed = 9; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let ch = 0; ch < 4; ch++) {
    const a = new Float32Array(N * N); let w = 1, tot = 0;
    for (let o = 0, f = 4; o < 6; o++, f *= 2, w *= .52) {
      const g = Array.from({ length: f * f }, rnd), S = t => t * t * (3 - 2 * t); tot += w;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const u = x / N * f, v = y / N * f, i = u | 0, j = v | 0, fu = S(u - i), fv = S(v - j), G = (p, q) => g[(q % f) * f + p % f];
        a[y * N + x] += w * ((G(i, j) * (1 - fu) + G(i + 1, j) * fu) * (1 - fv) + (G(i, j + 1) * (1 - fu) + G(i + 1, j + 1) * fu) * fv);
      }
    }
    for (let i = 0; i < N * N; i++) d[i * 4 + ch] = Math.max(0, Math.min(255, ((a[i] / tot - .5) * 1.9 + .5) * 255));
  }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
const nz = (p, s) => texture(TEX.noise, p.mul(s));
const toView = n => normalize(cameraViewMatrix.mul(vec4(n, 0)).xyz);

export function makeMaterials(lights, opts) {
  const M = { lights }, city = o => lights.node(o);
  // ------------------------------------------------ planar reflection shared by every ground surface
  const plane = new THREE.Object3D(); plane.rotation.x = -Math.PI / 2; plane.position.y = .012; M.reflectorTarget = plane;
  const refl = reflector({ target: plane, resolutionScale: opts.reflScale, generateMipmaps: true, bounces: false });
  const base = refl.reflector, gv = base.getVirtualCamera.bind(base);
  base.getVirtualCamera = cam => { const v = gv(cam); v.layers.set(0); v.layers.enable(LAYER_REFLECT); return v; };
  M.wet = E.wet; const day = E.day, dn = (a, b) => mix(vec3(...a), vec3(...b), day);
  const reflection = (rough, N, strength = 1, dry = 0) => Fn(() => {
    // rough wet surfaces stretch reflections toward the viewer: smear along screen Y, a little along X
    const suv = vec2(screenUV.x.oneMinus(), screenUV.y), dist = cameraPosition.sub(positionWorld).length();
    const j = interleavedGradientNoise(screenCoordinate.xy).sub(.5), d = vec2(N.x, N.z).mul(.09).div(dist.mul(.08).add(1));
    const V = normalize(cameraPosition.sub(positionWorld)), nv = max(V.y, .02);
    const span = rough.mul(rough).mul(.95).add(rough.mul(.05)), n = opts.reflTaps, s = vec3(0).toVar();
    const lod = clamp(rough.mul(7.5), 0, 5);
    for (let i = 0; i < n; i++) { const t = float((i + .5) / n * 2 - 1).add(j.mul(2 / n)); s.addAssign(min(refl.sample(suv.add(d).add(vec2(j.mul(rough).mul(.05).mul(i % 2 ? 1 : -1), t.mul(span).mul(.62)))).level(lod).rgb, vec3(5.5)).mul(float(1).sub(t.mul(t).mul(.75)))); }
    s.divAssign(n * .75);
    const F = float(.022).add(float(.978).mul(pow(float(1).sub(nv), 5))).mul(float(1).sub(rough.mul(.55)));
    return s.mul(F).mul(strength).mul(max(M.wet, E.pool).mul(1 - dry).add(dry)).mul(day.mul(-.38).add(1));
  })();
  // ------------------------------------------------ ground
  const ground = ({ slot, scale, rot = 0, tint = [1, 1, 1], tintDay = null, meadow = 0, puddle = 0, wetRough = .5, dark = .5, normal = 1, bump = .35, refl: rs = 1.5, paint = false, crackle = 0 }) => {
    const m = new THREE.MeshStandardNodeMaterial(), T = TEX[slot], c = Math.cos(rot), s = Math.sin(rot);
    const p = positionWorld.xz, g = vec2(p.x.mul(c).sub(p.y.mul(s)), p.x.mul(s).add(p.y.mul(c))).mul(scale);
    const big = nz(p, 1 / 23).toVar(), mid = nz(p, 1 / 5.3).toVar(), g2 = g.mul(.37).add(vec2(.31, .77));
    const orm = texture(T.r, g).toVar(), hgt = orm.b;
    // puddles sit in low, broad dips and break up along the aggregate
    const pud = puddle ? smoothstep(.0, .11, big.r.mul(.68).add(mid.g.mul(.32)).sub(float(1).sub(E.pool.mul(puddle))).sub(hgt.sub(.5).mul(.07))).toVar() : float(0);
    const film = mix(float(.62), float(1), smoothstep(.3, .66, big.b)).mul(M.wet);
    let a = texture(T.c, g).rgb; if (crackle) a = mix(a, texture(T.c, g2).rgb, .45);
    a = a.mul(tintDay ? dn(tint, tintDay) : vec3(...tint)); if (meadow) { // winter meadow: lush and dry patches, clover, and here and there anemones and chrysanthemums
      const lush = smoothstep(.35, .7, big.r), q = p.mul(3.1), id = floor(q), f = fract(q).sub(.5), h = hash(id.x.add(id.y.mul(131)).add(9000)), o = vec2(hash(id.x.mul(7).add(id.y.mul(57)).add(4000)), hash(id.x.mul(17).add(id.y.mul(29)).add(7000))).sub(.5).mul(.6), dst = cameraPosition.sub(positionWorld).length(), bed = smoothstep(.56, .66, nz(p, 1 / 31).a), dot_ = smoothstep(.17, .09, f.sub(o).length()).mul(step(mix(float(.995), float(.62), bed), h)).mul(smoothstep(70, 20, dst)), kind = hash(id.x.mul(5).add(id.y.mul(3)).add(100));
      a = a.mul(mix(vec3(1.12, 1.03, .74), vec3(.84, 1.08, .74), lush.mul(.75).add(.25))); a = mix(a, a.mul(vec3(1.9, 1.75, .7)), bed.mul(smoothstep(20, 90, dst)).mul(.35)); a = mix(a, kind.lessThan(.55).select(vec3(.85, .62, .03), kind.lessThan(.82).select(vec3(.72, .03, .03), vec3(.75, .73, .7))).mul(day.mul(.8).add(.2)), dot_); }
    a = a.mul(mix(.72, 1.18, mid.r)).mul(mix(.86, 1.1, big.g));
    if (crackle) { // tar-sealed cracks and patched trenches
      const cr = smoothstep(.022, .006, abs(mid.b.sub(.5))).mul(smoothstep(.52, .62, big.a)); a = a.mul(float(1).sub(cr.mul(.6)));
    }
    let rgh = mix(orm.g, orm.g.mul(wetRough), film);
    if (paint) { a = mix(a, vec3(...paint), smoothstep(.42, .72, hgt.mul(.55).add(mid.a.mul(.8))).mul(.9)); rgh = rgh.mul(.82); }
    m.colorNode = vec4(a.mul(mix(float(1), float(dark), film)).mul(mix(float(1), float(.62), pud)).mul(orm.r), 1);
    const rr = clamp(mix(rgh, float(.035), pud), .03, 1).toVar(); m.roughnessNode = rr; m.metalnessNode = float(0);
    const nm = texture(T.n, g).xy.mul(2).sub(1), rings = (sc, sd) => { const q = p.mul(sc).add(sd), id = floor(q), f = fract(q).sub(.5), h = hash(id.x.add(id.y.mul(157)).add(3000 + sd * 99)), ph = fract(time.mul(1.5).add(h.mul(7))), o = vec2(hash(id.x.mul(3).add(id.y.mul(41)).add(floor(time.mul(1.5).add(h.mul(7))).mul(13)).add(2000)), h).sub(.5).mul(.5), v = f.sub(o), l = v.length().max(.001), w = l.sub(ph.mul(.42)); return v.div(l).mul(sin(w.mul(46))).mul(smoothstep(.09, .0, abs(w))).mul(ph.oneMinus()); }, rip = nz(p.add(time.mul(vec2(.05, .03).mul(E.wind.mul(1.5).add(.4)))), .9).xy.sub(.5).mul(.035).mul(E.wind.mul(.8).add(.6)).add(puddle && !opts.phone ? rings(2.6, .3).add(rings(4.1, .7)).mul(E.rain).mul(.16) : puddle ? rings(2.6, .3).mul(E.rain).mul(.2) : vec2(0));
    const nx = nm.x.mul(c).add(nm.y.mul(s)), nyy = nm.y.mul(c).sub(nm.x.mul(s));
    const k = mix(float(normal), float(0), pud).mul(float(1).sub(film.mul(.35)));
    const Nw = normalize(vec3(nx.mul(k).add(rip.x.mul(pud)), 1, nyy.negate().mul(k).add(rip.y.mul(pud)))).toVar();
    m.normalNode = toView(Nw);
    m.emissiveNode = city({ spec: smoothstep(.07, .24, rr) }).add(reflection(rr, vec3(Nw.x.mul(bump), Nw.y, Nw.z.mul(bump)), rs));
    m.envMapIntensity = 0; return m;
  };
  M.asphalt = ground({ slot: 'asphalt', scale: 1 / 3, tint: [.86, .86, .95], tintDay: [1.15, 1.13, 1.12], puddle: .435, wetRough: .4, dark: .36, normal: .9, crackle: 1 });
  M.service = ground({ slot: 'asphalt', scale: 1 / 3, rot: .5, tint: [1.05, 1.03, 1.08], tintDay: [1.5, 1.44, 1.36], puddle: .45, wetRough: .55, dark: .55, normal: .9, crackle: 1 });
  M.walk = ground({ slot: 'pavers', scale: 1 / 2.5, tint: [1.15, 1.2, 1.3], tintDay: [2.1, 1.95, 1.75], puddle: .4, wetRough: .4, dark: .42, normal: .9, refl: .95 });
  M.plaza = ground({ slot: 'plaza', scale: 1 / 1.8, rot: .3, tint: [.95, .98, 1.05], tintDay: [1.35, 1.27, 1.14], puddle: .4, wetRough: .42, dark: .45, normal: .8, refl: .95 });
  M.path = ground({ slot: 'pavers', scale: 1 / 2.5, rot: .8, tint: [1.5, 1.15, .95], tintDay: [2.4, 1.85, 1.35], puddle: .36, wetRough: .55, dark: .6 });
  M.grass = ground({ slot: 'grass', scale: 1 / 2, tint: [.22, .36, .22], tintDay: [.78, 1.12, .5], meadow: 1, wetRough: .85, dark: .7, normal: 1.2, refl: .06 });
  M.paint = ground({ slot: 'asphalt', scale: 1 / 3, tint: [.86, .86, .95], puddle: .435, wetRough: .5, dark: .66, normal: .8, paint: [.6, .6, .57] });
  M.paint.polygonOffset = true; M.paint.polygonOffsetFactor = -2; M.paint.polygonOffsetUnits = -2;
  // kerb stones, painted per vertex (grey / red-white / blue-white, as on Israeli streets)
  { const m = M.curb = new THREE.MeshStandardNodeMaterial(), T = TEX.concrete, u = uv(), n = nz(positionWorld.xz.add(positionWorld.y), .6);
    const joint = smoothstep(.0, .016, abs(fract(u.x).sub(.5)).sub(.5).negate()), wear = smoothstep(.32, .5, n.r.add(texture(T.r, u.mul(1.4)).b.mul(.25)));
    const conc = texture(T.c, u.mul(vec2(.8, 1.6))).rgb.mul(3.4), pc = attribute('paintc', 'vec4'), odd = step(.5, fract(u.x.mul(.5)));
    const col = mix(conc, mix(pc.rgb, vec3(.7, .7, .67), odd), wear.mul(pc.a).mul(.92)).mul(day.mul(.35).add(1));
    m.colorNode = vec4(col.mul(joint.mul(.7).add(.3)).mul(.62), 1); m.roughnessNode = float(.38); m.normalNode = normalMap(texture(T.n, u.mul(vec2(.8, 1.6))), vec2(.5)); m.emissiveNode = city(); }
  { const m = M.water = new THREE.MeshStandardNodeMaterial(), p = positionWorld.xz, w = nz(p.add(time.mul(.25)), .11).xy.sub(.5).add(nz(p.sub(time.mul(.18)), .31).zw.sub(.5).mul(.6)).mul(.16), N = normalize(vec3(w.x, 1, w.y)).toVar();
    m.colorNode = vec4(dn([.006, .012, .014], [.03, .075, .07]), 1); m.roughnessNode = float(.06); m.normalNode = toView(N); m.emissiveNode = city().add(reflection(float(.07), N, 1.1, 1)); }
  // ------------------------------------------------ facade
  const tint = vertexColor().rgb;
  { const m = M.plaster = new THREE.MeshStandardNodeMaterial({ envMapIntensity: 0 }), T = TEX.plaster, u = uv(), P = positionWorld, h = P.x.add(P.z);
    const st = nz(vec2(h.mul(.42), P.y.mul(.018)), 1).toVar(), bl = nz(vec2(h, P.y), .055).toVar(), fine = nz(vec2(h, P.y), .4);
    const streak = smoothstep(.52, .8, st.r).mul(smoothstep(.3, .62, bl.g)).toVar(), base = exp(P.y.sub(.15).max(0).mul(-1.5)).toVar();
    let c = texture(T.c, u.mul(.5)).rgb.div(vec3(.442, .403, .342)).mul(.8).mul(tint);
    c = c.mul(mix(.8, 1.06, bl.r)).mul(mix(vec3(1), vec3(.56, .52, .46), streak.mul(.75))).mul(mix(vec3(1), vec3(.45, .42, .38), base.mul(fine.r.mul(.6).add(.5))));
    m.colorNode = vec4(mix(c, mix(vec3(dot(c, vec3(.3, .6, .1))), c, 1.12).mul(1.12).max(0), day), 1); m.roughnessNode = clamp(texture(T.r, u.mul(.5)).g.mul(.86).sub(streak.mul(.22)).sub(base.mul(.35)), .2, 1); m.normalNode = normalMap(texture(T.n, u.mul(.5)), vec2(1.2)); m.emissiveNode = city({ spec: .8 }); }
  { const m = M.stone = new THREE.MeshStandardNodeMaterial(), T = TEX.stone, u = uv().mul(1 / 3);
    m.colorNode = vec4(texture(T.c, u).rgb.mul(tint).mul(mix(.75, 1.1, nz(vec2(positionWorld.x.add(positionWorld.z), positionWorld.y), .07).r)), 1); m.roughnessNode = texture(T.r, u).g.mul(.6); m.normalNode = normalMap(texture(T.n, u), vec2(1)); m.emissiveNode = city(); }
  { const m = M.roof = new THREE.MeshStandardNodeMaterial(); const u = positionWorld.xz.mul(.3); m.colorNode = vec4(texture(TEX.concrete.c, u).rgb.mul(1.8).mul(mix(vec3(1), vertexColor().rgb.mul(3.2), day)), 1); m.roughnessNode = float(.6); m.emissiveNode = city(); }
  { const m = M.trim = new THREE.MeshStandardNodeMaterial(); m.colorNode = vec4(tint, 1); m.roughnessNode = float(.42); m.metalnessNode = float(.25); m.emissiveNode = city(); m.side = THREE.DoubleSide; }
  { const m = M.shutter = new THREE.MeshStandardNodeMaterial(), u = uv(), v = u.y.div(.046), f = fract(v), prof = sin(f.mul(Math.PI)), far = smoothstep(14, 34, cameraPosition.sub(positionWorld).length());
    m.colorNode = vec4(tint.mul(mix(mix(.25, 1, smoothstep(.02, .22, f)), .86, far)).mul(mix(.78, 1.05, nz(vec2(positionWorld.x.add(positionWorld.z).mul(.5), positionWorld.y.mul(.2)), .5).r)), 1);
    m.roughnessNode = float(.48); const N = normalWorld; m.normalNode = toView(normalize(N.add(vec3(0, 1, 0).mul(f.sub(.45).mul(1.5).mul(far.oneMinus()))))); m.emissiveNode = city(); }
  { // roll-down steel shop shutter
    const m = M.roll = new THREE.MeshStandardNodeMaterial(), f = fract(uv().y.div(.085)), n = nz(uv(), .3); m.colorNode = vec4(tint.mul(mix(.35, 1, smoothstep(0, .2, f))).mul(mix(.6, 1.1, n.r)), 1); m.metalnessNode = float(.55); m.roughnessNode = mix(float(.32), float(.6), n.g); m.normalNode = toView(normalize(normalWorld.add(vec3(0, 1, 0).mul(cos(f.mul(Math.PI * 2)).mul(.45))))); m.emissiveNode = city(); }
  { // everything beyond the detailed blocks: vertex colour with the plaster's broad staining
    const m = M.far = new THREE.MeshStandardNodeMaterial({ envMapIntensity: 0 }), P = positionWorld, h = P.x.add(P.z), st = nz(vec2(h.mul(.42), P.y.mul(.018)), 1), bl = nz(vec2(h, P.y), .055); m.colorNode = vec4(tint.mul(.78).mul(mix(.8, 1.06, bl.r)).mul(mix(vec3(1), vec3(.62, .58, .52), smoothstep(.52, .8, st.r).mul(smoothstep(.3, .62, bl.g)).mul(.75))), 1); m.roughnessNode = float(.8); m.emissiveNode = city({ spec: 0 }); }
  { // horizon silhouettes: walls and lit windows straight from the shader (uv in metres)
    const m = M.skyline = new THREE.MeshStandardNodeMaterial({ envMapIntensity: 0 }), u = uv(), c = vec2(u.x.div(3.5), u.y.sub(.2).div(3.1)), id = floor(c), f = fract(c), r = hash(id.x.mul(17).add(id.y.mul(131)).add(777)), r2 = hash(id.x.mul(41).add(id.y.mul(23)).add(91)), w = smoothstep(.2, .23, f.x).mul(smoothstep(.8, .77, f.x)).mul(smoothstep(.34, .37, f.y)).mul(smoothstep(.82, .79, f.y)).mul(step(0, u.y)), on = step(.56, r).mul(w);
    m.colorNode = vec4(tint.mul(mix(float(1), float(1.38), day)).mul(mix(float(1), float(.12), w.mul(smoothstep(90, 170, cameraPosition.sub(positionWorld).length())))), 1); m.roughnessNode = float(.9); m.emissiveNode = city({ spec: 0 }).add(mix(vec3(.62, .36, .15), vec3(.42, .5, .62), step(.86, r2)).mul(on).mul(r2.mul(.7).add(.35)).mul(E.room.sub(.1).max(0).mul(1.11)).mul(smoothstep(90, 170, cameraPosition.sub(positionWorld).length()))).add(E.hor.mul(w).mul(.16).mul(smoothstep(90, 170, cameraPosition.sub(positionWorld).length()))); }
  { const m = M.glowdisc = new THREE.MeshBasicNodeMaterial(); m.colorNode = vec4(tint.mul(E.sign), 1); }
  // glass with a ray-traced room behind each pane
  M.makeGlass = (atlas) => {
    const m = M.glass = new THREE.MeshStandardNodeMaterial(); m.colorNode = vec4(.012, .014, .016, 1); m.roughnessNode = float(.07); m.metalnessNode = float(0); m.envMapIntensity = .75;
    const interior = Fn(() => {
      const room = attribute('room', 'vec4'), u = uv(), rw = room.x, rh = room.y, seed = room.z, kind = room.w;
      const N = normalWorld, T = vec3(N.z, 0, N.x.negate()), V = normalize(positionWorld.sub(cameraPosition));
      const rd = vec3(dot(V, T), V.y, max(dot(V, N.negate()), .02)).toVar(), dep = mix(float(3.6), float(5.5), step(1.5, kind));
      const inv = vec3(1).div(max(abs(rd), vec3(1e-4))), tx = mix(u.x, rw.sub(u.x), step(0, rd.x)).mul(inv.x), ty = mix(u.y, rh.sub(u.y), step(0, rd.y)).mul(inv.y), tz = dep.mul(inv.z);
      const t = min(tx, min(ty, tz)), hp = vec3(u, 0).add(rd.mul(t)).toVar();
      const r1 = hash(seed.mul(917)), r2 = hash(seed.mul(613).add(7)), r3 = hash(seed.mul(331).add(3)), shop = step(1.5, kind);
      const warm = mix(mix(vec3(1, .5, .19), mix(vec3(1, .66, .34), vec3(.75, .9, 1), smoothstep(.86, .89, r1)), smoothstep(.35, .5, r1)), vec3(1, .74, .46), shop);
      const wall = mix(vec3(.62, .55, .46), mix(vec3(.5, .56, .55), vec3(.6, .47, .4), r3), r2);
      const cell = mix(floor(r3.mul(11.99)), kind.sub(2).add(12), shop), cx = cell.mod(4), cy = floor(cell.div(4)), q = clamp(vec2(hp.x.div(rw), hp.y.div(rh)), .004, .996);
      const zw = step(tx, min(ty, tz)).mul(shop), qx = mix(q.x, clamp(hp.z.div(dep), .004, .996), zw);
      const back = texture(atlas, vec2(cx.add(qx), float(3).sub(cy).add(q.y)).div(4)).level(clamp(positionWorld.sub(cameraPosition).length().mul(.035), 0, 4)).rgb;
      const isZ = step(tz, min(tx, ty).add(1e-4)), isY = step(ty, min(tx, tz)).mul(isZ.oneMinus());
      const chk = abs(floor(hp.x.mul(2.2)).add(floor(hp.z.mul(2.2))).mod(2)), fc = mix(mix(vec3(.2, .13, .08), mix(vec3(.12, .11, .1), vec3(.55, .52, .46), chk), shop), vec3(.8, .78, .74), step(0, rd.y)), side = mix(wall, back.mul(.85), shop);
      const alb = mix(mix(side, fc, isY), back.mul(mix(wall.mul(1.5), vec3(1), shop)), isZ);
      const lp = vec3(rw.mul(.5), rh.sub(.45), dep.mul(.5)).sub(hp), at = float(1).div(dot(lp, lp).mul(.32).add(.55));
      const lampSpot = isY.mul(step(0, rd.y)).mul(smoothstep(.34, .2, lp.xz.length())).mul(5);
      const tv = step(.86, r2).mul(shop.oneMinus()), flick = sin(time.mul(2.3).add(seed.mul(40))).mul(sin(time.mul(5.1).add(seed.mul(9)))).mul(.25).add(.8);
      const pow_ = mix(mix(float(.7), float(2.2), r3), float(3.2), shop), col = mix(warm, vec3(.35, .55, 1).mul(flick), tv);
      const lit = alb.mul(at).mul(1.35).add(lampSpot).mul(col).mul(pow_).toVar();
      // curtains hang just behind the pane
      const cov = r2.mul(.62).mul(step(.28, r3)).mul(shop.oneMinus()), edge = min(u.x, rw.sub(u.x)).div(rw).mul(2), cur = step(edge, cov), pl = sin(u.x.mul(46).add(sin(u.x.mul(13)).mul(2))).mul(.2).add(.8);
      const cloth = mix(vec3(.62, .5, .38), vec3(.7, .66, .6), r1).mul(pl); lit.assign(mix(lit, col.mul(cloth).mul(.3).mul(pow_), cur));
      return lit.mul(step(.5, kind)).mul(E.room).add(vec3(.004, .005, .007)).add(mix(alb.mul(at).mul(.1), cloth.mul(.42), cur).mul(E.skyUp).mul(.8));
    });
    const NV = max(dot(normalWorld, normalize(cameraPosition.sub(positionWorld))), 0), F = float(.04).add(float(.96).mul(pow(float(1).sub(NV), 5)));
    m.emissiveNode = interior().mul(F.oneMinus()).add(city({ spec: 1 })); return m;
  };
  // ------------------------------------------------ foliage, bark
  const leafy = (light, { a = [.33, .58, .31], b = [.5, .74, .38], a2 = [.46, .64, .3], b2 = [.78, .92, .42], petal = null, sway: sw = 1, h0 = 1.2 } = {}) => {
    const m = new THREE.MeshStandardNodeMaterial({ side: THREE.DoubleSide, alphaTest: .42 }), t = texture(TEX.leaf.c, uv()), n = texture(TEX.leaf.n, uv()).xyz.mul(2).sub(1), v = nz(positionWorld.xz.add(positionWorld.y.mul(.7)), .21);
    let c = t.rgb.mul(mix(dn(a, a2), dn(b, b2), v.r)); if (petal) { const g = dot(t.rgb, vec3(3.4)).add(.17), it = attribute('iA', 'vec4'), k = smoothstep(petal.at, petal.at + .12, nz(uv().mul(3).add(positionLocal.xz.mul(.9)), .7).g.add(v.g.mul(.4))); c = mix(c, (petal.own ? it.rgb : vec3(...petal.c)).mul(g).mul(day.mul(.75).add(.25)), k); }
    m.colorNode = vec4(c, t.a); m.roughnessNode = day.mul(.4).add(.42);
    m.normalNode = toView(normalize(normalWorld.mul(faceDirection).add(vec3(n.x, n.y, n.x.mul(-.6)).mul(.55)))); m.emissiveNode = city(light); m.envMapIntensity = 0;
    const W = E.wind.mul(2).add(.2).mul(sw), sway = sin(time.mul(1.1).add(positionLocal.x.mul(1.3)).add(positionLocal.z)).mul(.018).add(sin(time.mul(2.7).add(positionLocal.y.mul(3)).add(positionLocal.x.mul(5))).mul(.008)).add(E.wind.mul(.012)).mul(W);
    m.positionNode = positionLocal.add(vec3(sway, 0, sway.mul(.6)).mul(smoothstep(h0, h0 + 2.8, positionLocal.y))); m.alphaToCoverage = opts.msaa > 0; return m; }, LF = { wrap: .35, back: .3, spec: .008, cap: .8 };
  M.leaves = { jacaranda: leafy(LF, { petal: { c: [.33, .22, .74], at: .58 } }), poinciana: leafy(LF, { petal: { c: [1.1, .13, .03], at: .55 } }), eucalyptus: leafy(LF, { a: [.4, .52, .4], b: [.55, .66, .5], a2: [.8, .82, .6], b2: [1.15, 1.08, .8], sway: 2.4, h0: 4 }), cypress: leafy(LF, { a: [.2, .36, .2], b: [.26, .44, .24], a2: [.26, .4, .2], b2: [.38, .52, .26], sway: .5 }), citrus: leafy(LF, { a2: [.4, .66, .2], b2: [.62, .86, .28], sway: .5 }), bloom: leafy(LF, { petal: { own: 1, at: .3 }, sway: .7, h0: .6 }) };
  M.foliage = leafy(LF); { // clipped hedge: two layers of leaf sprays wrapped round a box, shaded by their own depth
    const m = M.hedge = new THREE.MeshStandardNodeMaterial({ envMapIntensity: 0 }), p = positionWorld, n = abs(normalWorld), u = n.y.greaterThan(.6).select(p.xz, n.x.greaterThan(n.z).select(p.zy, p.xy)), a = texture(TEX.leaf.c, u.mul(1.15)), b = texture(TEX.leaf.c, u.mul(1.7).add(vec2(.37, .61)).yx), v = nz(p.xz, .23).r; let c = mix(vec3(.016, .034, .014), b.rgb.mul(dn([.42, .72, .36], [.8, 1.35, .45])), b.a); c = mix(c, a.rgb.mul(mix(vec3(.62, 1.15, .52), vec3(.95, 1.5, .7), v)).mul(day.mul(.7).add(1)), a.a.mul(.92)); c = c.add(vec3(.02, .034, .01).mul(day));
    m.colorNode = vec4(c, 1); m.roughnessNode = float(.8); const N = texture(TEX.leaf.n, u.mul(1.15)).xyz.mul(2).sub(1).mul(a.a); m.normalNode = toView(normalize(normalWorld.add(vec3(N.x, N.y, N.x.negate()).mul(.7)))); m.emissiveNode = city({ wrap: .7, spec: .02 }); }
  { const m = M.bark = new THREE.MeshStandardNodeMaterial(), T = TEX.bark, u = positionLocal.xzy; const p = positionLocal;
    const s = vec2(p.x.add(p.z).mul(1.6), p.y.mul(.55)); m.colorNode = vec4(texture(T.c, s).rgb.mul(dn([.72, .86, 1.05], [1.5, 1.45, 1.35])).mul(mix(.45, .95, nz(positionWorld.xz.add(positionWorld.y), .6).r)), 1); m.roughnessNode = float(.62); const bn = texture(T.n, s).xy.mul(2).sub(1), bw = normalWorld; m.normalNode = toView(normalize(bw.add(normalize(vec3(bw.z, .001, bw.x.negate())).mul(bn.x)).add(vec3(0, bn.y, 0)))); m.emissiveNode = city(); }
  // ------------------------------------------------ hard-surface props and vehicles
  M.solid = ({ color = [.5, .5, .5], rough = .5, metal = 0, coat = 0, emissive = null, env = 1, beads = 0, grain = 0, double = false, tex = null }) => {
    const m = coat ? new THREE.MeshPhysicalNodeMaterial({ clearcoat: 1, clearcoatRoughness: .06 }) : new THREE.MeshStandardNodeMaterial();
    const uc = uniform(new THREE.Color(...color)), ur = uniform(rough), um = uniform(metal), ug = uniform(grain); let c = uc; if (tex) c = c.mul(triplanarTexture(texture(TEX[tex].c, vec2(0)), null, null, float(5), positionLocal, normalLocal).rgb.div(vec3(...(tex === 'fabric' ? [.547, .415, .342] : [.091, .094, .087]))));
    const d = nz(positionLocal.xy.add(positionLocal.z), 1.3); c = c.mul(mix(float(1).sub(ug), ug.mul(.3).add(1), d.r));
    m.colorNode = vec4(c, 1); m.roughnessNode = clamp(ur.add(d.g.sub(.5).mul(coat ? .05 : ur.mul(.4).min(.18))), .03, 1); m.metalnessNode = um; m.envMapIntensity = env;
    const ub = uniform(beads);
    if (beads) { // rain beading on paint
      const cellN = p => { const q = p.mul(ub), f = fract(q).sub(.5), id = floor(q), r = hash(id.x.add(id.y.mul(57)).add(1000)), o = vec2(hash(id.x.mul(3).add(id.y.mul(131)).add(500)), r).sub(.5).mul(.5), e = f.sub(o), l = e.length(), rad = r.mul(.26).add(.05); return e.mul(smoothstep(rad, rad.mul(.55), l)).mul(4).mul(step(.35, r)); };
      const an = abs(normalLocal), pl = positionLocal, b = an.y.greaterThan(.6).select(cellN(pl.xz), an.x.greaterThan(.6).select(cellN(pl.zy), cellN(pl.xy))), dist = smoothstep(9, 3, cameraPosition.sub(positionWorld).length());
      m.normalNode = toView(normalize(normalWorld.add(an.y.greaterThan(.6).select(vec3(b.x, 0, b.y), an.x.greaterThan(.6).select(vec3(0, b.y, b.x), vec3(b.x, b.y, 0))).mul(dist).mul(.2))));
    }
    const e = city({ spec: coat ? 1.4 : 1, sky: .3 }); m.emissiveNode = emissive ? e.add(uniform(new THREE.Color(...emissive)).mul(E.lamp.mul(.9).add(.1))) : e; if (double) m.side = THREE.DoubleSide; return m;
  };
  M.blob = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false }); { const q = uv().sub(.5).mul(2), k = smoothstep(1, .35, abs(q.x)).mul(smoothstep(1, .55, abs(q.y))); M.blob.colorNode = vec4(0, 0, 0, k.mul(mix(float(.86), float(.5), E.day))); }
  M.decal = (tex, { rough = .4, glow = .0, alpha = false, dim = 1 } = {}) => { const m = new THREE.MeshStandardNodeMaterial(); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; const t = texture(tex, uv()); m.colorNode = alpha ? t : vec4(t.rgb.mul(dim), 1); m.roughnessNode = float(rough); m.emissiveNode = city().add(t.rgb.mul(glow).mul(E.sign)); if (alpha) { m.transparent = true; } m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -1; return m; };
  for (const k of ['stone', 'roof', 'bark', 'curb', 'water', 'shutter']) M[k].envMapIntensity = 0; for (const k of ['trim', 'roll']) M[k].envMapIntensity = .12;
  /** three only honours envMapIntensity for an explicit envMap, so bind it per material; matte surfaces get none (cheaper too) */
  M.bindEnv = (root, env) => root.traverse(o => { for (const m of [o.material].flat()) if (m?.isMeshStandardMaterial && !m.envMap && m.envMapIntensity > 0) { m.envMap = env; m.needsUpdate = true; } });
  M.reflector = refl; return M;
}
