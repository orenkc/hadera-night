// The sun as a real light: one shadow map that travels with the camera, snapped to its own pixels so nothing crawls.
import * as THREE from 'three/webgpu';
import { uniform, texture, positionWorld, vec2, mix } from 'three/tsl';
import { smoothstep } from './ss.js';
import { TEX } from './materials.js';
import { ENV as E, applyEnv } from './env.js';
export const LAYER_SUN = 5;
const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), C = new THREE.Vector3(), D = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export class Daylight {
  constructor(scene, P) {
    const s = this.sun = new THREE.DirectionalLight(0xffffff, 1), R = this.R = P.phone ? 42 : 78, n = this.n = P.phone ? 1024 : P.shadow >= 1024 ? 2048 : 1024; this.k = uniform(new THREE.Color(0, 0, 0));
    // drifting cloud shadows
    const q = positionWorld.xz.mul(1 / 900).add(vec2(1, .35).mul(E.t.mul(.0045))), cloud = smoothstep(.42, .62, texture(TEX.noise, q).r); s.colorNode = this.k.mul(mix(1, .22, cloud.mul(E.shade)));
    s.castShadow = true; s.shadow.mapSize.set(n, n); Object.assign(s.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 420 }); s.shadow.camera.layers.set(0); s.shadow.camera.layers.enable(2); s.shadow.camera.layers.enable(LAYER_SUN); s.shadow.bias = -.0006; s.shadow.normalBias = P.phone ? .07 : .05; s.shadow.radius = P.phone ? 1.2 : 1.6; s.shadow.autoUpdate = false; scene.add(s, s.target); this.f = 0;
  }
  /** look = where the camera faces (flat). Shadows are redrawn each frame while the sun is strong enough to throw them */
  place(cam, look, env, half) {
    const s = this.sun, moon = env.sunE < .03, L = moon ? E.moonDir.value : E.sunDir.value; if (moon) this.k.value.setRGB(.05, .065, .1).multiplyScalar(env.night * env.trans * 1.1); else this.k.value.setRGB(...env.tint).multiplyScalar(env.sunE);
    D.copy(L); if (D.y < .07) { D.y = .07; D.normalize(); } C.copy(cam).addScaledVector(look, this.R * .72); C.y = 0; Z.copy(D); X.crossVectors(UP, Z).normalize(); Y.crossVectors(Z, X); const px = this.R * 2 / this.n, a = Math.round(C.dot(X) / px) * px, b = Math.round(C.dot(Y) / px) * px; C.copy(X).multiplyScalar(a).addScaledVector(Y, b);
    s.target.position.copy(C); s.position.copy(C).addScaledVector(D, 210); s.target.updateMatrixWorld(); s.updateMatrixWorld(); const faint = moon ? env.night * env.trans < .3 : env.sunE < .12; this.f++; s.shadow.needsUpdate = faint ? this.f % 30 === 1 : half ? this.f % 2 === 0 : true;
  }
}
export { applyEnv, E as ENV };
