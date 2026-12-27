// Hand-painted (canvas) room backdrops: 12 apartments + 4 shop interiors, 4x4 tiles.
import * as THREE from 'three/webgpu';
export function interiorAtlas(px = 512) {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S * 4; const g = c.getContext('2d'); let sd = 5; const R = (a = 1, b) => { sd = (sd * 16807) % 2147483647; const r = sd / 2147483647; return b === undefined ? r * a : a + r * (b - a); }, pick = a => a[R(a.length) | 0];
  const box = (x, y, w, h, col, r = 3) => { g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const shade = (x, y, w, h, a = .35) => { const k = g.createLinearGradient(0, y, 0, y + h); k.addColorStop(0, `rgba(0,0,0,${a})`); k.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = k; g.fillRect(x, y, w, h); };
  const W = ['#b9ab97', '#c4bcae', '#a8b0ac', '#bda48c', '#c9c0b2', '#9fa6a8'];
  for (let i = 0; i < 16; i++) {
    g.save(); g.translate((i % 4) * S, (i >> 2) * S); g.beginPath(); g.rect(0, 0, S, S); g.clip(); g.fillStyle = pick(W); g.fillRect(0, 0, S, S); shade(0, 0, S, 60, .3);
    if (i < 12) {
      const t = i % 4;
      if (t === 0) { // living room
        box(60, 330, 390, 120, '#5a4a42', 24); box(80, 300, 350, 80, '#6d5a50', 20); for (const x of [100, 210, 320]) box(x, 318, 86, 56, pick(['#a0603c', '#3f5a66', '#c2a15a', '#7b7f86']), 14); for (let k = 0; k < 3; k++) { box(80 + k * 130, 110, 100, 120, '#2a241f', 2); box(88 + k * 130, 118, 84, 104, pick(['#7a8c86', '#b98a5a', '#8a5a4a', '#46566b']), 1); } }
      if (t === 1) { // bookshelf + door
        box(40, 90, 250, 370, '#4c3626', 3); for (let r = 0; r < 5; r++) { box(50, 100 + r * 71, 230, 62, '#1f1712', 1); let x = 54; while (x < 262) { const w = R(7, 18), h = R(34, 56); box(x, 160 + r * 71 - h, w, h, pick(['#8c3b2e', '#2f5561', '#c9b27a', '#4b5d3a', '#b7b0a2', '#6a4a72']), 1); x += w + 1.5; } } box(340, 130, 130, 330, '#7d6a55', 2); box(352, 142, 106, 150, '#8d7963', 2); box(352, 306, 106, 140, '#8d7963', 2); g.fillStyle = '#d6b45c'; g.beginPath(); g.arc(456, 300, 6, 0, 7); g.fill(); }
      if (t === 2) { // kitchen
        box(0, 90, S, 110, '#d9d4c8', 1); for (let k = 0; k < 5; k++) { box(4 + k * 102, 94, 96, 102, '#e6e1d6', 2); box(84 + k * 102, 160, 6, 26, '#777', 1); } box(0, 200, S, 110, '#9aa7a2', 0); g.strokeStyle = 'rgba(60,70,70,.35)'; for (let k = 0; k < 17; k++) { g.beginPath(); g.moveTo(k * 32, 200); g.lineTo(k * 32, 310); g.stroke(); } for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(0, 210 + k * 30); g.lineTo(S, 210 + k * 30); g.stroke(); } box(0, 306, S, 18, '#3a3532', 1); box(0, 324, S, 150, '#c9c2b4', 1); box(330, 210, 130, 264, '#aeb4b8', 5); box(340, 330, 110, 3, '#666', 0); box(60, 262, 44, 46, '#a33d2c', 5); box(140, 270, 30, 38, '#38546a', 4); }
      if (t === 3) { // tv wall
        box(110, 190, 290, 168, '#0c0d10', 5); const k = g.createLinearGradient(110, 190, 400, 358); k.addColorStop(0, '#8fc4ff'); k.addColorStop(.5, '#3d6fb8'); k.addColorStop(1, '#d98a5a'); g.fillStyle = k; g.fillRect(118, 198, 274, 150); box(70, 390, 370, 70, '#5b4231', 3); box(430, 230, 46, 230, '#2f4a2c', 20); for (let q = 0; q < 14; q++) { g.fillStyle = pick(['#3f6a34', '#2c4f27', '#567f3e']); g.beginPath(); g.ellipse(R(410, 500), R(180, 340), 9, 34, R(6), 0, 7); g.fill(); } }
      shade(0, 440, S, 72, -.0);
    } else {
      const k = i - 12, th = [['#7d2a1a', '#e9c48a'], ['#143a3e', '#d9e4d0'], ['#3a2616', '#f0b65a'], ['#26303c', '#ffffff']][k]; g.fillStyle = th[0]; g.fillRect(0, 0, S, S);
      for (let y = 210; y < 330; y += 24) for (let x = (y / 24 % 2) * 24 - 24; x < S; x += 48) box(x + 1, y + 1, 46, 22, k === 1 ? '#cfe0da' : k === 3 ? '#dfe3e6' : '#e6dccb', 1);
      for (let q = 0; q < 3; q++) { box(18 + q * 164, 60, 150, 120, '#0d0c0b', 4); box(26 + q * 164, 68, 134, 104, th[1], 2); g.fillStyle = th[0]; for (let l = 0; l < 6; l++) { g.fillRect(100 + q * 164, 80 + l * 14, 50, 4); g.fillRect(134 - 100 + q * 164, 80 + l * 14, 22, 4); } g.fillStyle = pick(['#c4552d', '#d9912f', '#7d9a3c']); g.beginPath(); g.ellipse(78 + q * 164, 130, 22, 18, 0, 0, 7); g.fill(); }
      if (k === 3) for (let r = 0; r < 4; r++) { box(0, 190 + r * 60, S, 6, '#777', 0); let x = 4; while (x < 500) { const w = R(12, 26), h = R(26, 48); box(x, 190 + r * 60 - h, w, h, pick(['#d23c2a', '#2a7fd2', '#f0c02a', '#3aa55a', '#f2f2ee', '#e0762a']), 2); x += w + 2; } }
      box(0, 336, S, 14, '#b9b2a6', 1); box(0, 350, S, 162, k === 1 ? '#0f2c2f' : '#4a2c1a', 0); for (let x = 0; x < S; x += 26) box(x + 2, 354, 22, 150, k === 1 ? '#16393d' : '#5a3722', 1);
      if (k === 0) { box(330, 190, 150, 148, '#8a8a88', 40); box(352, 240, 106, 66, '#1a0d06', 30); const f = g.createRadialGradient(405, 285, 4, 405, 285, 50); f.addColorStop(0, '#ffd27a'); f.addColorStop(1, 'rgba(255,90,10,0)'); g.fillStyle = f; g.fillRect(352, 240, 106, 66); } else for (let q = 0; q < 5; q++) { box(60 + q * 80, 296, 36, 40, pick(['#c9c9c4', '#7a7f85', '#b5532b']), 6); }
      for (let q = 0; q < 2; q++) { const x = 150 + q * 190; box(x - 26, 262, 52, 90, ['#1b1b1e', '#e8e4da'][q], 16); g.fillStyle = '#a9775a'; g.beginPath(); g.arc(x, 246, 15, 0, 7); g.fill(); box(x - 17, 226, 34, 14, th[1], 6); }
    }
    g.restore();
  }
  let out = c; if (px !== S) { out = document.createElement('canvas'); out.width = out.height = px * 4; out.getContext('2d').drawImage(c, 0, 0, px * 4, px * 4); }
  const t = new THREE.CanvasTexture(out); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
