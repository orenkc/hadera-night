// Soak-tests the traffic without a browser: node tools/test/traffic.mjs
import { readFileSync } from 'node:fs'; import { Roads } from '../../src/world/roads.js'; import { Traffic } from '../../src/game/traffic.js';
const m = JSON.parse(readFileSync(new URL('../../public/data/ecopark.json', import.meta.url))), T = new Traffic(new Roads(m), 16), R = { x: -206, z: 52, fx: -.95, fz: -.3, v: 0, fall: 0 }; let ov = 0, park = 0, far = 0, stuck = 0, dist = 0, n = 0; const where = {};
for (let k = 0; k < 60 * 600; k++) {
  if (k % 1800 === 0) { const q = T.roads.list[(k / 1800 * 37) % T.roads.list.length]; R.x = q.x + 30; R.z = q.z; } T.update(1 / 60, R); if (k % 20) continue;
  for (const c of T.cars) { n++; dist += c.v / 3; if (c.stuck > 8) stuck++; const p = T.roads.project(c.x, c.z); if (p.d > 5) far++; for (const q of T.cars) if (q.i > c.i && Math.hypot(q.x - c.x, q.z - c.z) < 2) ov++;
    for (const q of m.cars) { const dx = c.x - q[0], dz = c.z - q[1]; if (dx * dx + dz * dz > 12) continue; const V = Math.abs(-dx * Math.sin(q[2]) + dz * Math.cos(q[2])), U = Math.abs(dx * Math.cos(q[2]) + dz * Math.sin(q[2])); if (V < 1.65 && U < 3.6) { park++; const k = p.s.n + '/' + p.s.c; where[k] = (where[k] || 0) + 1; break; } } }
}
const pc = v => (v / n * 100).toFixed(2) + '%'; console.log({ kmTotal: +(dist / 1000).toFixed(1), avgKmh: +(dist / n * 3 * 3.6).toFixed(1), overlap: pc(ov), touchingParked: pc(park), offLane: pc(far), stuck: pc(stuck), where }); const bad = ov / n > .004 || park / n > .004 || far / n > .01 || stuck / n > .03; console.log(bad ? 'FAILED' : 'ALL PASS'); process.exit(bad ? 1 : 0);
