// The sky: atmosphere, sun, moon, stars, clouds with depth, and what stands on the horizon round Hadera.
import * as THREE from 'three/webgpu';
import { smoothstep } from './ss.js';
import { Fn, vec2, vec3, vec4, float, positionWorld, positionLocal, cameraPosition, normalize, texture, mix, time, max, min, abs, exp, pow, fract, floor, hash, dot, clamp, step, sin, uniform, uniformArray, equirectUV } from 'three/tsl';
import { TEX } from './materials.js';
import { ENV as E } from './env.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
// Orot Rabin power station seen from town: metres east and south of the map's origin, height. Position from the map; spacing is an estimate
const STACKS = [[-4330, -4310, 300], [-4350, -4420, 300], [-4370, -4560, 250], [-4385, -4650, 250]];
const noise = p => texture(TEX.noise, p);
/** everything but the sun's disc. detail 0 = cheap version for reflections on paint and glass */
const atmosphere = (d, detail) => Fn(() => {
  const y = max(d.y, 0), sd = E.sunDir, cs = max(dot(d, sd), 0).toVar(), h = exp(y.mul(-4.6)).toVar(), c = mix(E.zen, E.hor, h).toVar();
  c.addAssign(E.glow.mul(pow(cs, 5).mul(.32).mul(h.mul(.7).add(.3)).add(pow(cs, 48).mul(.55)).add(pow(cs, 420).mul(1.6))));
  const nightClear = mix(vec3(.012, .013, .02), vec3(.0018, .003, .0085), smoothstep(0, .5, d.y)); c.addAssign(nightClear.mul(E.night));
  if (detail) { const q = d.mul(210), id = floor(q), st = smoothstep(.32, .05, fract(q).sub(.5).length()).mul(hash(id.x.add(id.y.mul(71)).add(id.z.mul(163)).add(5000)).greaterThan(.9965).select(1, 0)); c.addAssign(vec3(st.mul(.62)).mul(smoothstep(.05, .4, d.y)).mul(E.stars));
    const m = E.moonDir, mc = dot(d, m), disc = smoothstep(.99978, .99986, mc), mu = noise(d.xy.sub(m.xy).mul(9)).r; c.addAssign(vec3(1, .95, .84).mul(disc.mul(mu.mul(.9).add(.5)).mul(1.5).add(pow(max(mc, 0), 900).mul(.1))).mul(E.stars)); }
  // two decks: heaped cumulus with a lit side, thin streaks above
  const yy = max(d.y, .02), p = d.xz.div(yy.add(.16)), t = E.t, w = vec2(1, .35), q = p.mul(.09).add(w.mul(t.mul(.0014))), n = noise(q).r.mul(.62).add(noise(p.mul(.27).add(w.mul(t.mul(.0024)))).g.mul(.28)).add(noise(p.mul(.8).add(w.mul(t.mul(.004)))).b.mul(.1)).toVar();
  const edge = mix(float(.80), float(.08), E.cover), soft = mix(float(.3), float(.19), E.day), cv = smoothstep(edge, edge.add(soft), n).toVar();
  const n2 = noise(q.add(sd.xz.mul(.022))).r.mul(.62).add(noise(p.mul(.27).add(w.mul(t.mul(.0024))).add(sd.xz.mul(.05))).g.mul(.28)).add(.05), li = clamp(n.sub(n2).mul(3.4).add(.62), 0, 1).mul(cv.mul(-.35).add(1.12)), thin = noise(p.mul(vec2(.035, .16)).add(w.mul(t.mul(.0008)))).a;
  c.assign(mix(c, E.cloudLit.mul(.9), smoothstep(.5, .85, thin).mul(.34).mul(E.day).mul(smoothstep(.02, .3, d.y))));
  const cd = mix(E.cloudDark, E.cloudLit, li).add(E.glow.mul(pow(cs, 14)).mul(cv.oneMinus()).mul(2.6)), cn = mix(vec3(.02, .0195, .026), vec3(.0052, .0072, .0145), smoothstep(0, .55, d.y)).mul(n.mul(1.7)).mul(E.night), cl = cd.add(cn).add(vec3(.7, .78, 1).mul(E.flash).mul(n.mul(1.4)));
  c.assign(mix(c, cl, cv.mul(smoothstep(-.01, .11, d.y).mul(.88).add(.12))));
  return c;
})();
export async function makeSky(scene, renderer, hdr = './textures/night.hdr', size = 256) {
  const m = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false }), d = normalize(positionWorld.sub(cameraPosition)), stacks = uniformArray(STACKS.map(() => new THREE.Vector4(0, 0, 1, 0))), full = Fn(() => {
    const c = atmosphere(d, 1).toVar(), a = normalize(d.xz), y = d.y, east = smoothstep(-.35, .75, a.x), haze = E.fogK.mul(.8).add(E.dust.mul(.55)).add(E.rain.mul(.5)).clamp(0, 1), cs = dot(d, E.sunDir);
    c.addAssign(E.sunCol.mul(smoothstep(.99988, .99995, cs)).mul(2.4)); // the disc itself; clouds dim it through sunCol
    // power station chimneys on the coast, hills of Samaria and Menashe inland, orchards and roofs in front
    for (let i = 0; i < STACKS.length; i++) { const s = stacks.element(i), side = a.x.mul(s.y).sub(a.y.mul(s.x)), fr = step(0, dot(a, s.xy)), taper = mix(1.25, .85, clamp(y.div(s.z), 0, 1)), px = float(.0006), body = smoothstep(s.w.mul(taper).add(px), s.w.mul(taper).sub(px), abs(side)).mul(step(y, s.z)).mul(fr), band = step(.78, y.div(s.z)).mul(step(.5, fract(y.div(s.z).mul(14)))), shade = clamp(side.div(s.w).mul(a.x.mul(E.sunDir.z).sub(a.y.mul(E.sunDir.x)).sign()).mul(.45).add(.6), .1, 1);
      const col = mix(vec3(.62, .6, .57), vec3(.55, .1, .07), band).mul(E.skyUp.mul(.8).add(E.sunCol.mul(shade).mul(.2)).add(vec3(.014, .013, .016).mul(E.night))); c.assign(mix(c, mix(col, E.hor, haze.mul(.75).add(.28)), body.mul(haze.mul(-.9).add(1))));
      const lampR = smoothstep(.0019, .0004, vec2(side, y.sub(s.z.mul(.985))).length()).mul(fr).mul(step(.45, fract(time.mul(.55).add(i * .13)))); c.addAssign(vec3(3, .12, .05).mul(lampR).mul(E.night.mul(.9).add(.1)).mul(haze.oneMinus())); }
    const hn = noise(a.mul(.21).add(.13)).r.mul(.7).add(noise(a.mul(.62)).g.mul(.3)), h1 = east.mul(.05).add(.008).mul(hn.mul(1.3).add(.1)), ground = E.skyUp.mul(.5).add(E.sunCol.mul(.09)).add(vec3(.004, .0045, .007).mul(E.night)); c.assign(mix(c, mix(ground.mul(vec3(.36, .42, .34)), E.hor, haze.mul(.3).add(.62)), smoothstep(h1.add(.0012), h1.sub(.0012), y)));
    const tn = noise(a.mul(3.1)).b.mul(.6).add(noise(a.mul(9)).r.mul(.4)), h2 = tn.mul(.02).add(-.001); c.assign(mix(c, mix(ground.mul(mix(vec3(.12, .2, .07), vec3(.3, .27, .2), smoothstep(.45, .75, noise(vec2(a.x.sub(a.y).mul(2.3), y.mul(34))).a))), E.hor, haze.mul(.45).add(.3)), smoothstep(h2.add(.001), h2.sub(.001), y)));
    return c;
  })();
  m.colorNode = vec4(full, 1);
  const s = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 32), m); s.frustumCulled = false; s.renderOrder = -10; scene.add(s);
  // ---- what paint, glass and metal reflect: the same sky, a band of buildings, the ground, and at night a photographed street
  let map = null; try { map = await new HDRLoader().loadAsync(hdr); map.mapping = THREE.EquirectangularReflectionMapping; } catch { /* the drawn sky still works */ }
  const es = new THREE.Scene(), em = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide }), ed = normalize(positionLocal), wall = noise(normalize(ed.xz).mul(1.7)).g, top = wall.mul(.36).add(.02); let ec = atmosphere(ed, 0);
  const lit = clamp(dot(normalize(vec3(ed.x.negate(), .0, ed.z.negate())), E.sunDir).mul(.8).add(.25), 0, 1); ec = mix(ec, mix(vec3(.62, .56, .47), vec3(.16, .24, .1), step(.55, noise(normalize(ed.xz).mul(4)).r)).mul(E.skyUp.mul(.75).add(E.sunCol.mul(lit).mul(.24))), smoothstep(top.add(.02), top.sub(.02), ed.y)); ec = mix(ec, E.skyDn.mul(.9), smoothstep(.01, -.04, ed.y)); if (map) ec = ec.add(texture(map, equirectUV(ed)).rgb.mul(E.night)); em.colorNode = vec4(min(ec, vec3(60)), 1); es.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 20), em));
  const pm = new THREE.PMREMGenerator(renderer); let rt = null; const refresh = () => { rt = pm.fromScene(es, 0, .1, 100, { size, renderTarget: rt }); return rt.texture; };
  s.userData = { get env() { return rt.texture; }, refresh, look(p) { STACKS.forEach(([x, z, H], i) => { const dx = x - p.x, dz = z - p.z, D = Math.hypot(dx, dz); stacks.array[i].set(dx / D, dz / D, (H - 14) / D, 11 / D); }); } };
  s.userData.look({ x: 0, z: 0 }); refresh(); return s;
}
