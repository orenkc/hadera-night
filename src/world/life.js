// The moving and blinking half of the city, drawn: signals, shelters, buses, patrol cars, cameras.
import * as THREE from 'three/webgpu';
import { attribute, uv, vec2, vec4, floor, texture } from 'three/tsl';
import { loadGLB, parts, fuse, Inst, item } from './props.js';
import { LAMP, uberMaterial } from '../render/uber.js';
import { CAR_ON, DEF, PAINT } from './furnish.js';
import { owl } from '../game/scooter.js';
import { LAYER_NOREFLECT as NR } from '../render/materials.js';
const D = {
  ...DEF, ...CAR_ON, alloy: { ...CAR_ON.alloy }, bus_white: { color: [.2, .21, .215], rough: .3, coat: 1, grain: .12, beads: 40 }, bus_lime: { color: [.34, .56, .02], rough: .3, coat: 1 }, bus_glass: { color: [.008, .01, .013], rough: .05, coat: 1 }, bus_lit: { color: [.3, .28, .24], rough: .2, emissive: [.62, .52, .36] }, seat: { color: [.03, .05, .12], rough: .8 },
   lamp_strip: { color: [1, 1, 1], emissive: [7, 7.4, 7.8] }, sig_black: { color: [.012, .012, .013], rough: .6 }, sig_red: { color: [.12, .006, .005], rough: .3, emissive: [16, .55, .3], lamp: LAMP.red }, sig_yellow: { color: [.12, .06, .005], rough: .3, emissive: [14, 6.4, .3], lamp: LAMP.yellow }, sig_green: { color: [.004, .09, .03], rough: .3, emissive: [.4, 11, 5.6], lamp: LAMP.green }, ped_red: { color: [.12, .006, .005], rough: .3, emissive: [12, .4, .25], lamp: LAMP.pedRed }, ped_green: { color: [.004, .09, .03], rough: .3, emissive: [.3, 9, 4.4], lamp: LAMP.pedGreen },
  cop_l: { color: [.01, .03, .3], rough: .2, emissive: [1.5, 5, 34], lamp: LAMP.copL }, cop_r: { color: [.01, .03, .3], rough: .2, emissive: [1.5, 5, 34], lamp: LAMP.copR }, taxi_sign: { color: [.8, .6, .1], rough: .4, emissive: [3.4, 2.5, .6] }, indicator: { color: [.5, .16, .01], rough: .2 },
};
function board(w, h, n, f) { const c = document.createElement('canvas'); c.width = w * n; c.height = h; const g = c.getContext('2d'); g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < n; i++) { g.save(); g.translate(i * w, 0); g.beginPath(); g.rect(0, 0, w, h); g.clip(); f(g, i, w, h); g.restore(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.flipY = false; return t; }
const fit = (g, s, w, px, font) => { let z = px; do { g.font = `${font.replace('$', z)}`; z -= 4; } while (g.measureText(s).width > w && z > 12); };
const ADS = [['ינשוף', 'אוכל חם. קוד קר.', '#c9f227', '#10163f'], ['סבתא רחל', 'צריך לאכול משהו', '#f2dfc0', '#7a1f2c'], ['סושי אחרי חצות', 'טרי יחסית לשעה', '#12151f', '#ff5a8a'], ['קורס קודים לדלת', 'סולמית או כוכבית?', '#1f5f8f', '#ffffff']];
export async function makeLife({ scene, map, M, P, mask, col, F, signals, traffic, cams, lights, stopsUsed }) {
  const ct = await loadGLB('./models/city.glb'), insts = [], y0 = .15, live = [], hard = F.hard, shiny = uberMaterial(M.lights, { coat: true, two: true });
  const led = M.decal(board(768, 96, 1, (g, i, w, h) => { g.fillStyle = '#0a0705'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffae2b'; fit(g, '7  אקו פארק', w - 60, 82, '700 $px Rubik'); g.fillText('7  אקו פארק', w / 2, h / 2 + 5); }), { glow: 3 }); led.side = THREE.DoubleSide;
  const adT = board(384, 640, 4, (g, i, w, h) => { const [a, b, bg, fg] = ADS[i]; g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; if (i === 0) owl(g, w / 2, 210, 120, fg, bg); else if (i === 1) { for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(w / 2, 250, 130 - k * 34, 62 - k * 17, 0, 0, 7); g.globalAlpha = .3 + k * .3; g.fill(); } g.globalAlpha = 1; } else if (i === 2) { for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(90 + k * 100, 230 + (k % 2) * 34, 44, 0, 7); g.fill(); g.fillStyle = bg; g.beginPath(); g.arc(90 + k * 100, 230 + (k % 2) * 34, 26, 0, 7); g.fill(); g.fillStyle = fg; } } else { for (let k = 0; k < 9; k++) { g.beginPath(); g.roundRect(85 + (k % 3) * 76, 110 + (k / 3 | 0) * 76, 60, 60, 12); g.fill(); } } fit(g, a, w - 50, 96, '400 $px "Secular One"'); g.fillText(a, w / 2, 440); fit(g, b, w - 60, 40, '500 $px Heebo'); g.fillText(b, w / 2, 530); });
  const adM = M.decal(adT, { glow: 1.7 }); adT.flipY = true; { const q = uv(), i = floor(attribute('iA', 'vec4').w.mul(3.99)), t = texture(adT, vec2(q.x.oneMinus().add(i).div(4), q.y)); adM.colorNode = vec4(t.rgb, 1); adM.emissiveNode = t.rgb.mul(.8).add(M.lights.node({ spec: 1 })); }
  const pane = new THREE.MeshStandardNodeMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide }); pane.colorNode = vec4(.1, .13, .15, .22); pane.roughness = .08; pane.envMapIntensity = .8; pane.emissiveNode = M.lights.node({ spec: .6 }).mul(.5);
  const sp = n => n === 'shelter_glass' ? pane : n === 'bus_led' ? led : n === 'shelter_ad' ? adM : F.special(n), get = (n, mat = hard) => fuse(parts(ct, n), D, sp, mat);
  // ---- shelters: the pavement side of the kerb, open to the road
  const sh = map.stops.map(([x, z, a], i) => { const nx = -Math.cos(a), nz = -Math.sin(a); return Object.assign(item(x + nx * 1.95, y0, z + nz * 1.95, Math.atan2(nx, nz)), { s: (i * .29) % 1, nx, nz }); }); if (sh.length) { insts.push(new Inst(scene, sh, get('shelter_m'), null, { far: 130 * P.far, cap: 30 })); insts.push(new Inst(scene, sh, get('shelter_ads'), null, { far: 130 * P.far, shadow: false, cap: 30 })); }
  for (const s of sh) { const c = -s.nz, d = s.nx, at = (u, v) => [s.x + c * u + s.nx * v, s.z + d * u + s.nz * v]; col.obb(...at(0, .8), Math.atan2(d, c), 2.1, .1); }
  // ---- signal poles
  const poles = []; for (const a of signals.all) { let e = 0; while (e < 9 && mask.at(a.x - a.dz * e, a.z + a.dx * e) === 2) e += .2; const x = a.x - a.dz * (e + .65), z = a.z + a.dx * (e + .65), it = Object.assign(item(x, y0, z, Math.atan2(a.dx, a.dz)), { ap: a, arm: a.one && a.c !== 'residential' }); poles.push(it); col.circle(x, z, .1); const hx = it.arm ? x + a.dz * 3.5 : x, hz = it.arm ? z - a.dx * 3.5 : z; lights.list.push(it.glow = { live: 1, pos: new THREE.Vector3(hx - a.dx * .3, it.arm ? 5.6 : 3, hz - a.dz * .3), color: new THREE.Color(1, 0, 0), power: 9, haze: .8, size: .2, dir: new THREE.Vector3(-a.dx, 0, -a.dz) }); }
  for (const arm of [0, 1]) { const L = poles.filter(p => !!p.arm === !!arm); if (L.length) live.push([new Inst(scene, L, get(arm ? 'signalarm_m' : 'signal_m'), null, { far: 210 * P.far, live: true }), L]); }
  // ---- speed cameras
  if (cams.length) insts.push(new Inst(scene, cams.map(c => { col.circle(c.x, c.z, .1); return item(c.x, y0, c.z, Math.atan2(c.dx, c.dz)); }), get('camera_m'), null, { far: 120 * P.far }));
  // ---- buses and roof gear
  const buses = traffic.cars.filter(c => c.type === 'bus'), roof = {}; for (const c of buses) c.it = { x: 0, z: 0, m: null, s: .5, c: [1, 1, 1], car: c }; if (buses.length) { live.push([new Inst(scene, buses.map(c => c.it), get('bus_m', shiny), get('bus_lo', shiny), { near: 60, far: 280, live: true }), null]); live.push([new Inst(scene, buses.map(c => c.it), get('bus_led'), null, { far: 160, live: true, shadow: false }), null]); }
  const carGeo = F.carParts(0, CAR_ON)[1][0].geo; void carGeo; for (const [t, n] of [['police', 'copbar_m'], ['taxi', 'taxi_m']]) { const L = traffic.cars.filter(c => c.type === t).map(c => (c.top = { x: 0, z: 0, m: null, s: 0, car: c })); if (L.length) { const I = new Inst(scene, L, get(n), null, { far: 180, live: true, shadow: false }); live.push([I, null]); roof[t] = L; } }
  const m4 = new THREE.Matrix4(), RED = new THREE.Color(1, .05, .02), YEL = new THREE.Color(1, .5, .03), GRN = new THREE.Color(.08, 1, .5), OFF = new THREE.Color(0, 0, 0), BLU = new THREE.Color(.08, .2, 1), HEAD = new THREE.Color(1, .9, .74); let t = 0;
  return {
    insts, poles, shelters: sh, update(dt, cam, dir, roofY) {
      t += dt; for (const p of poles) { const b = signals.bits(p.ap.s, p.ap.g); p.state = b | signals.pedBits(p.ap.s); p.glow.color.copy(b & 1 ? RED : b & 2 ? YEL : b & 4 ? GRN : OFF); }
      for (const [k, L] of Object.entries(roof)) for (const q of L) { const c = q.car; q.x = c.x; q.z = c.z; q.m = m4.makeRotationY(-c.a - Math.PI / 2).setPosition(c.x, roofY[c.k], c.z).toArray(q.m || []); q.state = c.lights > 0 ? 1 : 0; }
      for (const c of traffic.cars) if (c.type === 'police' && c.glow) { const on = c.lights > 0; c.glow.color.copy(on ? BLU : HEAD); c.glow.power = on ? (Math.floor(t * 4.2) % 2 ? 130 : 30) : 24; }
      for (const c of buses) { c.it.x = c.x; c.it.z = c.z; c.it.m = m4.makeRotationY(-c.a - Math.PI / 2).setPosition(c.x, 0, c.z).toArray(c.it.m || []); }
      for (const [I] of live) I.update(cam, dir);
    },
  };
}
