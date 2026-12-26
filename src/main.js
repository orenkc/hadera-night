import '@fontsource/heebo/hebrew-400.css'; import '@fontsource/heebo/hebrew-500.css'; import '@fontsource/heebo/hebrew-700.css'; import '@fontsource/heebo/latin-400.css'; import '@fontsource/heebo/latin-700.css';
import '@fontsource/karantina/hebrew-700.css'; import '@fontsource/karantina/latin-700.css'; import '@fontsource/rubik/hebrew-700.css'; import '@fontsource/rubik/latin-700.css'; import '@fontsource/secular-one/hebrew-400.css';
import './ui/style.css';
import * as THREE from 'three/webgpu';
import { makeMaterials, loadTextures, TEX, LAYER_GROUND, LAYER_NOREFLECT } from './render/materials.js';
import { CityLights } from './render/lights.js';
import { buildPost } from './render/post.js';
import { interiorAtlas } from './render/atlas.js';
import { makeSky } from './render/sky.js';
import { Mask, buildGround } from './world/ground.js';
import { buildBuildings } from './world/buildings.js';
import { buildSigns, namePlates, SHOPS } from './world/signs.js';
import { loadGLB, parts, Inst, item } from './world/props.js';
import { makeRig, Ride, Collider } from './game/scooter.js';
import { ChaseCam } from './game/camera.js';
import { Hud } from './ui/hud.js';
import { Sound } from './game/sound.js';

const Q = new URLSearchParams(location.search), $ = id => document.getElementById(id), store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage may be blocked */ } } };
const quality = Q.get('q') || store.get('q') || 'high';
const P = { low: { dpr: .8, msaa: 0, reflScale: .3, reflTaps: 5, shadow: 512, lamps: 1, far: .7 }, mid: { dpr: 1, msaa: 4, reflScale: .4, reflTaps: 7, shadow: 1024, lamps: 2, far: .85 }, high: { dpr: 1.5, msaa: 4, reflScale: .5, reflTaps: 9, shadow: 1024, lamps: 3, far: 1 } }[quality];
const NAMES = { 'שניר': 'Snir', 'גמלא': 'Gamla', 'ציפורי': 'Tzipori', 'אחים טפר': 'Tefer Brothers', 'הירדן': 'HaYarden', 'משמר הגבול': 'Mishmar HaGvul', 'חטיבת הנח"ל': 'Nahal Brigade', 'חטיבת הנח״ל': 'Nahal Brigade', 'נהלל': 'Nahalal', 'לכיש': 'Lachish', 'תמנע': 'Timna', 'חרמון': 'Hermon', 'אלונה': 'Alona', 'נחל ציפורי': 'Nahal Tzipori' };
const progress = (v, t) => { $('bar').style.width = v * 100 + '%'; if (t) $('loadMsg').textContent = t; };
const tick = () => new Promise(r => setTimeout(r));

