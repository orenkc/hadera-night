// Builds full-detail facades for one city block at a time, off the main thread.
import { generate } from './bldgen.js';
let blocks, shops;
onmessage = ({ data: d }) => { if (d.blocks) { blocks = d.blocks; shops = d.shops; return; } const o = generate(blocks[d.k], null, shops, true), t = []; const M = o.meshes.map(m => { for (const v of Object.values(m.raw)) if (v?.buffer) t.push(v.buffer); return m; }); postMessage({ k: d.k, M }, t); };
