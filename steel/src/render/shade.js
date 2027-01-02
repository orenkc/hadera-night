import * as THREE from 'three';
import { COLORS } from '../sim/data.js';
// Uniforms every material shares
export const U = {
  uTime: { value: 0 }, uMap: { value: 288 }, uFow: { value: null }, uHgt: { value: null }, uNoise: { value: null }, uNight: { value: 0 }, uWet: { value: 0 }, uClouds: { value: .8 }, uFogCol: { value: new THREE.Color(.55, .64, .74) }, uFogDen: { value: .0016 }, uMist: { value: new THREE.Color(.05, .062, .078) }, uSunDir: { value: new THREE.Vector3(.4, .8, .3) }, uSunCol: { value: new THREE.Color(1, 1, 1) }, uSkyCol: { value: new THREE.Color(.4, .5, .7) }, uGndCol: { value: new THREE.Color(.2, .18, .14) }, uWind: { value: new THREE.Vector2(.8, .5) },
  uTeam: { value: COLORS.map(c => new THREE.Color(c[1])) }, uReveal: { value: 0 },
};
export const COMMON = /* glsl */`
uniform float uTime, uMap, uNight, uWet, uClouds, uFogDen, uReveal; uniform sampler2D uFow, uNoise; uniform vec3 uFogCol, uMist;
float cloudShade(vec2 p){ float n = texture2D(uNoise, p*.0022+uTime*vec2(.0011,.0007)).b*.65 + texture2D(uNoise, p*.0061-uTime*vec2(.0008,-.0005)).b*.35; return 1.-uClouds*.62*smoothstep(.5,.68,n); }
vec3 worldFinish(vec3 c, vec3 p, float d){
  vec2 f = texture2D(uFow, p.xz/uMap).rg; f = max(f, vec2(uReveal)); vec2 q = abs(p.xz/uMap-.5); float out1 = smoothstep(.5,.56,max(q.x,q.y)); f = mix(f, vec2(max(f.r*.75, uReveal), f.g*.4+uReveal*.6), out1);
  float l = dot(c, vec3(.3,.59,.11)); c = mix(mix(vec3(l)*vec3(.52,.56,.62), c*.5, .45), c, f.g);
  float n = texture2D(uNoise, p.xz*.006+uTime*.002).b; c = mix(uMist*(.75+.6*n), c, smoothstep(.12,.82,f.r+ (n-.5)*.35*(1.-f.r)));
  return mix(c, uFogCol, (1.-exp(-max(0.,d-70.)*uFogDen))*.85); }
`;
const GAIN = [2.84, 2.9, 2.2, 1.25, 1.3, 2.33, 2.06, 1.45, 1.35, 1.35, 2.84, 2.65, 2.49, 2.49, 2.65, 1.25, 1.3, 2.49, 2.7, 1.5];
export const shareds = s => { for (const k in U) s.uniforms[k] = U[k]; };

