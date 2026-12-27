// Post chain: analytic light haze + fog -> bloom -> grade. No history buffers, so nothing ghosts at speed.
import * as THREE from 'three/webgpu';
import { smoothstep } from './ss.js';
import { ENV as E } from './env.js';
import { pass, Fn, vec2, vec3, vec4, float, uniform, uniformArray, screenUV, screenCoordinate, Loop, max, min, dot, normalize, mix, exp, clamp, If, getViewPosition, atan, cameraProjectionMatrixInverse, interleavedGradientNoise, luminance, renderOutput, length, int, time, fract, sin, convertToTexture } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';

export function buildPost(renderer, scene, camera, lights, opts) {
  const MAXL = opts.haze || 28;
  const pipe = new THREE.RenderPipeline(renderer);
  const sp = pass(scene, camera, { samples: opts.msaa });
  const col = sp.getTextureNode(), dep = sp.getTextureNode('depth');
  const U = {
    invProj: uniform(new THREE.Matrix4()), camWorld: uniform(new THREE.Matrix4()), camPos: uniform(new THREE.Vector3()),
    P: uniformArray(Array.from({ length: MAXL }, () => new THREE.Vector4())), C: uniformArray(Array.from({ length: MAXL }, () => new THREE.Vector4())), D: uniformArray(Array.from({ length: MAXL }, () => new THREE.Vector4())),
    n: uniform(0, 'int'), haze: uniform(.00062), fog: uniform(opts.fog || .0026), fogLow: uniform(new THREE.Color(.014, .0175, .029)), fogHigh: uniform(new THREE.Color(.0035, .0055, .012)),
    hlP: uniform(new THREE.Vector3()), hlD: uniform(new THREE.Vector3(0, 0, -1)), hlC: uniform(new THREE.Color(0, 0, 0)), exposure: uniform(1.12), speed: uniform(0), fade: uniform(1),
  };
  const lit = Fn(() => {
    const d = dep.r, c = col.rgb.toVar();
    const vp = getViewPosition(screenUV, d, U.invProj), wp = U.camWorld.mul(vec4(vp, 1)).xyz;
    const ray = wp.sub(U.camPos).toVar(), T = min(length(ray), 900).toVar(), dir = ray.div(length(ray)).toVar();
    // height fog, thicker near the wet ground, tinted by the glow of the town at the horizon
    const y0 = U.camPos.y, k = float(.035), dy = dir.y;
    const od = U.fog.mul(T).mul(exp(max(y0, 0).mul(k).negate())).mul(max(float(1).sub(exp(dy.mul(T).mul(k).negate())).div(dy.mul(T).mul(k).add(1e-4)), 0).min(3));
    const f = float(1).sub(exp(od.negate())), glow = smoothstep(.55, -.05, dy);
    const air = mix(E.zen, E.hor, exp(max(dy, 0).mul(-4.6))).add(E.glow.mul(max(dot(dir, E.sunDir), 0).pow(6)).mul(.5)); c.assign(mix(c, mix(U.fogHigh, U.fogLow, glow.mul(glow)).mul(E.night).add(air), f));
    // closed-form in-scatter of an isotropic point light through constant-density haze
    const s = vec3(0).toVar();
    If(E.lamp.greaterThan(.004), () => { Loop({ start: int(0), end: U.n, type: 'int' }, ({ i }) => {
      const p = U.P.element(i), q = U.C.element(i), a = U.D.element(i);
      const o = p.xyz.sub(U.camPos).toVar(), t0 = dot(o, dir).toVar(), h = max(dot(o, o).sub(t0.mul(t0)), 0).add(p.w).sqrt().toVar();
      const I = atan(T.sub(t0).div(h)).add(atan(t0.div(h))).div(h);
      const cp = dir.mul(clamp(t0, 0, T)).sub(o), cl = length(cp).add(.001), ca = dot(cp.div(cl), a.xyz);
      const cone = mix(float(1), smoothstep(-.35, .75, ca).mul(1.15).add(.1), a.w);
      s.addAssign(q.rgb.mul(I).mul(cone).mul(exp(cl.mul(-.045))));
    }); });
    c.addAssign(s.mul(U.haze).mul(E.lamp));
    // the scooter's own beam, short march with dithering
    const j = interleavedGradientNoise(screenCoordinate.xy), b = float(0).toVar(), n = opts.beam || 9;
    const tEnd = min(T, 34);
    Loop(n, ({ i }) => {
      const t = float(i).add(j).div(n), tt = t.mul(t).mul(tEnd), P = U.camPos.add(dir.mul(tt)), L = P.sub(U.hlP), l = length(L).add(.05), cs = dot(L.div(l), U.hlD);
      b.addAssign(smoothstep(.9, .985, cs).div(l.mul(l).mul(.3).add(1)).mul(t.mul(2)).mul(tEnd).div(n));
    });
    c.addAssign(U.hlC.mul(b).mul(U.haze).mul(5).mul(E.lamp.mul(.95).add(.05)));
    return vec4(max(c, vec3(0)), 1);
  })();

  const hdr = convertToTexture(lit);
  const bl = bloom(hdr, .4, .7, 1.25);
  const final = Fn(() => {
    const q = screenUV.sub(.5), v = hdr.rgb.add(bl.rgb).toVar();
    v.mulAssign(float(1).sub(dot(q, q).mul(E.day.mul(-.6).add(.95))).max(0));                    // lens falloff
    v.mulAssign(U.exposure).mulAssign(U.fade);
    const l = luminance(v);
    v.assign(mix(vec3(l), v, E.day.mul(.2).add(1.1)).max(0));                                           // gentle saturation lift
    v.assign(v.mul(mix(mix(vec3(.86, .98, 1.16), vec3(.97, 1, 1.05), E.day), vec3(1.0, 1., .99), smoothstep(.0, .5, l))));   // cool shadows, warm lights
    const t = renderOutput(vec4(v, 1), THREE.AgXToneMapping, THREE.SRGBColorSpace).rgb.toVar();
    t.assign(clamp(t.sub(.5).mul(1.16).add(.49), 0, 1));                      // contrast that AgX leaves out
    const g = fract(sin(dot(screenCoordinate.xy.add(fract(time).mul(61)), vec2(12.9898, 78.233))).mul(43758.5453)).sub(.5);
    return vec4(t.add(g.mul(E.day.mul(-.012).add(.022)).mul(float(1).sub(t.g.mul(.7)))), 1);
  })();
  pipe.outputColorTransform = false; pipe.outputNode = final;

  const v = new THREE.Vector3(), f = new THREE.Vector3(); let near = null;
  return {
    pipe, U, scenePass: sp, bloom: bl,
    update() {
      camera.updateMatrixWorld(); U.invProj.value.copy(camera.projectionMatrixInverse); U.camWorld.value.copy(camera.matrixWorld); U.camPos.value.setFromMatrixPosition(camera.matrixWorld);
      camera.getWorldDirection(f);
      const cp = U.camPos.value; if (!near || near.n !== lights.list.length || cp.distanceToSquared(near.p) > 200) { near = { p: cp.clone(), n: lights.list.length, L: lights.list.filter(l => l.haze && (l.live || Math.abs(l.pos.x - cp.x) < 250 && Math.abs(l.pos.z - cp.z) < 250)) }; }
      const c = [];
      for (const l of near.L) {
        v.copy(l.pos).sub(U.camPos.value); const d = v.length(), a = v.dot(f);
        if (a < -14 || d > 230 || !l.haze) continue;
        c.push([l.power * l.haze / (d + 6) * (a < 0 ? .5 : 1), l]);
      }
      c.sort((p, q) => q[0] - p[0]); const n = Math.min(MAXL, c.length); U.n.value = n;
      const cut = c.length > MAXL ? c[MAXL][0] : 0;
      for (let i = 0; i < n; i++) {
        const l = c[i][1], k = l.power * l.haze * Math.min(1, (c[i][0] - cut) / (cut * .35 + 1e-6));
        U.P.array[i].set(l.pos.x, l.pos.y, l.pos.z, Math.max(.05, l.size * l.size * 1.4)); U.C.array[i].set(l.color.r * k, l.color.g * k, l.color.b * k, 0);
        l.dir ? U.D.array[i].set(l.dir.x, l.dir.y, l.dir.z, 1) : U.D.array[i].set(0, 0, 0, 0);
      }
    },
    render() { this.update(); pipe.render(); },
  };
}
