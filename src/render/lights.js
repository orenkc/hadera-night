// Static city lighting. Hundreds of lamps/signs are binned into a 2D grid and evaluated per fragment
// (diffuse + GGX) straight from data textures, so the same code runs on WebGPU and on the WebGL2 fallback.
import * as THREE from 'three/webgpu';
import { smoothstep } from './ss.js';
import { ENV as E } from './env.js';
import { Fn, vec2, vec3, vec4, float, int, ivec2, Loop, If, Break, textureLoad, texture, positionWorld, cameraPosition, normalWorld, diffuseColor, roughness, metalness, uniform, mix, max, min, dot, normalize, exp, clamp } from 'three/tsl';

const CELL = 6, COLS = 1024;

export class CityLights {
  constructor(bounds, perCell = 8) {
    this.per = perCell;
    [this.x0, this.z0, this.x1, this.z1] = bounds;
    this.list = [];
    this.nx = Math.ceil((this.x1 - this.x0) / CELL); this.nz = Math.ceil((this.z1 - this.z0) / CELL);
  }
  /** color: linear THREE.Color, power: candela-ish, size: emitter radius (m), dir: aim for shaded lamps */
  add({ pos, color, power, radius, size = .15, dir = null, haze = 1, lamp = false }) {
    const l = { pos, color, power, radius, size, dir, haze, lamp, weight: 1, id: this.list.length };
    this.list.push(l); return l;
  }
  /** texel of one light: three stacked rows per band of 1024 */
  slot(i, row) { return (((i / COLS | 0) * 3 + row) * COLS + i % COLS) * 4; }
  bake() {
    const PER = this.per, n = Math.max(1, this.list.length), bands = Math.ceil(n / COLS);
    this.data = new Float32Array(COLS * 3 * bands * 4);
    this.list.forEach((l, i) => {
      this.data.set([l.pos.x, l.pos.y, l.pos.z, l.radius], this.slot(i, 0));
      this.data.set([l.color.r * l.power, l.color.g * l.power, l.color.b * l.power, l.size], this.slot(i, 1));
      this.data.set(l.dir ? [l.dir.x, l.dir.y, l.dir.z, 1] : [0, -1, 0, 0], this.slot(i, 2));
    });
    const tex = (d, w, h, linear) => { const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, linear ? THREE.HalfFloatType : THREE.FloatType); t.minFilter = t.magFilter = linear ? THREE.LinearFilter : THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; return t; };
    this.lightTex = tex(this.data, COLS, 3 * bands);
    const { nx, nz } = this, g = new Float32Array(nx * PER * nz).fill(-1), amb = new Uint16Array(nx * nz * 4), H = THREE.DataUtils.toHalfFloat;
    const near = Array.from({ length: nx * nz }, () => []), A = new Float32Array(nx * nz * 3);
    for (const l of this.list) { const R = Math.ceil(60 / CELL), ci = Math.floor((l.pos.x - this.x0) / CELL), cj = Math.floor((l.pos.z - this.z0) / CELL); for (let j = Math.max(0, cj - R); j <= Math.min(nz - 1, cj + R); j++) for (let i = Math.max(0, ci - R); i <= Math.min(nx - 1, ci + R); i++) { const d = Math.hypot(l.pos.x - this.x0 - (i + .5) * CELL, l.pos.z - this.z0 - (j + .5) * CELL), q = j * nx + i; if (d < l.radius + CELL * .75) near[q].push([l.power / (Math.max(0, d - 2) ** 2 + 12), l.id]); if (d < 60) { const k = l.power / (d * d + 90) * (1 - d / 60); A[q * 3] += l.color.r * k; A[q * 3 + 1] += l.color.g * k; A[q * 3 + 2] += l.color.b * k; } } }
    near.forEach((c, q) => { c.sort((a, b) => b[0] - a[0]); for (let k = 0; k < Math.min(PER, c.length); k++) g[((q / nx | 0) * PER + k) * nx + q % nx] = c[k][1]; amb.set([H(A[q * 3]), H(A[q * 3 + 1]), H(A[q * 3 + 2]), H(1)], q * 4); });
    { const t = this.gridTex = new THREE.DataTexture(g, nx, nz * PER, THREE.RedFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; } this.ambTex = tex(amb, nx, nz, true);
    this.ambient = uniform(.042);
    return this;
  }
  /** weights let shadow-casting spotlights take over the lamps nearest the rider without double lighting */
  setWeights(lamps) {
    let dirty = false;
    for (const l of lamps) { const o = this.slot(l.id, 1), k = l.power * l.weight; if (Math.abs(this.data[o + 1] - l.color.g * k) > 1e-4) { this.data[o] = l.color.r * k; this.data[o + 1] = l.color.g * k; this.data[o + 2] = l.color.b * k; dirty = true; } }
    if (dirty) this.lightTex.needsUpdate = true;
  }
  /** emissive term to add on any standard material. wrap softens foliage; spec scales highlights */
  node({ wrap = 0, spec = 1, ao = 1, back = 0, cap = 0, sky = 1 } = {}) {
    const { x0, z0, nx, nz, per: PER } = this;
    return Fn(() => {
      const P = positionWorld, N = normalize(normalWorld), V = normalize(cameraPosition.sub(P));
      const alb = diffuseColor.rgb.mul(float(1).sub(metalness)), F0 = mix(vec3(.04), diffuseColor.rgb, metalness);
      const rel = P.xz.sub(vec2(x0, z0)).div(CELL).toVar();
      const cell = ivec2(clamp(rel, vec2(0), vec2(nx - 1, nz - 1))).toVar();
      const sum = vec3(0).toVar(), nv = max(dot(N, V), 1e-3).toVar(), r = max(roughness, .06).toVar();
      If(E.lamp.greaterThan(.004), () => { Loop({ start: int(0), end: int(PER), type: 'int' }, ({ i }) => {
        const id = textureLoad(this.gridTex, ivec2(cell.x, cell.y.mul(PER).add(i))).r.toVar();
        If(id.lessThan(0), () => { Break(); });
        {
          const ix = int(id.add(.5)), u = ix.mod(COLS), w = ix.div(COLS).mul(3), a = textureLoad(this.lightTex, ivec2(u, w)).toVar(), b = textureLoad(this.lightTex, ivec2(u, w.add(1))).toVar(), c = textureLoad(this.lightTex, ivec2(u, w.add(2))).toVar();
          const D = a.xyz.sub(P), d2 = dot(D, D).toVar(), d = d2.sqrt().toVar(), L = D.div(d).toVar();
          const fall = clamp(float(1).sub(d.div(a.w).pow(4)), 0, 1).pow(2).div(d2.add(b.w.mul(b.w)).add(.05));
          const ca = dot(L.negate(), c.xyz), cone = mix(float(1), smoothstep(.16, .74, ca).mul(.975).add(.025), c.w.equal(1).select(1, 0));
          const I = b.rgb.mul(fall).mul(cone).toVar(); if (cap) I.divAssign(max(I.x, max(I.y, I.z)).div(cap).max(1)); const nl0 = dot(N, L), nl = max(nl0, 0).toVar();
          const dif = wrap ? clamp(nl0.add(wrap).div(1 + wrap), 0, 1).add(back ? clamp(nl0.negate(), 0, 1).mul(back) : 0) : nl;
          const out = alb.mul(dif).mul(1 / Math.PI).toVar();
          if (spec) {
            const Hh = normalize(L.add(V)), nh = max(dot(N, Hh), 0), al = r.mul(r).toVar(), al2 = clamp(al.add(b.w.div(d).mul(.35)), 0, 1).toVar(), q = al2.mul(al2).toVar();
            const den = nh.mul(nh).mul(q.sub(1)).add(1), Dg = q.div(den.mul(den).mul(Math.PI)).mul(al.div(al2).pow(2));
            const k = al.mul(.5), G = float(.25).div(max(nl.mul(float(1).sub(k)).add(k).mul(nv.mul(float(1).sub(k)).add(k)), 1e-3));
            const F = F0.add(vec3(1).sub(F0).mul(float(1).sub(max(dot(V, Hh), 0)).pow(5)));
            out.addAssign(F.mul(min(Dg.mul(G), 24)).mul(nl).mul(spec));
          }
          sum.addAssign(out.mul(I));
        }
      }); });
      // one-bounce glow: blurred local light energy, fading with height
      const am = texture(this.ambTex, P.xz.sub(vec2(x0, z0)).div(vec2(nx * CELL, nz * CELL))).rgb;
      const hf = exp(P.y.max(0).mul(-.1)).mul(N.y.mul(-.22).add(.78));
      sum.addAssign(am.mul(alb).mul(hf).mul(this.ambient)); sum.mulAssign(E.lamp);
      sum.addAssign(alb.mul(vec3(.0105, .014, .0235)).mul(N.y.mul(.4).add(.6)).mul(E.night));      // night sky
      // daylight: blue from above, warm bounce from below, a little darker where walls meet the ground. The sun itself is a real light with shadows
      if (sky) sum.addAssign(alb.mul(mix(E.skyDn, E.skyUp, N.y.mul(.5).add(.5))).mul(mix(float(1), mix(float(.62), float(1), smoothstep(0, 4.5, P.y)), smoothstep(.75, .2, N.y))).mul(sky));
      if (back) sum.addAssign(alb.mul(E.sunCol).mul(clamp(dot(N, E.sunDir).negate(), 0, 1).mul(.5).add(.07)).mul(vec3(.9, 1.15, .35)).mul(.32));      // sun through leaves
      return sum.mul(ao);
    })();
  }
}
