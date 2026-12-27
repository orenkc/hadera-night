// Where orders start and end: kerbside stops in front of real footprints. House numbers are invented (OSM has none here).
export function makePlaces(map, roads, mask, col, shops) {
  const stop = (x, z, n) => { // slide along the kerb until there is a clear way in from the road
    const p = roads.project(x + n[0] * 4, z + n[1] * 4); if (!p || Math.hypot(p.x - x, p.z - z) > 34) return null; const ux = (p.s.B.x - p.s.A.x) / p.s.L, uz = (p.s.B.z - p.s.A.z) / p.s.L; let nx = x - p.x, nz = z - p.z; const side = Math.sign(-nx * uz + nz * ux) || 1; nx = -uz * side; nz = ux * side; let best = null;
    for (let k = 0; k < 25; k++) { const o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 1.2, q = roads.project(p.x + ux * o, p.z + uz * o), bx = q.x, bz = q.z; let e = 1; while (e < 12 && mask.at(bx + nx * e, bz + nz * e) === 2) e += .25; if (e >= 12) continue; const X = bx + nx * (e + .9), Z = bz + nz * (e + .9); if (mask.at(X, Z) === 2) continue; let clear = !col.push(X, Z, .8); for (let d = 1; clear && d < e + .9; d += .4) if (col.push(bx + nx * d, bz + nz * d, .55)) clear = false; if (clear) { best = { x: X, z: Z, rx: bx, rz: bz, street: p.s.n, seg: p.s }; break; } }
    return best;
  };
  const near = (x, z) => { let b = 45, n = null; for (const s of roads.S) if (s.n && !/^כיכר/.test(s.n)) { const dx = s.B.x - s.A.x, dz = s.B.z - s.A.z, t = Math.max(0, Math.min(1, ((x - s.A.x) * dx + (z - s.A.z) * dz) / (s.L * s.L))), d = Math.hypot(s.A.x + dx * t - x, s.A.z + dz * t - z); if (d < b) { b = d; n = s.n; } } return n; };
  const S = []; for (const s of shops) { if (s.off || S.some(q => q.name === s.t && Math.hypot(q.door[0] - s.pos[0], q.door[1] - s.pos[2]) < 420)) continue; const p = stop(s.pos[0], s.pos[2], s.n); if (!p) continue; S.push({ ...p, name: s.t, color: s.c, street: near(p.x, p.z), door: [s.pos[0], s.pos[2]] }); }
  const D = []; for (const b of map.buildings) {
    if (b.l > 1 || !b.pts) continue; let best = null; b.pts.forEach((p, i) => { const q = b.pts[(i + 1) % b.pts.length], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz); if (L < 5) return; const x = (p[0] + q[0]) / 2, z = (p[1] + q[1]) / 2, n = [dz / L, -dx / L], r = roads.project(x + n[0] * 4, z + n[1] * 4), d = Math.hypot(r.x - x, r.z - z), f = ((r.x - x) * n[0] + (r.z - z) * n[1]) / (d || 1); if (f > .6 && (!best || d < best.d)) best = { x, z, n, d }; }); if (!best) continue;
    const s = stop(best.x, best.z, best.n), st = s && near(s.x, s.z); if (st && !D.some(q => Math.hypot(q.x - s.x, q.z - s.z) < 9)) D.push({ ...s, street: st, door: [best.x, best.z] });
  }
  const by = {}; for (const d of D) (by[d.street] ??= []).push(d); for (const L of Object.values(by)) { L.sort((a, b) => a.x + a.z * .4 - b.x - b.z * .4); let e = 0, o = -1; for (const d of L) { const sd = Math.sign((d.x - d.rx) * (d.seg.B.z - d.seg.A.z) - (d.z - d.rz) * (d.seg.B.x - d.seg.A.x)); d.no = sd > 0 ? e += 2 : o += 2; } }
  return { shops: S, doors: D };
}