async function boot() {
  document.querySelectorAll('#q input').forEach(i => { i.checked = i.value === quality; i.onchange = () => { store.set('q', i.value); if (!Q.has('q') && store.get('q') === i.value) return location.reload(); const u = new URL(location.href); u.searchParams.delete('q'); location.href = u; }; });
  const canvas = $('view'), renderer = new THREE.WebGPURenderer({ canvas, antialias: false, forceWebGL: Q.has('webgl'), powerPreference: 'high-performance' });
  await renderer.init(); const isGPU = !!renderer.backend.isWebGPUBackend; $('backend').textContent = isGPU ? '· WebGPU' : '· WebGL 2';
  const dpr = +Q.get('dpr') || Math.min(devicePixelRatio, P.dpr); renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NoToneMapping;
  progress(.08, 'קורא את המפה…');
  const map = await (await fetch('./data/ecopark.json')).json();
  await Promise.all([loadTextures(['asphalt', 'pavers', 'plaza', 'stone', 'plaster', 'concrete', 'grass', 'bark', 'fabric'], 12), document.fonts.load('700 40px Rubik', 'אב24'), document.fonts.load('700 40px Heebo', 'אב'), document.fonts.load('400 40px "Secular One"', 'אב'), document.fonts.load('700 40px Karantina', 'אב')]);
  progress(.3, 'מרטיב את הכביש…'); await tick();
  const scene = new THREE.Scene(), lights = new CityLights(map.meta.world), mask = new Mask(map), camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, .12, 1400); camera.layers.enable(LAYER_GROUND); camera.layers.enable(LAYER_NOREFLECT);
  // ---- street lamps first, the light grid needs every emitter before materials are used
  const WARM = new THREE.Color(1, .755, .5), COOL = new THREE.Color(.8, .88, 1), WHITE = new THREE.Color(1, .76, .5), lamps = [];
  for (const [x, z, a] of map.lamps) { const s = Math.sin(x * 3.1 + z * 1.7), dead = s > .965; if (dead) continue; const yaw = a, dx = Math.cos(yaw), dz = Math.sin(yaw); lamps.push(lights.add({ pos: new THREE.Vector3(x + dx * 1.42, .15 + 8.1, z + dz * 1.42), color: WARM, power: 290, radius: 36, size: .22, dir: new THREE.Vector3(dx * .12, -1, dz * .12).normalize(), haze: .5, lamp: true })); }
  for (const [x, z] of map.plamps) lights.add({ pos: new THREE.Vector3(x, 3.75, z), color: WHITE, power: 60, radius: 17, size: .16, dir: new THREE.Vector3(0, -1, 0), haze: .6 });
  const near = (x, z, n) => { for (let d = 1.5; d < 30; d += 1) if (mask.road(x + n[0] * d, z + n[1] * d)) return 1 - d / 42; return 0; };
  progress(.36, 'בונה מרפסות…'); await tick();
  const B = buildBuildings(map, near, SHOPS);
  for (const d of B.doorLights) lights.add({ pos: new THREE.Vector3(d.x + d.n[0] * .5, d.y, d.z + d.n[1] * .5), color: d.weak ? WARM : d.k === 5 ? COOL : WHITE, power: d.weak ? 7 : 30, radius: d.weak ? 9 : 15, size: .7, haze: d.weak ? .15 : .3 });
  for (const b of map.bars) for (const s of [-1, 1]) lights.add({ pos: new THREE.Vector3(b[0] - Math.sin(b[2]) * s * 1.4, 1.2, b[1] + Math.cos(b[2]) * s * 1.4), color: new THREE.Color(1, .4, .03), power: 7, radius: 12, size: .1, haze: 1 });
  const M = makeMaterials(lights, P); M.makeGlass(interiorAtlas()); scene.add(M.reflectorTarget);
  progress(.5, 'מדליק ניאונים…'); await tick();
  const signs = await buildSigns(B.signs, M, lights), plates = namePlates(map.signs, M, NAMES); scene.add(signs, plates.mesh);
  lights.bake();
  const G = buildGround(map, M, mask); scene.add(G); G.children.forEach(m => m.layers.enable(m.layers.mask === 4 ? 2 : LAYER_GROUND));
  const blocks = []; for (const { mat, geo } of B.meshes) { const m = new THREE.Mesh(geo, M[mat]); m.name = 'b_' + mat; m.receiveShadow = mat !== 'glass' && mat !== 'glowdisc'; m.matrixAutoUpdate = false; scene.add(m); geo.computeBoundingSphere(); if (mat !== 'glass' && mat !== 'glowdisc') blocks.push([m, geo.boundingSphere]); }
  const sky = await makeSky(scene, renderer);
  progress(.62, 'שותל פיקוסים…'); await tick();
  // ---- instanced furniture
  const [pr, cars, fic] = await Promise.all(['props', 'cars', 'ficus'].map(n => loadGLB(`./models/${n}.glb`))), S = M.solid, cache = {};
  const def = {
    galv: { color: [.06, .063, .068], rough: .42, metal: .6 }, plastic: { color: [.018, .018, .02], rough: .55 }, ac_white: { color: [.5, .48, .43], rough: .5, grain: .45 }, grille: { color: [.02, .02, .02], rough: .6 }, lamp_led: { color: [1, .8, .6], rough: .3, emissive: [26, 15.5, 7.4] }, wood: { color: [.13, .07, .035], rough: .4, grain: .4 }, bin_green: { color: [.012, .085, .04], rough: .45, grain: .3 }, rubber: { color: [.012, .012, .013], rough: .7 }, concrete: { color: [.24, .23, .21], rough: .6, tex: 'concrete' }, tank: { color: [.5, .5, .5], rough: .45, grain: .3 }, collector: { color: [.006, .01, .025], rough: .08 }, pipe: { color: [.07, .07, .07], rough: .6 },
    sign_blue: { color: [.008, .05, .22], rough: .4 }, sign_red: { color: [.42, .012, .012], rough: .4 }, sign_white: { color: [.65, .65, .62], rough: .4, grain: .15 }, bar_orange: { color: [.6, .12, .008], rough: .45 }, amber_led: { color: [1, .5, .05], emissive: [16, 6.2, .3] }, chair: { color: [.28, .045, .025], rough: .4 }, steel: { color: [.34, .33, .32], rough: .35, metal: 1 }, bulb: { color: [1, .8, .5], emissive: [6, 3.6, 1.6] }, pot: { color: [.25, .1, .05], rough: .7 }, hedge: { color: [.008, .02, .007], rough: .8 },
    carpaint: { color: [1, 1, 1], rough: .33, coat: 1, beads: 62, env: 1.5 }, carglass: { color: [.007, .009, .011], rough: .04, env: .75, beads: 62 }, plastic_gloss: { color: [.012, .012, .014], rough: .16 }, alloy: { color: [.33, .34, .36], rough: .33, metal: 1 }, chrome: { color: [.7, .71, .73], rough: .12, metal: 1 }, car_headlight: { color: [.32, .34, .37], rough: .08, metal: .7 }, car_taillight: { color: [.2, .006, .006], rough: .12 }, indicator: { color: [.6, .2, .01], rough: .2 }, gap: { color: [.002, .002, .002], rough: .9 },
  };
  const carPlate = document.createElement('canvas'); carPlate.width = 1024; carPlate.height = 896; { const g = carPlate.getContext('2d'); for (let i = 0; i < 16; i++) { const x = (i % 4) * 256, y = (i >> 2) * 224, r = n => Math.floor(Math.abs(Math.sin(i * 97.3 + n) * 1e4) % 900 + 100); g.fillStyle = '#eeb50d'; g.fillRect(x, y, 256, 224); g.fillStyle = '#1746a0'; g.fillRect(x, y, 26, 224); g.fillStyle = '#121212'; g.font = '700 74px Heebo'; g.textAlign = 'center'; g.save(); g.translate(x + 142, y + 112); g.scale(.82, 2.2); g.textBaseline = 'middle'; g.fillText(`${r(1)}-${r(2) % 90 + 10}-${r(3)}`, 0, 4, 270); g.restore(); } }
  const { attribute, uv, vec2, floor, texture, vec4, float } = await import('three/tsl');
  const plateTex = new THREE.CanvasTexture(carPlate); plateTex.colorSpace = THREE.SRGBColorSpace; plateTex.anisotropy = 8; const plateMat = S({ rough: .4 }); { const i = floor(attribute('iseed', 'float').mul(15.99)); plateMat.colorNode = vec4(texture(plateTex, uv().add(vec2(i.mod(4), floor(i.div(4)))).div(4)).rgb, 1); }
  const pick = n => cache[n] ??= n === 'foliage' ? M.foliage : n === 'bark' ? M.bark : n === 'car_plate' ? plateMat : S(def[n] || (console.warn('prop material', n), {}));
  const insts = [], put = (name, items, o = {}, src = pr, lo = null) => { if (!items.length) return; const hi = parts(src, name, pick); hi.forEach(p => { p.tint = p.name === 'carpaint'; }); lo?.forEach(p => { p.tint = p.name === 'carpaint'; }); insts.push(new Inst(scene, items, hi, lo, { ...o, far: (o.far || 120) * P.far })); };
  const NR = LAYER_NOREFLECT, y0 = .15, col = new Collider();
  put('lamp', map.lamps.map(([x, z, a]) => item(x, y0, z, -a)), { far: 420 }); put('plamp', map.plamps.map(([x, z]) => item(x, .11, z)), { far: 260 });
  const acLo = [{ geo: new THREE.BoxGeometry(.82, .56, .3).translate(0, 0, .19), mat: pick('ac_white') }]; { const disc = new THREE.CircleGeometry(.22, 12).translate(-.12, 0, .345); acLo.push({ geo: disc, mat: pick('grille') }); }
  put('ac', B.ac.map(a => item(...a)), { near: 24, far: 150, shadow: false }, pr, acLo.map(p => (p.geo = p.geo.index ? p.geo : p.geo, p))); put('boiler', B.boiler.map(a => item(...a)), { far: 200, shadow: false });
  put('planter', B.planter.map(a => item(...a)), { far: 90 }); put('cafe', B.cafe.map(a => item(...a)), { far: 90 });
  const treeItems = [...map.trees.map(t => [...t, y0]), ...map.ptrees.map(t => [...t, .1])]; for (let k = 0; k < 3; k++) { const it = treeItems.filter(t => t[4] === k).map(t => item(t[0], t[5], t[1], t[3], t[2])); put(`ficus${k}_leaves`, it, { near: 32, far: 330, proxy: true }, fic, parts(fic, `ficus${k}_leaves_lo`, pick)); put(`ficus${k}_wood`, it, { near: 26, far: 190, proxy: true }, fic, parts(fic, `ficus${k}_wood_lo`, pick)); }
  const PAINT = [[.55, .56, .56], [.21, .22, .235], [.3, .31, .32], [.01, .01, .012], [.06, .064, .07], [.22, .01, .01], [.012, .035, .11], [.02, .045, .04]]; for (let k = 0; k < 3; k++) put(`car${k}_m`, map.cars.filter(c => c[3] === k).map(c => item(c[0], 0, c[1], -c[2] - Math.PI / 2, 1, PAINT[c[4]])), { near: 26, far: 240 }, cars, parts(cars, `car${k}_lo`, pick));
  const blobs = map.cars.map(c => item(c[0], .012, c[1], -c[2] - Math.PI / 2)); insts.push(new Inst(scene, blobs, [{ geo: new THREE.PlaneGeometry(2.3, 5).rotateX(-Math.PI / 2), mat: M.blob }], null, { far: 110, shadow: false, layer: NR }));
  put('nameplate', plates.all.filter(a => a.k === 0).map(a => item(a.s[0], y0, a.s[1], a.s[2])), { far: 90 });
  put('barrier', map.bars.flatMap(b => [-1, 1].map(s => item(b[0] - Math.sin(b[2]) * s * 1.6, 0, b[1] + Math.cos(b[2]) * s * 1.6, -b[2] + Math.PI / 2))), { far: 220 });
  const bins = [], bench = [], cab = [], hyd = [], bol = [], cs = [], pl2 = []; map.lamps.forEach(([x, z, a], i) => { const at = (u, v) => [x - Math.cos(a) * u - Math.sin(a) * v, y0, z - Math.sin(a) * u + Math.cos(a) * v]; const w = (L, u, v, r) => { const q = at(u, v); if (!mask.at(q[0], q[2])) L.push(item(q[0], y0, q[2], -a + r)); }; if (i % 5 === 1) { w(bins, 2.3, 2.2, -Math.PI / 2); w(bins, 2.3, 2.9, -Math.PI / 2); } if (i % 6 === 2) w(bench, 1.9, 3, Math.PI / 2); if (i % 7 === 3) w(cab, 2.5, -2.4, Math.PI / 2); if (i % 8 === 4) w(hyd, .5, 5, 0); });
  map.cross.forEach(c => { for (const s of [-1, 1]) { const q = [c[0] - Math.sin(c[2]) * (c[3] + .55) * s + Math.cos(c[2]) * 2.7 * s, c[1] + Math.cos(c[2]) * (c[3] + .55) * s + Math.sin(c[2]) * 2.7 * s]; if (!mask.at(...q)) cs.push(item(q[0], y0, q[1], -c[2] + (s > 0 ? -Math.PI / 2 : Math.PI / 2))); for (const v of [-1.4, 0, 1.4]) { const e = [c[0] - Math.sin(c[2]) * (c[3] + .6) * s + Math.cos(c[2]) * v, c[1] + Math.cos(c[2]) * (c[3] + .6) * s + Math.sin(c[2]) * v]; if (!mask.at(...e)) bol.push(item(e[0], y0, e[1])); } } });
  put('bin', bins, { far: 80 }); put('bench', bench, { far: 90 }); put('cabinet', cab, { far: 90 }); put('hydrant', hyd, { far: 60, layer: NR }); put('bollard', bol, { far: 80 }); put('crosssign', cs, { far: 120 });
  const hedge = [], hg = (x, z, a) => { if (!mask.at(x, z)) hedge.push(item(x, y0, z, a)); }; for (const b of map.buildings) if (b.l === 0 && b.pts) b.pts.forEach((p, i) => { const q = b.pts[(i + 1) % b.pts.length], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), n = [dz / L, -dx / L]; if (L < 6 || near((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, n) > .3 && b.s) return; for (let s = 1.2; s < L - 1; s += 1.95) if (Math.floor(s / 6) % 3) hg(p[0] + dx * s / L + n[0] * 1.1, p[1] + dz * s / L + n[1] * 1.1, -Math.atan2(dz, dx)); });
  put('hedge', hedge, { far: 90, shadow: false });
  // ---- colliders
  for (const b of map.buildings) if (b.pts) col.poly(b.pts); for (const c of map.cars) col.obb(c[0], c[1], c[2], 2.1, .88); for (const [x, z] of map.lamps) col.circle(x, z, .1); for (const [x, z] of [...map.trees, ...map.ptrees]) col.circle(x, z, .22); for (const [x, z] of map.plamps) col.circle(x, z, .06); for (const l of [bins, cab, bol, hyd, bench]) for (const i of l) col.circle(i.x, i.z, l === cab ? .5 : l === bol ? .07 : .3); for (const [x, , z] of B.cafe) col.circle(x, z, .5); for (const [x, y, z] of B.planter) if (y < 1) col.circle(x, z, .4);
  for (const w of map.water) { const p = []; for (let i = 0; i < w.o.length; i += 2) p.push([w.o[i], w.o[i + 1]]); col.poly(p); } { const [a, b, c, d] = map.meta.play; col.poly([[a, b], [c, b], [c, d], [a, d]]); }
  progress(.8, 'מתניע את הקטנוע…'); await tick();
  const rig = await makeRig(M); scene.add(rig.root);
  const ride = new Ride(rig, mask, col), SPAWN = [-206.6, 52.8, 1.24]; ride.place(...SPAWN);
  const cam = new ChaseCam(camera, canvas, ride, col), hud = new Hud(map, NAMES), sound = new Sound();
  // lamps close to the rider become real shadow-casting spotlights; the grid gives up exactly the same energy
  const spots = Array.from({ length: P.lamps }, () => { const s = new THREE.SpotLight(0xffffff, 0, 40, 1.12, .8, 2); s.castShadow = true; s.shadow.mapSize.set(P.shadow, P.shadow); s.shadow.camera.near = 1; s.shadow.camera.far = 24; s.shadow.bias = -.002; s.shadow.normalBias = .03; s.shadow.radius = 3; s.shadow.autoUpdate = false; scene.add(s, s.target); return s; });
  rig.spot.shadow.mapSize.set(P.shadow, P.shadow); rig.spot.shadow.autoUpdate = false; let turn = 0;
  const lampPass = () => { const L = lamps.map(l => [Math.hypot(l.pos.x - ride.x, l.pos.z - ride.z), l]).sort((a, b) => a[0] - b[0]); const lim = Math.min(30, L[spots.length]?.[0] ?? 30); lamps.forEach(l => { l.weight = 1; }); turn++; rig.spot.shadow.needsUpdate = true; /* one lamp map per frame, or at once when a light moves to a new lamp */ spots.forEach((s, i) => { const [d, l] = L[i]; if (s.userData.l !== l || turn % spots.length === i) { s.userData.l = l; s.shadow.needsUpdate = true; } const w = THREE.MathUtils.smoothstep(lim - d, 0, 7); l.weight = 1 - w; s.position.copy(l.pos); s.target.position.copy(l.pos).add(l.dir); s.color.copy(l.color); s.intensity = l.power * w * .98; s.visible = true; }); lights.setWeights(lamps); };
  M.bindEnv(scene, sky.userData.env);
  const post = buildPost(renderer, scene, camera, lights, P), dir = new THREE.Vector3(); let lastP = new THREE.Vector3(1e9, 0, 0), lastD = new THREE.Vector3();
  const cull = force => { camera.getWorldDirection(dir); dir.y = 0; dir.normalize(); const p = camera.position; if (force || p.distanceTo(lastP) > 1.5 || dir.dot(lastD) < .995) { insts.forEach(i => i.update(p, dir)); for (const [m, s] of blocks) m.layers.set(s.center.distanceTo(p) - s.radius < 95 * P.far ? 0 : LAYER_NOREFLECT); /* far masonry is lost in the blur, its lit windows stay mirrored */ lastP.copy(p); lastD.copy(dir); } };
  const _q = new THREE.Quaternion(), _w = new THREE.Vector3();
  const beam = () => { rig.root.updateMatrixWorld(true); rig.spot.getWorldPosition(post.U.hlP.value); rig.spot.target.getWorldPosition(_w); post.U.hlD.value.copy(_w.sub(post.U.hlP.value).normalize()); const k = rig.beam.value; post.U.hlC.value.setRGB(11 * k, 10.2 * k, 9 * k); rig.spot.intensity = 70 * k; };
  const keys = new Set(), inp = { gas: 0, brake: 0, steer: 0, hold: 0 }; let playing = false, paused = true, bot = null;
  const read = () => { const k = (...a) => a.some(c => keys.has(c)) ? 1 : 0, gp = navigator.getGamepads?.()[0]; inp.gas = k('KeyW', 'ArrowUp'); inp.brake = Math.max(k('KeyS', 'ArrowDown'), k('Space')); inp.hold = k('Space'); inp.steer = k('KeyA', 'ArrowLeft') - k('KeyD', 'ArrowRight'); if (gp) { const x = gp.axes[0] || 0; if (Math.abs(x) > .12) inp.steer = -x; inp.gas = Math.max(inp.gas, gp.buttons[7]?.value || 0); inp.brake = Math.max(inp.brake, gp.buttons[6]?.value || 0); } if (bot) Object.assign(inp, bot(ride)); };
  const respawn = () => { let b = null, bd = 1e9; for (const r of map.roads) for (let i = 0; i + 3 < r.p.length; i += 2) { const x = r.p[i], z = r.p[i + 1], X = r.p[i + 2], Z = r.p[i + 3], L = (X - x) ** 2 + (Z - z) ** 2 || 1, t = Math.max(0, Math.min(1, ((ride.x - x) * (X - x) + (ride.z - z) * (Z - z)) / L)), px = x + (X - x) * t, pz = z + (Z - z) * t, d = Math.hypot(px - ride.x, pz - ride.z); if (d < bd) { bd = d; let h = Math.atan2(-(X - x), -(Z - z)); if (Math.cos(h - ride.h) < 0) h += Math.PI; const off = r.c === 'residential' ? 1.6 : 0; b = [px + Math.cos(h) * off, pz - Math.sin(h) * off, h]; } } ride.place(...b); cam.snap(); };
  const start = () => { playing = true; paused = false; $('menu').classList.add('off'); $('menu').classList.remove('pause'); $('hud').hidden = false; canvas.focus(); sound.start(); cam.menu = false; };
  const pause = () => { if (!playing || paused) return; paused = true; keys.clear(); $('go').textContent = 'ממשיכים'; $('menu').classList.add('pause'); $('menu').classList.remove('off'); sound.mute(true); };
  $('go').onclick = () => { start(); sound.mute(false); };
  addEventListener('keydown', e => { if (e.code === 'Escape' || e.code === 'KeyP') { paused ? playing && start() : pause(); sound.mute(paused); return; } if (paused) return; if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); if (!e.repeat) { if (e.code === 'KeyC') cam.next(); if (e.code === 'KeyR') { respawn(); hud.toast('חזרת לכביש'); } if (e.code === 'KeyH') $('hud').hidden = !$('hud').hidden; } keys.add(e.code); });
  addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); if (!Q.has('test')) pause(); });
  addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });
  const sim = dt => { read(); if (!paused) ride.step(dt, inp); rig.brake.value += ((inp.brake && !paused ? 1 : 0) - rig.brake.value) * Math.min(1, dt * 14); cam.update(dt, playing); };
  const frame = dt => { sim(dt); lampPass(); beam(); cull(false); sky.position.copy(camera.position); post.render(); hud.update(dt, ride, playing); sound.update(ride, inp, mask); };
  cam.snap(); lampPass(); beam(); cull(true); progress(.9, 'מהדר שיידרים, זה לוקח רגע…'); await tick();
  let adapt = 0, slow = 0; const clock = new THREE.Timer();
  window.__game = { THREE, scene, camera, renderer, ride, cam, post, lights, insts, map, M, rig, start, pause, respawn, hud, mask, frame, cull, sim, set bot(f) { bot = f; }, stats: () => renderer.info, isGPU, P };
  frame(1 / 60); await renderer.backend.device?.queue.onSubmittedWorkDone?.();
  progress(1, isGPU ? 'הרחוב מוכן.' : 'הרחוב מוכן. הדפדפן מריץ WebGL 2.'); $('go').disabled = false; document.documentElement.dataset.ready = '1';
  if (Q.has('manual')) return;                          // tests drive frame() themselves
  renderer.setAnimationLoop(t => {
    clock.update(t); const raw = clock.getDelta(), dt = Math.min(raw, 1 / 20); frame(dt);
    if (playing && !paused && !Q.has('dpr')) { slow = slow * .97 + raw * .03; if ((adapt += raw) > 3) { adapt = 0; const r = renderer.getPixelRatio(); if (slow > 1 / 42 && r > .62) renderer.setPixelRatio(Math.max(.6, r * .87)); else if (slow < 1 / 90 && r < dpr) renderer.setPixelRatio(Math.min(dpr, r * 1.1)); } }
  });
}
boot().catch(e => { console.error(e); $('loadMsg').textContent = 'הטעינה נכשלה: ' + (e?.message || e) + '. נסו לרענן את הדף או לעבור לדפדפן מעודכן.'; });
