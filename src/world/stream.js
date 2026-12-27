/** Geometry that exists only near you. items are bucketed by cell; build(list) returns meshes when a cell comes into range. */
export class Stream {
  constructor(scene, cell, radius, build) { Object.assign(this, { scene, cell, radius, build }); this.C = new Map(); }
  put(x, z, it) { const i = Math.floor(x / this.cell), j = Math.floor(z / this.cell), k = i * 4096 + j; let c = this.C.get(k); if (!c) this.C.set(k, c = { x: (i + .5) * this.cell, z: (j + .5) * this.cell, L: [], M: null }); c.L.push(it); }
  update(x, z, all = false) { let made = 0; for (const c of this.C.values()) { const d = Math.max(Math.abs(c.x - x), Math.abs(c.z - z)) - this.cell / 2; if (d < this.radius) { if (!c.M && (all || !made)) { c.M = this.build(c.L); for (const m of c.M) this.scene.add(m); made++; } } else if (c.M && d > this.radius + this.cell * .5) { for (const m of c.M) { this.scene.remove(m); m.geometry.dispose(); } c.M = null; } } return made; }
}
