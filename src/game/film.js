// Vertical film mode: true 9:16 canvas, nothing drawn on it but the game, optional built-in recording.
const $ = id => document.getElementById(id);
export class Film {
  constructor({ renderer, camera, director, sound, canvas, dpr }) { Object.assign(this, { renderer, camera, director, sound, canvas, dpr }); this.on = false; this.hands = true; this.size = [1080, 1920]; }
  /** called right after a frame is drawn: hand exactly that picture to the recorder */
  push() { if (!this.vt) return; this.cx.drawImage(this.canvas, 0, 0, ...this.size); this.vt.requestFrame ? this.vt.requestFrame() : this.vs.requestFrame?.(); this.frames++; }
  enter() { this.on = true; document.body.classList.add('film'); this.fit(); this.director.start('film'); this.tip(); }
  leave() { if (this.rec) this.record(); this.on = false; document.body.classList.remove('film'); this.canvas.style.cssText = ''; this.director.stop(); this.fit(); }
  /** the picture is 9:16 whatever the window; recording renders at a full 1080 x 1920 */
  fit() {
    const r = this.renderer, W = innerWidth, H = innerHeight; if (!this.on) { r.setPixelRatio(this.dpr()); r.setSize(W, H, false); this.camera.aspect = W / H; this.camera.updateProjectionMatrix(); return; } const h = Math.min(H, W * 16 / 9), w = h * 9 / 16; Object.assign(this.canvas.style, { width: w + 'px', height: h + 'px', left: (W - w) / 2 + 'px', top: (H - h) / 2 + 'px', right: 'auto', bottom: 'auto' });
    if (this.rec) { r.setPixelRatio(1); r.setSize(...this.size, false); } else { r.setPixelRatio(this.dpr()); r.setSize(Math.round(w), Math.round(h), false); } this.camera.aspect = 9 / 16; this.camera.updateProjectionMatrix(); $('filmTip').hidden = (W - w) / 2 < 190;
  }
  tip(t) { const e = $('filmTip'); if (t) { $('filmMsg').textContent = t; } e.classList.remove('dim'); clearTimeout(this.tt); this.tt = setTimeout(() => e.classList.add('dim'), 6000); }
  key(c) {
    if (c === 'KeyB') { this.director.next(); return true; } if (c === 'KeyG') { this.hands = !this.hands; this.tip(this.hands ? 'טייס אוטומטי' : 'הרכיבה בידיים שלכם'); return true; } if (c === 'KeyN') { this.director.auto = !this.director.auto; this.tip(this.director.auto ? 'חיתוכים אוטומטיים' : 'השוט נעול'); return true; } if (c === 'KeyK') { this.record(); return true; } return false;
  }
  record() {
    if (this.rec) { this.rec.stop(); this.rec = null; this.vt = null; document.body.classList.remove('rec'); this.fit(); this.tip('ההקלטה נשמרת'); return; }
    if (!window.MediaRecorder || !this.canvas.captureStream) { this.tip('הדפדפן הזה לא מקליט. אפשר לצלם מסך'); return; } const type = ['video/mp4;codecs=avc1.640033,mp4a.40.2', 'video/mp4;codecs=avc1.640033,opus', 'video/mp4;codecs=vp9,opus', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)); this.rec = {}; this.fit(); const cv = document.createElement('canvas'); [cv.width, cv.height] = this.size; this.cx = cv.getContext('2d', { alpha: false }); const st = this.vs = cv.captureStream(0); this.vt = st.getVideoTracks()[0]; this.frames = 0; const a = this.sound.stream?.(); if (a) for (const t of a.getAudioTracks()) st.addTrack(t);
    const parts = [], R = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 24e6 }); R.ondataavailable = e => { if (e.data.size) parts.push(e.data); }; R.onstop = () => { const b = new Blob(parts, { type }), u = URL.createObjectURL(b), l = document.createElement('a'); this.last = { size: b.size, type, blob: b }; l.href = u; l.download = `yanshuf-${new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-')}.${/mp4/.test(type) ? 'mp4' : 'webm'}`; l.style.display = 'none'; document.body.append(l); l.click(); setTimeout(() => { l.remove(); URL.revokeObjectURL(u); }, 60000); }; R.start(1000); this.rec = R; document.body.classList.add('rec'); this.tip('מקליטים, 1080 על 1920');
  }
}
