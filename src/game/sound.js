// Fully synthesised: single-cylinder engine, wet-tyre hiss, wind, distant town hum.
export class Sound {
  start() {
    if (this.c) { this.c.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(), m = this.m = c.createGain(); m.gain.value = .5; m.connect(c.destination);
    const len = c.sampleRate * 2, b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const noise = (type, f, q) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; const F = c.createBiquadFilter(); F.type = type; F.frequency.value = f; F.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(F).connect(g).connect(m); s.start(); return { F, g }; };
    this.hiss = noise('bandpass', 3800, .5); this.wind = noise('lowpass', 420, .4); this.town = noise('lowpass', 160, .3); this.town.g.gain.value = .11;
    const g = this.eg = c.createGain(), lp = this.lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500; lp.Q.value = 1.4; g.gain.value = .0; const ws = c.createWaveShaper(), cv = new Float32Array(257); for (let i = 0; i < 257; i++) cv[i] = Math.tanh((i / 128 - 1) * 2.4); ws.curve = cv; this.o = [[1, .5, 'sawtooth'], [.5, .55, 'triangle'], [2.01, .16, 'square']].map(([k, a, t]) => { const o = c.createOscillator(), q = c.createGain(); o.type = t; q.gain.value = a; o.connect(q).connect(ws); o.start(); return [o, k]; }); ws.connect(lp).connect(g).connect(m);
  }
  mute(v) { if (this.c) this.m.gain.setTargetAtTime(v ? 0 : .5, this.c.currentTime, .08); }
  update(r, inp) { if (!this.c) return; const t = this.c.currentTime, s = Math.min(1, Math.abs(r.v) / 16.7), rpm = 24 + (s > .02 ? 30 + 42 * s : 0) + r.thr * 18; for (const [o, k] of this.o) o.frequency.setTargetAtTime(rpm * k * (1 + Math.sin(t * 13) * .012), t, .07); this.lp.frequency.setTargetAtTime(300 + r.thr * 900 + s * 700, t, .08); this.eg.gain.setTargetAtTime(.085 + r.thr * .1 + s * .03, t, .08); this.hiss.g.gain.setTargetAtTime(s * .12, t, .1); this.hiss.F.frequency.setTargetAtTime(2600 + s * 2600, t, .1); this.wind.g.gain.setTargetAtTime(s * s * .3, t, .2); }
}
