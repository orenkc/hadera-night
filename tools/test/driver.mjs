// A cautious rider for tests. Runs in the page, only looks at what a player can see on the map, returns the keys to hold.
export const install = p => p.evaluate(() => {
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)); let stuck = 0, back = 0, wait = 0;
  window.drive = (pace = 11) => {
    const G = __game, r = G.ride, t = G.shift.target, K = { gas: 0, brake: 0, steer: 0 }; if (!t) return r.v > .3 ? { ...K, brake: 1 } : K; if (r.fall) return K;
    const D = Math.hypot(t.x - r.x, t.z - r.z), R = G.roads.route(r.x, r.z, t.x, t.z, r.speed > 2 ? r.h : null), P = []; let prev = R.pts[0]; for (const q of R.pts.slice(1)) { const L = Math.hypot(q[0] - prev[0], q[1] - prev[1]); if (L > .3) { const dx = (q[0] - prev[0]) / L, dz = (q[1] - prev[1]) / L, off = 1.5; for (let s = 1.5; s <= L + .1; s += 1.5) P.push([prev[0] + dx * s - dz * off, prev[1] + dz * s + dx * off]); } prev = q; }
    P.push([t.rx, t.rz], [t.x, t.z]); const left = R.len + Math.hypot(t.x - R.pts.at(-1)[0], t.z - R.pts.at(-1)[1]); let aim, look = 3.2 + Math.abs(r.v) * .55, s = 0; for (const q of P) { aim = q; if (Math.hypot(q[0] - r.x, q[1] - r.z) > look) { if ((q[0] - r.x) * r.fx + (q[1] - r.z) * r.fz > 0 || ++s > 3) break; } } if (left < 9 || D < 7) aim = [t.x, t.z]; else if (G.mask.at(r.x, r.z) !== 2 && Math.hypot(R.pts[0][0] - r.x, R.pts[0][1] - r.z) > 3.5) aim = R.pts[0];
    let e = wrap(Math.atan2(-(aim[0] - r.x), -(aim[1] - r.z)) - r.h), far = 0; { const L2 = 9 + r.v * 1.5; for (const q of P) if (Math.hypot(q[0] - r.x, q[1] - r.z) > L2) { far = Math.abs(wrap(Math.atan2(-(q[0] - r.x), -(q[1] - r.z)) - r.h)); break; } }
    let want = Math.max(2.6, pace - Math.abs(e) * 9 - Math.max(0, far - .25) * 7); want = Math.min(want, Math.sqrt(Math.max(0, left - 1.6) * 5) + .4); if (D < 2.6) want = 0;
    wait = Math.abs(r.v) < .4 ? wait + 1 : Math.max(0, wait - 3); if (wait < 60) for (const c of G.traffic.cars) { const dx = c.x - r.x, dz = c.z - r.z, U = dx * r.fx + dz * r.fz, V = Math.abs(dx * -r.fz + dz * r.fx); if (U > 0 && U < 6 + r.v * 1.1 && V < 1.5) want = Math.min(want, Math.max(0, (U - 4.4) * .7)); }
    stuck = Math.abs(r.v) < .4 && want > 1 ? stuck + 1 : 0; if (stuck > 25) { back = 14; stuck = 0; } if (back-- > 0) return { gas: 0, brake: 1, steer: e > 0 ? -1 : 1 };
    K.gas = r.v < want - .3 ? 1 : 0; K.brake = r.v > want + 1 || want === 0 && r.v > .05 ? 1 : 0; if (want === 0 && r.v <= .05) K.brake = 0; K.steer = Math.max(-1, Math.min(1, e * 2.6)); return K;
  };
});