// one material for every solid thing: people, machines, buildings, rocks. Layered scans, team colour, construction, fire damage
const VERT = (rig) => /* glsl */`
attribute vec4 aNor, aCol, aDat; attribute vec2 aUv; attribute vec4 iA, iB, iC, iD;
varying vec2 vUvM; varying vec3 vTint, vWP, vTeamC; varying float vAO; flat varying vec4 vDat; flat varying vec4 vX; varying float vLY;
uniform vec3 uTeam[6]; uniform float uTimeV; uniform sampler2D uClip; uniform vec4 uPiv;
vec3 gN;
${rig ? `vec4 rowAt(int c, float r0, float r1, float k){ return mix(texelFetch(uClip, ivec2(c, int(r0)), 0), texelFetch(uClip, ivec2(c, int(r1)), 0), k); }
void bonePos(float b, inout vec3 p, inout vec3 n){ int c = int(b)*3; vec4 x = rowAt(c, iB.x, iB.y, iB.z), y = rowAt(c+1, iB.x, iB.y, iB.z), z = rowAt(c+2, iB.x, iB.y, iB.z); vec4 q = vec4(p,1.); vec3 m = n; p = vec3(dot(x,q),dot(y,q),dot(z,q)); n = vec3(dot(x.xyz,m),dot(y.xyz,m),dot(z.xyz,m)); if (uPiv.w>.5 && (b==1.||b==2.)) { float s=sin(iB.w), e=cos(iB.w); p -= uPiv.xyz; p = vec3(e*p.x+s*p.z, p.y, -s*p.x+e*p.z)+uPiv.xyz; n = vec3(e*n.x+s*n.z, n.y, -s*n.x+e*n.z); } }` : ''}
vec3 place(){
  vec3 p = position, n = aNor.xyz; int fl = int(aDat.y+.5); vLY = p.y;
  ${rig ? `vec3 p2 = p, n2 = n; bonePos(aDat.z, p, n); if (aNor.w > .01) { bonePos(aDat.w, p2, n2); p = mix(p, p2, aNor.w); n = mix(n, n2, aNor.w); }` : `if ((fl & 32) != 0) { p.y = .1 + (p.y-.1)*max(.05, iD.z); } p *= iB.xyz; n /= iB.xyz;`}
  if ((fl & 2) != 0) { float a = uTimeV*5.+p.x*2.+p.z*4.+iA.x; float k = .12; p.x += sin(a)*k; n.x += cos(a)*.35; }
  p *= iC.x; vec3 t = iC.yzw; if (t.x != 0. || t.y != 0.) { float s=sin(t.x), c=cos(t.x); p = vec3(p.x, c*p.y-s*p.z, s*p.y+c*p.z); n = vec3(n.x, c*n.y-s*n.z, s*n.y+c*n.z); s=sin(t.y); c=cos(t.y); p = vec3(c*p.x-s*p.y, s*p.x+c*p.y, p.z); n = vec3(c*n.x-s*n.y, s*n.x+c*n.y, n.z); }
  float s=sin(iA.w), c=cos(iA.w); p = vec3(c*p.x+s*p.z, p.y, -s*p.x+c*p.z); gN = normalize(vec3(c*n.x+s*n.z, n.y, -s*n.x+c*n.z)); p += iA.xyz;
  vUvM = aUv; vTint = aCol.rgb*aCol.rgb; vAO = aCol.a; vDat = aDat; vX = iD; vWP = p; vTeamC = uTeam[int(t.z+.5)]; return p; }
`;
const FRAG = /* glsl */`
precision highp sampler2DArray; uniform sampler2DArray uTexC, uTexN; uniform float uGain[20]; uniform float uModelH; uniform vec4 uGhost;
varying vec2 vUvM; varying vec3 vTint, vWP, vTeamC; varying float vAO; flat varying vec4 vDat; flat varying vec4 vX; varying float vLY;
vec3 gTn; float gGlow;
vec3 bump(vec3 N, vec3 P, vec2 uv, vec2 m, float k){ vec3 a = dFdx(P), b = dFdy(P); vec2 c = dFdx(uv), d = dFdy(uv); vec3 e = cross(b, N), f = cross(N, a), T = e*c.x+f*d.x, B = e*c.y+f*d.y; float i = inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); return normalize(T*(m.x*k*i)+B*(m.y*k*i)+N); }
`;
export function uberMaterial(A, { rig = false, piv = null, normals = true, h = 4, ghost = false } = {}) {
  const own = { uTexC: { value: A.bc }, uTexN: { value: A.bn }, uGain: { value: GAIN }, uClip: { value: A.clip }, uPiv: { value: piv ? new THREE.Vector4(...piv, 1) : new THREE.Vector4() }, uModelH: { value: h }, uTimeV: U.uTime, uGhost: { value: new THREE.Vector4(0, 0, 0, ghost ? 1 : 0) } };
  const vs = s => s.replace('#include <common>', '#include <common>\n' + VERT(rig));
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, transparent: ghost, opacity: ghost ? .62 : 1, depthWrite: !ghost });
  m.onBeforeCompile = s => { shareds(s); Object.assign(s.uniforms, own); s.vertexShader = vs(s.vertexShader).replace('#include <beginnormal_vertex>', 'vec3 wPos = place(); vec3 objectNormal = gN;').replace('#include <begin_vertex>', 'vec3 transformed = wPos;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + COMMON + FRAG).replace('#include <map_fragment>', /* glsl */`
      int fl = int(vDat.y+.5); float lay = vDat.x; float wn = texture2D(uNoise, vWP.xz*.17+vWP.y*.11).b;
      if (vX.x < .999 && vLY > vX.x*uModelH*(1.05)+(wn-.5)*.5) discard;
      vec4 tc = texture(uTexC, vec3(vUvM, lay)), tn = texture(uTexN, vec3(vUvM, lay)); gTn = vec3(tn.xy*2.-1., tn.b);
      vec3 alb = tc.rgb*uGain[int(lay+.5)]*((fl&1)!=0 ? mix(vec3(dot(vTeamC, vec3(.3,.59,.11))), vTeamC, .86)*.78 : vTint); if ((fl&32)!=0) alb *= mix(vec3(.45,.95,.35), vec3(1.), smoothstep(.45,.95,vX.z));
      alb *= .82+.3*wn; alb = mix(alb, alb*vec3(.72,.68,.6), smoothstep(.9,.0,vLY)*.45*step(.5,uModelH)); float burn = vX.y; alb = mix(alb, vec3(.018,.016,.015)*(1.+wn), smoothstep(.0,.35,burn*1.35-wn*.7)); diffuseColor.rgb = alb;
      gGlow = ((fl&4)!=0) ? uNight*step(.34, fract(sin(floor(vWP.x*.7)*12.9+floor(vWP.z*.7)*78.2+floor(vWP.y*.45)*37.7)*43758.5))*(1.-burn) : 0.;
      if (uGhost.a > .5) diffuseColor.rgb = mix(alb, uGhost.rgb, .6);`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = clamp(gTn.b, .2, 1.); if ((fl&8)!=0) roughnessFactor *= .62; if ((fl&64)!=0) roughnessFactor *= .6; if ((fl&16)!=0) roughnessFactor = .07; roughnessFactor = mix(roughnessFactor, roughnessFactor*.5, uWet); diffuseColor.rgb *= 1.-.28*uWet;`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = (fl&8)!=0 ? .8 : 0.;')
      .replace('#include <normal_fragment_maps>', normals ? 'normal = bump(normal, -vViewPosition, vUvM, gTn.xy, (fl&16)!=0 ? 0. : 1.);' : '')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vec3(1.,.58,.22)*gGlow*2.6;')
      .replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replaceAll('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= cloudShade(vWP.xz)*mix(1., vAO, .55);'))
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vAO*vAO; reflectedLight.indirectSpecular *= vAO*vAO;')
      .replace('#include <opaque_fragment>', 'outgoingLight = worldFinish(outgoingLight, vWP, length(vViewPosition));\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => `uber${rig}${normals}`;
  const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.BasicDepthPacking }); d.onBeforeCompile = s => { shareds(s); Object.assign(s.uniforms, own); s.vertexShader = vs(s.vertexShader).replace('#include <begin_vertex>', 'vec3 transformed = place();'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nflat varying vec4 vX; varying float vLY; uniform float uModelH;').replace('#include <map_fragment>', 'if (vX.x < .999 && vLY > vX.x*uModelH*1.05) discard;'); }; d.customProgramCacheKey = () => `uberD${rig}`;
  m.userData = { depth: d, own };
  if (rig) { const x = new THREE.MeshBasicMaterial({ depthFunc: THREE.GreaterDepth, depthWrite: false }); x.onBeforeCompile = s => { shareds(s); Object.assign(s.uniforms, own); s.vertexShader = vs(s.vertexShader).replace('#include <begin_vertex>', 'vec3 transformed = place();').replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.,1.,0.);').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 nq = projectionMatrix*vec4(mvPosition.xy, mvPosition.z+2.2, 1.); gl_Position.z = nq.z/nq.w*gl_Position.w;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vTeamC; flat varying vec4 vX; uniform float uNight;').replace('#include <opaque_fragment>', 'if (vX.z < .5 || mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y), 2.) > .5) discard; outgoingLight = (vTeamC*.9+.06)*(1.-.72*uNight);\n#include <opaque_fragment>'); }; x.customProgramCacheKey = () => 'uberX'; m.userData.xray = x; } return m;
}
// growable instanced batch of one model
export class Batch {
  constructor(A, model, opt = {}, cap = 32) { this.src = model.geo; this.mat = uberMaterial(A, { h: model.hi[1], ...opt }); this.mesh = new THREE.Mesh(new THREE.InstancedBufferGeometry(), this.mat); this.mesh.customDepthMaterial = this.mat.userData.depth; this.mesh.frustumCulled = false; this.mesh.castShadow = opt.shadow !== false && !opt.ghost; this.mesh.receiveShadow = true; this.mesh.matrixAutoUpdate = false; if (opt.rig && opt.xray !== false && this.mat.userData.xray) { this.x = new THREE.Mesh(this.mesh.geometry, this.mat.userData.xray); this.x.frustumCulled = false; this.x.matrixAutoUpdate = false; this.x.renderOrder = .5; this.mesh.add(this.x); this.mesh.renderOrder = 1; } this.grow(cap); this.n = 0; }
  grow(cap) { this.cap = cap; const g = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'aNor', 'aCol', 'aDat', 'aUv']) g.setAttribute(k, this.src.attributes[k]); g.setIndex(this.src.index); const old = this.arr; this.arr = new Float32Array(cap * 16); if (old) this.arr.set(old); this.ib = new THREE.InstancedInterleavedBuffer(this.arr, 16); this.ib.setUsage(THREE.DynamicDrawUsage); ['iA', 'iB', 'iC', 'iD'].forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(this.ib, 4, i * 4))); this.mesh.geometry.dispose(); this.mesh.geometry = g; if (this.x) this.x.geometry = g; }
  begin() { this.n = 0; }
  add(x, y, z, yaw, f0, f1, k, tur, sc, tx, tz, team, e0, e1, e2, e3) { if (this.n >= this.cap) this.grow(this.cap * 2); const a = this.arr, o = this.n++ * 16; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = yaw; a[o + 4] = f0; a[o + 5] = f1; a[o + 6] = k; a[o + 7] = tur; a[o + 8] = sc; a[o + 9] = tx; a[o + 10] = tz; a[o + 11] = team; a[o + 12] = e0; a[o + 13] = e1; a[o + 14] = e2; a[o + 15] = e3; }
  end() { this.mesh.visible = this.n > 0; this.mesh.geometry.instanceCount = this.n; if (this.n) { this.ib.clearUpdateRanges(); this.ib.addUpdateRange(0, this.n * 16); this.ib.needsUpdate = true; } }
}
