// smoothstep that also accepts reversed edges (WGSL leaves edge0 > edge1 undefined)
import { float, clamp, nodeObject } from 'three/tsl';
export const smoothstep = (a, b, x) => { const e0 = typeof a === 'number' ? float(a) : a, e1 = typeof b === 'number' ? float(b) : b, t = clamp(nodeObject(x).sub(e0).div(e1.sub(e0)), 0, 1); return t.mul(t).mul(float(3).sub(t.mul(2))); };
