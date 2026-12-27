import '@fontsource/heebo/hebrew-400.css'; import '@fontsource/heebo/hebrew-500.css'; import '@fontsource/heebo/hebrew-700.css'; import '@fontsource/heebo/latin-400.css'; import '@fontsource/heebo/latin-700.css';
import '@fontsource/karantina/hebrew-700.css'; import '@fontsource/karantina/latin-700.css'; import '@fontsource/rubik/hebrew-700.css'; import '@fontsource/rubik/latin-700.css'; import '@fontsource/secular-one/hebrew-400.css';
import './ui/style.css';
import * as THREE from 'three/webgpu';
import { makeMaterials, loadTextures, TEX, LAYER_GROUND, LAYER_NOREFLECT } from './render/materials.js';
import { CityLights } from './render/lights.js';
import { buildPost } from './render/post.js';
import { interiorAtlas } from './render/atlas.js';
import { makeSky } from './render/sky.js';
import { buildGround } from './world/ground.js';
import { Blocks } from './world/blocks.js';
import { shape } from './world/bldgen.js';
import { Mask } from './world/mask.js';
import { Touch, isTouch } from './ui/touch.js';
import { furnish, CAR, CAR_ON, PAINT } from './world/furnish.js';
import { buildSigns, namePlates, SHOPS } from './world/signs.js';
import { Inst } from './world/props.js';
import { makeRig } from './game/scooter.js';
import { Ride, Collider } from './game/ride.js';
import { Roads, LANE } from './world/roads.js';
import { Traffic } from './game/traffic.js';
import { Shift } from './game/shift.js';
import { Autopilot } from './game/autopilot.js';
import { Fx } from './game/fx.js';
import { Director } from './game/director.js';
import { Film } from './game/film.js';
import { Signals } from './game/signals.js';
import { Peds } from './game/peds.js';
import { Police, TOL } from './game/police.js';
import { makeLife } from './world/life.js';
import { makePeople } from './world/people.js';
import { ChaseCam } from './game/camera.js';
import { Hud } from './ui/hud.js';
import { Sound } from './game/sound.js';

const Q = new URLSearchParams(location.search), $ = id => document.getElementById(id), store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage may be blocked */ } } };
const touchy = isTouch(), phone = Q.has('phone') || touchy && Math.min(screen.width, screen.height) < 700, quality = Q.get('q') || store.get('q') || (phone ? 'mid' : touchy ? 'low' : 'high');
const P = (phone ? { // what fits a pocket: small textures, one shadow, short streaming radius, plain paint
  low: { dpr: .95, reflScale: .22, reflTaps: 3, peds: 10, cars: 8 }, mid: { dpr: 1.3, reflScale: .3, reflTaps: 4, peds: 16, cars: 10 }, high: { dpr: 1.8, reflScale: .4, reflTaps: 6, peds: 24, cars: 14 } } : {
  low: { dpr: .8, msaa: 0, reflScale: .3, reflTaps: 5, shadow: 512, lamps: 1, far: .7, cars: 13, peds: 26 }, mid: { dpr: 1, msaa: 4, reflScale: .4, reflTaps: 7, shadow: 1024, lamps: 2, far: .85, cars: 18, peds: 40 }, high: { dpr: 1.5, msaa: 4, reflScale: .5, reflTaps: 9, shadow: 1024, lamps: 3, far: 1, cars: 24, peds: 56 } })[quality];
Object.assign(P, phone ? { phone: true, msaa: 0, shadow: 512, lamps: 1, far: .55, loR: 165, hiR: 34, mirrorR: 60, cell: 5, haze: 12, beam: 5, fog: .0036, kinds: 3, aniso: 4 } : { loR: 330 * P.far, hiR: 105 * P.far, mirrorR: 95 * P.far, cell: 8, haze: 28, beam: 9, kinds: 6, aniso: 12 });
const NAMES = { 'שניר': 'Snir', 'גמלא': 'Gamla', 'ציפורי': 'Tzipori', 'אחים טפר': 'Tefer Brothers', 'הירדן': 'HaYarden', 'משמר הגבול': 'Mishmar HaGvul', 'חטיבת הנח"ל': 'Nahal Brigade', 'חטיבת הנח״ל': 'Nahal Brigade', 'נהלל': 'Nahalal', 'לכיש': 'Lachish', 'תמנע': 'Timna', 'חרמון': 'Hermon', 'אלונה': 'Alona', 'נחל ציפורי': 'Nahal Tzipori' };
const progress = (v, t) => { $('bar').style.width = v * 100 + '%'; if (t) $('loadMsg').textContent = t; };
const tick = () => new Promise(r => setTimeout(r));

