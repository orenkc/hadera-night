import * as THREE from 'three/webgpu';
const V = [{ d: 4.35, h: 1.72, fov: 56, look: 1.12 }, { d: 7.2, h: 2.7, fov: 54, look: 1.2 }, { d: 2.7, h: 1.42, fov: 64, look: 1.2 }], damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export class ChaseCam {
  constructor(cam, el, ride, col) {
    Object.assign(this, { cam, ride, col, i: 0, yaw: 0, ox: 0, oy: 0, idle: 9, d: 4.35, h: 1.72, side: .32, menu: true, t: 0, shake: 0, fixed: null }); this.p = new THREE.Vector3(); this.l = new THREE.Vector3(); let on = false;
    el.addEventListener('pointerdown', e => { on = true; el.setPointerCapture(e.pointerId); }); el.addEventListener('pointerup', () => { on = false; }); el.addEventListener('pointercancel', () => { on = false; }); el.addEventListener('pointermove', e => { if (!on || this.menu) return; this.ox -= e.movementX * .0052; this.oy = Math.max(-.32, Math.min(.85, this.oy + e.movementY * .0036)); this.idle = 0; });
  }
  next() { this.i = (this.i + 1) % V.length; }
  snap() { this.yaw = this.ride.h; this.ox = this.oy = 0; this.d = V[this.i].d; this.update(0, true, true); }
  update(dt, playing, snap = false) {
    const r = this.ride, c = V[this.i], sp = Math.min(1, Math.abs(r.v) / 16.7); this.t += dt; if (this.fixed) { this.cam.position.set(...this.fixed.p); this.cam.lookAt(...this.fixed.l); if (this.fixed.fov) { this.cam.fov = this.fixed.fov; this.cam.updateProjectionMatrix(); } this.cam.updateMatrixWorld(); return; }
    this.idle += dt; if (this.idle > 1.4 && Math.abs(r.v) > 1.2) { const k = Math.exp(-dt * 2.2); this.ox = wrap(this.ox) * k; this.oy *= k; }
    const face = r.h - r.beta * .62 + r.r * .1; this.yaw = snap ? r.h : this.yaw + wrap(face - this.yaw) * (1 - Math.exp(-dt * (3.6 + sp * 2.4)));   // follow where the bike travels, so a slide is seen from the side
    this.ax = snap ? 0 : damp(this.ax || 0, Math.max(-9, Math.min(5, r.ax)), 3.2, dt);
    // a wall right behind: swing round to the side with the most room instead of squeezing into the rider's back
    const slow = r.speed < 2, free = q => { const X = r.x + Math.sin(q) * (c.d + .5), Z = r.z + Math.cos(q) * (c.d + .5), f = this.col.cast(r.x, r.z, X, Z) * (c.d + .5); return slow && this.col.blocked(r.x, r.z, X, Z) ? Math.min(f, 1.2) : f; }, b0 = this.yaw + this.ox; let want = 0; if (!this.menu && free(b0) < (this.dodge0 ? 3.7 : 3)) { let bs = -9; for (let i = -7; i <= 7; i++) { const o = i * .42, s = Math.min(free(b0 + o - .14), free(b0 + o), free(b0 + o + .14), c.d) - Math.abs(o) * .55 - Math.abs(o - (this.dodge0 || 0)) * .25; if (s > bs) { bs = s; want = o; } } } this.dodge0 = want; this.dodge = snap ? want : damp(this.dodge || 0, want, 3.2, dt);
    const M = this.menu, a = this.yaw + (M ? 2.42 + Math.sin(this.t * .07) * .13 : this.ox + this.dodge), D = M ? 4.6 : c.d + sp * .55 + this.ax * .085, up = M ? 1.12 : c.h + this.oy * c.d * .9, bx = Math.sin(a), bz = Math.cos(a), sx = Math.cos(a), sz = -Math.sin(a), side = M ? 1.25 : this.side;
    const y = r.y, tx = r.x + sx * side * .55, tz = r.z + sz * side * .55; let ex = r.x + bx * D + sx * side, ez = r.z + bz * D + sz * side; const hit = this.col.cast(tx, tz, ex, ez), w = Math.max(1.5, hit * D - .35) / D, k = hit < 1 ? w : 1; this.k = snap ? k : k < (this.k ?? 1) ? k : damp(this.k ?? 1, k, 3, dt); ex = tx + (ex - tx) * this.k; ez = tz + (ez - tz) * this.k;
    const H = damp(this._y ?? y, y, 9, snap ? 1 : dt); this._y = H; this.shake = Math.max(r.hit, this.shake - dt * 2.5); const n = f => Math.sin(this.t * f) * .5 + Math.sin(this.t * f * 1.7 + 2) * .5, j = sp * sp * .012 + this.shake * .085 + Math.min(1, r.slip / 4) * .012;
    this.cam.position.set(ex + n(31) * j, Math.max(.35, H + up * (.45 + .55 * this.k)) + n(37) * j, ez + n(29) * j);
    const ah = M ? 0 : 2.2 + sp * 3.5 - Math.min(2.2 + sp * 3.5, Math.abs(wrap(this.ox + this.dodge)) * 2.4), hx = -Math.sin(this.yaw), hz = -Math.cos(this.yaw); this.cam.lookAt(tx + (M ? sx * 1.0 : hx * ah), H + (M ? .95 : c.look), tz + (M ? sz * 1.0 : hz * ah)); this.cam.rotateZ(M ? 0 : r.lean * .16 + n(23) * this.shake * .02); this.cam.rotateX(M ? 0 : r.pit * .05);
    const f = M ? 42 : c.fov + sp * sp * 15 + Math.max(0, this.ax) * .5; if (Math.abs(f - this.cam.fov) > .02) { this.cam.fov = snap ? f : damp(this.cam.fov, f, 4, dt); this.cam.updateProjectionMatrix(); } this.cam.updateMatrixWorld();
  }
}