async function boot() {
  document.querySelectorAll('#q input').forEach(i => { i.checked = i.value === quality; i.onchange = () => { store.set('q', i.value); if (!Q.has('q') && store.get('q') === i.value) return location.reload(); const u = new URL(location.href); u.searchParams.delete('q'); location.href = u; }; });
  const canvas = $('view'), renderer = new THREE.WebGPURenderer({ canvas, antialias: false, forceWebGL: Q.has('webgl'), powerPreference: 'high-performance' });
  await renderer.init(); const isGPU = !!renderer.backend.isWebGPUBackend; $('backend').textContent = isGPU ? '· WebGPU' : '· WebGL 2';
  const dpr = +Q.get('dpr') || Math.min(devicePixelRatio, P.dpr); renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NoToneMapping;
  progress(.08, 'קורא את המפה…');
  const [map, bake, ground] = await Promise.all([fetch('./data/ecopark.json').then(r => r.json()), fetch('./data/baked.json').then(r => r.json()), fetch('./data/ground.bin').then(r => r.arrayBuffer())]); map.buildings.forEach((b, i) => { shape(b); b.si = bake.si[i]; b.es = bake.es[i]; });
  await Promise.all([loadTextures(['asphalt', 'pavers', 'plaza', 'stone', 'plaster', 'concrete', 'grass', 'bark', 'fabric'], P.aniso, phone ? './textures/m/' : undefined), document.fonts.load('700 40px Rubik', 'אב24'), document.fonts.load('700 40px Heebo', 'אב'), document.fonts.load('400 40px "Secular One"', 'אב'), document.fonts.load('700 40px Karantina', 'אב')]);
  progress(.3, 'מרטיב את הכביש…'); await tick();
  const scene = new THREE.Scene(), lights = new CityLights(map.meta.world, P.cell), mask = new Mask(ground), camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, .12, 1400); camera.layers.enable(LAYER_GROUND); camera.layers.enable(LAYER_NOREFLECT);
  // ---- street lamps first, the light grid needs every emitter before materials are used
  const WARM = new THREE.Color(1, .755, .5), COOL = new THREE.Color(.8, .88, 1), WHITE = new THREE.Color(1, .76, .5), lamps = [];
  for (const [x, z, a] of map.lamps) { const s = Math.sin(x * 3.1 + z * 1.7), dead = s > .993; if (dead) continue; const yaw = a, dx = Math.cos(yaw), dz = Math.sin(yaw); lamps.push(lights.add({ pos: new THREE.Vector3(x + dx * 1.42, .15 + 8.1, z + dz * 1.42), color: WARM, power: 290, radius: 36, size: .22, dir: new THREE.Vector3(dx * .12, -1, dz * .12).normalize(), haze: .5, lamp: true })); }
  for (const [x, z] of map.plamps) lights.add({ pos: new THREE.Vector3(x, 3.75, z), color: WHITE, power: 60, radius: 17, size: .16, dir: new THREE.Vector3(0, -1, 0), haze: .6 });
  const near = (x, z, n) => mask.street(x, z, n), blocks = new Blocks(map, SHOPS), B = { signs: bake.signs.map(s => s.off ? s : { ...SHOPS[s.i], ...s }), doorLights: bake.lights.map(([x, y, z, a, b, k, weak]) => ({ x, y, z, n: [a, b], k, weak })), cafe: bake.cafe, pots: bake.pots };
  for (const d of B.doorLights) lights.add({ pos: new THREE.Vector3(d.x + d.n[0] * .5, d.y, d.z + d.n[1] * .5), color: d.weak ? WARM : d.k === 5 ? COOL : WHITE, power: d.weak ? 7 : 30, radius: d.weak ? 9 : 15, size: .7, haze: d.weak ? .15 : .3 });
  for (const [x, z, a] of map.stops) lights.add({ pos: new THREE.Vector3(x - Math.cos(a) * 1.65, 2.5, z - Math.sin(a) * 1.65), color: COOL, power: 46, radius: 16, size: 1.1, haze: .35 });
  for (const b of map.bars) for (const s of [-1, 1]) lights.add({ pos: new THREE.Vector3(b[0] - Math.sin(b[2]) * s * 1.4, 1.2, b[1] + Math.cos(b[2]) * s * 1.4), color: new THREE.Color(1, .4, .03), power: 7, radius: 12, size: .1, haze: 1 });
  const M = makeMaterials(lights, P); M.makeGlass(interiorAtlas(phone ? 256 : 512)); scene.add(M.reflectorTarget);
  progress(.5, 'מדליק ניאונים…'); await tick();
  const signs = await buildSigns(B.signs, M, lights, scene, P.phone ? 130 : 230 * P.far, P.phone ? 192 : 384), plates = namePlates(map.signs, M, NAMES, P.phone ? .5 : 1); scene.add(plates.mesh);
  lights.bake();
  const G = buildGround(map, M, mask, scene, P.phone ? 110 : 190 * P.far); scene.add(G.group); const streams = [...G.streams, signs];
  const sky = await makeSky(scene, renderer, phone ? './textures/m/night.hdr' : undefined);
  progress(.62, 'שותל פיקוסים…'); await tick();
  const col = new Collider(), roads = new Roads(map);
  // shops and front doors get a loading gap in the row of parked cars
  for (const b of map.buildings) if (b.pts) col.poly(b.pts); for (const [x, z] of map.lamps) col.circle(x, z, .1); for (const [x, z] of [...map.trees, ...map.ptrees]) col.circle(x, z, .22); const places = { shops: bake.shops, doors: bake.doors }; { const g = new Map(), key = (x, z) => Math.floor(x / 8) * 4096 + Math.floor(z / 8); for (const p of [...places.shops, ...places.doors]) g.set(key(p.x, p.z), [...(g.get(key(p.x, p.z)) || []), p]); map.stopAt = (x, z) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const p of g.get(key(x + i * 8, z + j * 8)) || []) if (Math.hypot(p.x - x, p.z - z) < 6.2) return true; return false; }; } map.cars = map.cars.filter(c => !map.stopAt(c[0], c[1]) && Math.hypot(c[0] + 206.6, c[1] - 52.8) > 9 && Math.hypot(c[0] - bake.east[0], c[1] - bake.east[1]) > 9);
  const F = await furnish({ scene, map, M, P, B, mask, col, near, plates }); blocks.mount(scene, M, P, F.gear); const insts = F.insts, NR = LAYER_NOREFLECT;
  progress(.8, 'מתניע את הקטנוע…'); await tick();
  const rig = await makeRig(M); scene.add(rig.root);
  const ride = new Ride(rig, mask, col), SPAWNS = { park: [-206.6, 52.8, 1.24], east: bake.east }; let SPAWN = SPAWNS[store.get('area')] || SPAWNS.park; ride.place(...SPAWN);
  const cam = new ChaseCam(camera, canvas, ride, col), hud = new Hud(map, NAMES), sound = new Sound(), touch = new Touch(touchy); hud.roads = roads;
  // lamps close to the rider become real shadow-casting spotlights; the grid gives up exactly the same energy
  const spots = Array.from({ length: P.lamps }, () => { const s = new THREE.SpotLight(0xffffff, 0, 40, 1.12, .8, 2); s.castShadow = true; s.shadow.mapSize.set(P.shadow, P.shadow); s.shadow.camera.near = 1; s.shadow.camera.far = 24; s.shadow.bias = -.002; s.shadow.normalBias = .03; s.shadow.radius = 3; s.shadow.autoUpdate = false; scene.add(s, s.target); return s; });
  rig.spot.shadow.mapSize.set(P.shadow, P.shadow); rig.spot.shadow.autoUpdate = false; let turn = 0;
  // load shedding: 1 = mirror at half rate, 2 = lamp shadows refresh rarely, 3 = shorter view for props
  const tier = { n: phone ? 1 : 0, min: phone ? 1 : 0 }; { const b = M.reflector.reflector, up = b.updateBefore.bind(b); let c = 0; b.updateBefore = f => { if (tier.n && c++ % (tier.n > 2 ? 3 : 2)) return; return up(f); }; }
  const top = (A, n) => { const o = []; for (const l of A) { const dx = l.pos.x - director.focus.x, dz = l.pos.z - director.focus.z, d = dx * dx + dz * dz; if (o.length < n || d < o[n - 1][0]) { let i = o.length < n ? o.length : n - 1; for (; i > 0 && o[i - 1][0] > d; i--) o[i] = o[i - 1]; o[i] = [d, l]; } } for (const q of o) q[0] = Math.sqrt(q[0]); return o; };
  const lampPass = () => { const L = top(lamps, spots.length + 1); const lim = Math.min(30, L[spots.length]?.[0] ?? 30); lamps.forEach(l => { l.weight = 1; }); turn++; rig.spot.shadow.needsUpdate = turn % 2 === 0; /* one shadow map per frame: headlight, then a lamp. At once when a light moves to a new lamp */ spots.forEach((s, i) => { const [d, l] = L[i]; if (s.userData.l !== l || turn % 2 && (tier.n < 2 || turn % 16 === 1) && (turn >> 1) % spots.length === i) { s.userData.l = l; s.shadow.needsUpdate = true; } const w = THREE.MathUtils.smoothstep(lim - d, 0, 7); l.weight = 1 - w; s.position.copy(l.pos); s.position.y -= .45; s.target.position.copy(l.pos).add(l.dir); s.color.copy(l.color); s.intensity = l.power * w * .98; s.visible = true; }); lights.setWeights(lamps); };
  // ---- streets, traffic, orders
  const signals = new Signals(map, roads), traffic = new Traffic(roads, P.cars, { signals, stops: map.stops, buses: phone ? 2 : 3, police: phone ? 1 : 2 }), peds = new Peds(map, signals, P.peds, P.kinds), cams = Police.place(roads, mask, col), police = new Police(signals, traffic, cams, col), pilot = new Autopilot({ roads, traffic, signals, peds }), fx = new Fx(scene, traffic.cars.length), carI = [], roofY = [0, 0, 0];
  for (let k = 0; k < 3; k++) { const [hi, lo] = F.carParts(k, CAR_ON), bb = new THREE.Box3().setFromBufferAttribute(hi[0].geo.attributes.position); roofY[k] = bb.max.y - .015; const L = traffic.cars.filter(c => c.k === k); for (const c of L) c.it = { x: 0, z: 0, m: null, s: c.i * .37 % 1, c: PAINT[c.paint], car: c }; carI.push(new Inst(scene, L.map(c => c.it), hi, lo, { near: 22, far: 260, live: true })); }
  for (const c of traffic.cars) lights.list.push(c.glow = { live: 1, pos: new THREE.Vector3(), color: new THREE.Color(1, .9, .74), power: 24, haze: .6, size: .25, dir: new THREE.Vector3(1, 0, 0) });
  const life = await makeLife({ scene, map, M, P, mask, col, F, signals, traffic, cams, lights }), people = await makePeople(scene, M, peds.list, P.kinds); insts.push(...life.insts);
  const carBlob = new Inst(scene, traffic.cars.filter(c => c.type !== 'bus').map(c => c.it), [{ geo: new THREE.PlaneGeometry(2.3, 5).rotateX(-Math.PI / 2).translate(0, .014, 0), mat: M.blob }], null, { far: 160, shadow: false, layer: NR, live: true });
  { const d = TEX.noise.image.data, n = 256, smp = (u, v, c) => { u = (u % 1 + 1) % 1 * n - .5; v = (v % 1 + 1) % 1 * n - .5; const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, g = (p, q) => d[(((q + n) % n) * n + (p + n) % n) * 4 + c] / 255; return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b; }; ride.puddle = (x, z) => mask.at(x, z) !== 2 ? 0 : THREE.MathUtils.smoothstep(smp(x / 23, z / 23, 0) * .68 + smp(x / 5.3, z / 5.3, 1) * .32 - .565, 0, .11); }   // same field the asphalt shader floods
  M.bindEnv(scene, sky.userData.env);
  const post = buildPost(renderer, scene, camera, lights, P), dir = new THREE.Vector3(); let lastP = new THREE.Vector3(1e9, 0, 0), lastD = new THREE.Vector3();
  const cull = force => { camera.getWorldDirection(dir); dir.y = 0; dir.normalize(); const p = camera.position; if (force || p.distanceTo(lastP) > 1.5 || dir.dot(lastD) < .995) { insts.forEach(i => i.update(p, dir, tier.n > 2 ? .62 : 1)); blocks.mirror(p);  lastP.copy(p); lastD.copy(dir); } };
  const _q = new THREE.Quaternion(), _w = new THREE.Vector3();
  const beam = () => { rig.beam.value = ride.fall > 0 ? (Math.random() < .3 ? .05 : .22) : 1; rig.root.updateMatrixWorld(true); rig.spot.getWorldPosition(post.U.hlP.value); rig.spot.target.getWorldPosition(_w); post.U.hlD.value.copy(_w.sub(post.U.hlP.value).normalize()); const k = rig.beam.value; post.U.hlC.value.setRGB(11 * k, 10.2 * k, 9 * k); rig.spot.intensity = 150 * k; };
  const keys = new Set(), inp = { gas: 0, brake: 0, steer: 0, hold: 0 }; let strm = 0, playing = false, paused = true, bot = null, wet0 = 0, tick0 = 0, navT = 0, swoop = 0, apT = 0, apK = {};
  const read = () => { const k = (...a) => a.some(c => keys.has(c)) ? 1 : 0, gp = navigator.getGamepads?.()[0]; inp.gas = k('KeyW', 'ArrowUp'); inp.brake = k('KeyS', 'ArrowDown'); inp.hold = k('Space'); inp.steer = k('KeyA', 'ArrowLeft') - k('KeyD', 'ArrowRight'); if (gp) { const x = gp.axes[0] || 0; if (Math.abs(x) > .12) inp.steer = -x; inp.gas = Math.max(inp.gas, gp.buttons[7]?.value || 0); inp.brake = Math.max(inp.brake, gp.buttons[6]?.value || 0); if (gp.buttons[5]?.pressed) inp.hold = 1; pad(gp); } if (touch.on && !film.on) { const t = touch.v; inp.gas = Math.max(inp.gas, t.gas); inp.brake = Math.max(inp.brake, t.brake); inp.hold = Math.max(inp.hold, t.hold); if (t.steer) inp.steer = t.steer; } if (film?.on && film.hands) { if ((apT = (apT || 0) + 1) % 5 === 1) apK = pilot.roam(ride); Object.assign(inp, apK); } if (bot) Object.assign(inp, bot(ride)); };
  const respawn = () => { // nearest point of the drivable network, right-hand lane, facing the legal way
    const q = roads.project(ride.x, ride.z), g = q.s, dx = (g.B.x - g.A.x) / g.L, dz = (g.B.z - g.A.z) / g.L; let h = Math.atan2(-dx, -dz); if (g.o < 0 || !g.o && Math.cos(h - ride.h) < 0) h += Math.PI; const off = g.o ? 0 : LANE[g.c] || 1.6; ride.place(q.x + Math.cos(h) * off, q.z - Math.sin(h) * off, h); cam.snap(); };
  const director = new Director({ camera, ride, col, traffic, peds, map, places, mask, post }), film = new Film({ renderer, camera, director, sound, canvas, dpr: () => dpr * (film?.scale || 1) });
  // ---- shift events drive the HUD and the speakers
  const G2 = { shift: null, traffic, signals, cams, route: null, nav: null }, nis = v => '₪' + (Math.round(v * 10) / 10);
  const on = { msg: m => { hud.msg(m); sound.play('msg'); }, offer: () => sound.play('offer'), accept: () => sound.play('accept'), decline: () => sound.play('decline'), pickup: o => { sound.play('pickup'); hud.pop('נאסף', o.item); }, keypad: o => hud.keypad(!!o), type: o => { hud.type(o.typed); if (o.typed) sound.play('key'); }, wrong: ({ text }) => { hud.padSay('no', text); sound.play('wrong'); }, open: ({ text }) => { hud.padSay('ok', text); sound.play('open'); hud.clearCodes(); },
    done: r => { hud.keypad(false); sound.play('cash'); hud.pop(nis(r.pay + r.tip), `${'★'.repeat(r.stars)}${r.tip ? ` כולל טיפ ${nis(r.tip)}` : ' בלי טיפ'}`, 'big'); hud.delta(r.pay + r.tip); }, cancel: () => { hud.keypad(false); hud.clearCodes(); hud.pop('ההזמנה בוטלה', '', 'bad'); }, law: ({ k, by, car }) => { hud.flash(k === 'walk' ? 0 : .3); if (car) sound.play('siren'); else if (k !== 'walk') { sound.play('shutter'); hud.snap(); } }, bubble: b => hud.bubble(b.text, b.p), fine: f => { sound.play('fine'); hud.pop(`קנס ${nis(f.v)}`, f.k, 'bad'); hud.delta(-f.v); }, food: e => hud.food(e), warn: e => hud.pop('מדרכה!', e.text.replace(/^מדרכה! /, ''), 'warn'), late: () => { hud.pop('מאחרים', 'הסכום יורד כל שנייה', 'bad'); sound.play('wrong'); },
    near: e => { sound.play('near', 1 + (e.combo - 1) * .08); hud.pop(`+${nis(e.v)}${e.combo > 1 ? ` ×${e.combo}` : ''}`, `${Math.round(e.gap * 100)} ס״מ מהמראה`); hud.delta(e.v); },
    end: d => { hud.keypad(false); hud.clearCodes(); hud.order(null); sound.play('end'); const best = Math.max(+store.get('best') || 0, d.net), rec = d.net > (+store.get('best') || 0); store.set('best', best); playing = false; paused = true; keys.clear(); G2.route = null; document.body.classList.remove('riding'); touch.release(); $('hud').hidden = true; $('menu').classList.add('off'); setTimeout(() => sound.mute(true), 1600); hud.slip(d, best, rec, () => { $('slip').hidden = true; newShift(); }); } };
  const shift = G2.shift = new Shift(places, roads, (k, d) => on[k]?.(d));
  const area = k => { store.set('area', k); SPAWN = SPAWNS[k]; for (const b of document.querySelectorAll('#area button')) b.setAttribute('aria-pressed', b.dataset.a === k); }; for (const b of document.querySelectorAll('#area button')) b.onclick = async () => { area(b.dataset.a); if (!shift.on) { post.U.fade.value = 0; ride.place(...SPAWN); traffic.fresh = peds.fresh = true; await settle(ride.x, ride.z); cull(true); titleOn(); } }; area(store.get('area') in SPAWNS ? store.get('area') : 'park');
  const newShift = () => { touch.immerse(); traffic.fresh = peds.fresh = true; police.reset(); ride.place(...SPAWN); swoop = 2.4; $('chat').replaceChildren(); $('pops').replaceChildren(); hud.shown = undefined; cam.menu = false; cam.snap(); shift.start(); start(); sound.mute(false); };
  const press = k => { if (paused) return; if (/^\d$/.test(k)) shift.key(k); else if (k === '⌫') shift.key('del'); }; $('padkeys').onclick = e => { const k = e.target.dataset?.k; if (k) press(k); canvas.focus(); }; $('yes').onclick = () => { shift.accept(); canvas.focus(); }; $('no').onclick = () => { shift.decline(); canvas.focus(); };
  const was = {}; const pad = gp => { const hit = i => { const p = gp.buttons[i]?.pressed, r = p && !was[i]; was[i] = p; return r; }; if (hit(0)) { if (shift.o?.phase === 'code') { const o = shift.o, c = o.told; if (!o.lock) { o.typed = ''; for (const d of c) shift.key(d); } } else shift.accept(); } if (hit(1)) shift.decline(); if (hit(3)) cam.next(); };
  const nav = () => { const t = shift.target; if (!t || Math.hypot(t.x - ride.x, t.z - ride.z) < 4) { G2.route = G2.nav = null; return; } const R = G2.route = roads.route(ride.x, ride.z, t.x, t.z, ride.speed > 2 ? ride.h : null), P = [[ride.x, ride.z], ...R.pts.slice(1).filter((p, i, a) => i > 2 || i === a.length - 1 || Math.hypot(p[0] - ride.x, p[1] - ride.z) > 7), [t.x, t.z]]; const D = R.len + Math.hypot(t.x - R.pts.at(-1)[0], t.z - R.pts.at(-1)[1]); let s = 0, a0 = null, turn = null; for (let i = 1; i < P.length; i++) { const dx = P[i][0] - P[i - 1][0], dz = P[i][1] - P[i - 1][1], L = Math.hypot(dx, dz); if (L < .8) continue; const a = Math.atan2(dx, -dz); if (a0 === null) a0 = a; const w = Math.atan2(Math.sin(a - a0), Math.cos(a - a0)); if (Math.abs(w) > .62) { turn = [w, s]; break; } a0 += w * Math.min(1, L / 30); s += L; } const face = Math.atan2(Math.sin(a0 + ride.h), Math.cos(a0 + ride.h)); G2.nav = Math.abs(face) > 1.9 && D > 14 ? { a: face, d: 0 } : turn && turn[1] < 160 ? { a: Math.sign(turn[0]) * Math.min(2.4, Math.max(.8, Math.abs(turn[0]))), d: turn[1] } : { a: D < 25 ? face : 0, d: turn ? turn[1] : D }; };
  const start = () => { playing = true; paused = false; $('menu').classList.add('off'); $('menu').classList.remove('pause'); $('hud').hidden = false; document.body.classList.add('riding'); $('quit').hidden = !shift.on; director.stop(); canvas.focus(); sound.start(); cam.menu = false; };
  const pause = () => { if (!playing || paused) return; paused = true; document.body.classList.remove('riding'); keys.clear(); touch.release(); $('go').textContent = 'ממשיכים'; $('menu').classList.add('pause'); $('menu').classList.remove('off', 'live'); sound.mute(true); };
  const filmStart = () => { shift.on = false; shift.o = null; hud.order(null); hud.keypad(false); G2.route = G2.nav = null; fx.target(null); if (!playing) { traffic.fresh = peds.fresh = true; ride.place(...SPAWN); } start(); sound.theme(false); sound.mute(false); film.hands = true; film.enter(); }, filmEnd = () => { film.leave(); playing = false; paused = true; $('hud').hidden = true; $('go').textContent = 'מתחילים משמרת'; titleOn(); };
  const titleOn = () => { ride.place(...SPAWN); cam.menu = true; $('menu').className = 'live'; $('quit').hidden = true; director.start('title'); };
  $('filmGo').onclick = filmStart; const sheet = o => { $('sheet').hidden = !o; $('more').setAttribute('aria-expanded', o); (o ? $('shut') : $('more')).focus({ preventScroll: true }); }; $('more').onclick = () => sheet($('sheet').hidden); $('shut').onclick = () => sheet(false);
  $('go').onclick = () => { sound.start(); sound.theme(false); if (shift.on) { start(); sound.mute(false); } else newShift(); }; $('quit').onclick = () => { $('menu').classList.add('off'); shift.quit(); };
  addEventListener('keydown', e => { if (film.on) { if (e.code === 'KeyV' || e.code === 'Escape') { filmEnd(); return; } if (!e.repeat && film.key(e.code)) return; } else if (e.code === 'KeyV' && !e.repeat && !$('filmGo').disabled && $('slip').hidden) { filmStart(); return; } if (e.code === 'Enter' && !playing && $('slip').hidden && !$('go').disabled && document.activeElement?.tagName !== 'BUTTON') { $('go').click(); return; } if (e.code === 'Escape' && !$('sheet').hidden) { sheet(false); return; } if (e.code === 'Escape' || e.code === 'KeyP') { paused ? playing && start() : pause(); sound.mute(paused); return; } if (paused) return; if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); if (!e.repeat) { if (e.code === 'KeyC') cam.next(); if (e.code === 'KeyE') shift.accept(); if (e.code === 'KeyX') shift.decline(); if (e.code === 'KeyM') hud.toast(sound.toggle() ? 'מושתק' : 'יש קול'); if (/^(Digit|Numpad)\d$/.test(e.code)) press(e.code.at(-1)); if (e.code === 'Backspace') press('⌫'); if (e.code === 'KeyR') { respawn(); hud.toast('חזרת לכביש'); } if (e.code === 'KeyH') $('hud').hidden = !$('hud').hidden; } keys.add(e.code); });
  addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); if (!Q.has('test') && !film.on) pause(); }); for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { if (!playing && $('menu').classList.contains('live')) { sound.start(); sound.theme(true); } }, { once: true, capture: true });
  addEventListener('resize', () => film.fit()); addEventListener('orientationchange', () => setTimeout(() => film.fit(), 250)); document.addEventListener('visibilitychange', () => { if (document.hidden && !Q.has('test')) { pause(); sound.mute(true); } });
  $('tPause').onclick = () => { pause(); sound.mute(true); }; $('tCam').onclick = () => cam.next(); $('tMute').onclick = () => { $('tMute').classList.toggle('off', sound.toggle()); };
  if (touch.on) { let t0 = 0; canvas.addEventListener('pointerdown', () => { t0 = performance.now(); }); canvas.addEventListener('pointerup', () => { if (!film.on) return; performance.now() - t0 > 650 ? filmEnd() : director.next(); }); }
  const sim = dt => { read(); if (!paused && dt > 0) {
      ride.ev.length = 0; signals.step(dt); traffic.walkers = peds.onRoad; traffic.update(dt, ride); peds.update(dt, ride, traffic.cars); ride.dyn = traffic.cars; ride.step(dt, inp); let loud = 0;
      for (const e of ride.ev) { if (e.k === 'crash') { if (typeof e.what === 'object') { traffic.hit(e.what); sound.play('honk', 1); } if (e.imp > loud) { loud = e.imp; fx.sparks(e.x, ride.y + .4, e.z, Math.min(1, e.imp / 9)); } } else if (e.k === 'kerb') { sound.play('kerb', Math.min(1, e.j / 9)); cam.shake = Math.max(cam.shake, Math.min(.5, e.j * .05)); } } if (loud) { sound.play('crash', Math.min(1, loud / 9)); hud.flash(loud / 11); }
      if (ride.wet > .5 && wet0 <= .5 && ride.v > 5) sound.play('splash', Math.min(1, ride.v / 14)); wet0 = ride.wet; for (const e of traffic.ev) if (e.k === 'honk') { const dx = e.c.x - ride.x, dz = e.c.z - ride.z, d = Math.hypot(dx, dz); sound.play('honk', Math.max(.15, 1 - d / 30), (dx * Math.cos(ride.h) - dz * Math.sin(ride.h)) / d); }
      police.update(dt, ride); for (const e of peds.ev) { hud.bubble(e.k === 'yell' ? e.text : 'איי!', e.p); if (e.k === 'yell') sound.play('hey', 1, 0); } for (const e of traffic.ev) if (e.k === 'doors' && Math.hypot(e.c.x - ride.x, e.c.z - ride.z) < 40) sound.play('doors');
      if (shift.on) { shift.update(dt, ride, traffic, police, peds); const o = shift.o; if (o && o.left < 0) { const s = Math.floor(o.left); if (s !== tick0) { tick0 = s; sound.play('tick'); } } } if ((navT -= dt) <= 0) { navT = phone ? .5 : .2; nav(); }
    } else if (!playing && dt > 0) { signals.step(dt); traffic.walkers = peds.onRoad; traffic.update(dt, ride); peds.update(dt, ride, traffic.cars); }
    rig.brake.value += (((inp.brake || inp.hold) && !paused ? 1 : 0) - rig.brake.value) * Math.min(1, dt * 14); director.on ? director.update(dt) : cam.update(dt, playing); if (swoop > 0 && playing && !director.on) { swoop -= dt; const k = Math.max(0, swoop / 2.4), e = k * k * (3 - 2 * k); camera.position.x -= ride.fx * 10 * e; camera.position.z -= ride.fz * 10 * e; camera.position.y += 5.2 * e; camera.rotateX(-.2 * e); camera.updateMatrixWorld(); post.U.fade.value = Math.min(1, (2.4 - swoop) / .7); } };
  const dress = dt => { // move everything the simulation moved
    blocks.update(director.focus.x, director.focus.z); if ((strm = (strm + 1) % 6) === 0) for (const q of streams) q.update(director.focus.x, director.focus.z); for (const c of traffic.cars) { c.it.x4 = -c.a - Math.PI / 2; c.it.roll = -(c.dist || 0) / (c.type === 'bus' ? .485 : .33) % (Math.PI * 2); c.it.brake = c.brake || 0; const f = [Math.cos(c.a), Math.sin(c.a)]; c.glow.pos.set(c.x + f[0] * 2.2, .7, c.z + f[1] * 2.2); c.glow.dir.set(f[0], -.05, f[1]); } camera.getWorldDirection(dir2); dir2.y = 0; dir2.normalize();
    for (const I of [...carI, carBlob]) { for (const it of I.items) { const c = it.car; it.x = c.x; it.z = c.z; it.m = _m4.makeRotationY(-c.a - Math.PI / 2).setPosition(c.x, 0, c.z).toArray(it.m || []); } I.update(camera.position, dir2); }
    const t = shift.target; life.update(paused && playing ? 0 : dt, camera.position, dir2, roofY); people.update(camera.position, dir2, 95 * P.far); fx.target(t, t ? mask.height(t.x, t.z) : 0, shift.carrying); fx.update(paused ? 0 : dt, ride, camera, traffic.cars); };
  const settle = async (x, z) => { for (const q of streams) q.update(x, z, true); return blocks.settle(x, z); }; await settle(ride.x, ride.z);
  const _m4 = new THREE.Matrix4(), dir2 = new THREE.Vector3();
  const prep = dt => { sim(dt); dress(dt); lampPass(); beam(); cull(false); }, frame = dt => { prep(dt); sky.position.copy(camera.position); post.render(); hud.update(dt, ride, playing, G2, camera); sound.update(dt, ride, inp, world); film.push(); };
  const world = { cars: traffic.cars, shops: places.shops.filter((_, i) => i % 2 === 0), pond: map.water[0] && { x: map.water[0].o.reduce((s, v, i) => i % 2 ? s : s + v, 0) / (map.water[0].o.length / 2), z: map.water[0].o.reduce((s, v, i) => i % 2 ? s + v : s, 0) / (map.water[0].o.length / 2) } };
  traffic.update(1e-3, ride); cam.snap(); dress(0); lampPass(); beam(); cull(true); progress(.9, 'מהדר שיידרים, זה לוקח רגע…'); await tick();
  let adapt = 0, slow = 0; const clock = new THREE.Timer();
  window.__game = { THREE, scene, camera, renderer, ride, cam, post, lights, insts, map, M, rig, start, pause, respawn, hud, mask, frame, prep, cull, sim, shift, traffic, places, roads, col, settle, touch, streams, area, phone, fx, blocks, F, signals, peds, police, life, people, cams, pilot, director, film, tier, filmStart, filmEnd, sound, G2, inp, newShift, set bot(f) { bot = f; }, stats: () => renderer.info, isGPU, P };
  frame(1 / 60); await renderer.backend.device?.queue.onSubmittedWorkDone?.();
  progress(1, isGPU ? 'הרחוב מוכן.' : 'הרחוב מוכן. הדפדפן מריץ WebGL 2.'); $('go').disabled = $('filmGo').disabled = false; titleOn(); document.documentElement.dataset.ready = '1';
  if (Q.has('film')) filmStart();
  if (Q.has('manual')) return;                          // tests drive frame() themselves
  renderer.setAnimationLoop(t => {
    clock.update(t); const raw = clock.getDelta(), dt = Math.min(raw, 1 / 20); frame(dt);
    // keep it fluid: trim resolution first, then the things nobody misses at speed, and give them back when there is room
    if (!film.rec && !Q.has('dpr') && raw < .5) { slow = slow * .97 + raw * .03; if ((adapt += raw) > 2.5) { adapt = 0; const r = renderer.getPixelRatio(), k = r / dpr; if (slow > 1 / 48) { if (k > .72) film.scale = k * .88; else if (tier.n < 3) tier.n++; else if (k > .5) film.scale = k * .88; film.fit(); } else if (slow < 1 / 75) { if (tier.n > tier.min) tier.n--; else if (k < .99) { film.scale = Math.min(1, k * 1.1); film.fit(); } } } }
  });
}
boot().catch(e => { console.error(e); $('loadMsg').textContent = 'הטעינה נכשלה: ' + (e?.message || e) + '. נסו לרענן את הדף או לעבור לדפדפן מעודכן.'; });
