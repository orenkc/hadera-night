// Thumbs: steer anywhere on the left, pedals on the right. Analogue steering, no fixed centre to hunt for.
const $ = id => document.getElementById(id), cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const isTouch = () => matchMedia('(pointer: coarse)').matches || new URLSearchParams(location.search).has('touch');
export class Touch {
  constructor(on) {
    this.v = { gas: 0, brake: 0, hold: 0, steer: 0 }; this.on = on; if (!on) return; document.body.classList.add('touch'); $('more').textContent = 'הסבר ואיכות'; new ResizeObserver(() => $('hud').style.setProperty('--oh', ($('order').offsetHeight ? $('order').offsetHeight + 2 : 0) + 'px')).observe($('order')); const z = $('steer'), k = $('knob'), base = $('track'); let id = null, x0 = 0;
    const move = e => { if (e.pointerId !== id) return; const d = cl(e.clientX - x0, -78, 78), n = d / 78; if (Math.abs(e.clientX - x0) > 78) x0 = e.clientX - d; this.v.steer = -Math.sign(n) * Math.pow(Math.abs(n), 1.35); k.style.transform = `translateX(${n * (base.offsetWidth / 2 - 31)}px)`; }, end = e => { if (e.pointerId !== id) return; id = null; this.v.steer = 0; k.style.transform = ''; base.classList.remove('on'); base.style.cssText = ''; };
    z.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; z.setPointerCapture(id); x0 = e.clientX; const r = z.getBoundingClientRect(); base.style.left = cl(e.clientX - r.left, base.offsetWidth / 2 + 6, r.width - 60) + 'px'; base.style.top = cl(e.clientY - r.top, 40, r.height - 40) + 'px'; base.classList.add('on'); e.preventDefault(); }); z.addEventListener('pointermove', move); z.addEventListener('pointerup', end); z.addEventListener('pointercancel', end);
    for (const [b, key] of [['tGas', 'gas'], ['tBrake', 'brake'], ['tSlide', 'hold']]) { const e = $(b), set = v => ev => { this.v[key] = v; e.classList.toggle('on', !!v); if (v) { e.setPointerCapture(ev.pointerId); navigator.vibrate?.(8); } ev.preventDefault(); }; e.addEventListener('pointerdown', set(1)); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) e.addEventListener(n, set(0)); }
    for (const n of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(n, e => e.preventDefault(), { passive: false }); document.addEventListener('touchmove', e => { if (e.cancelable && !e.target.closest('#sheet,#slip,#chat')) e.preventDefault(); }, { passive: false });
  }
  release() { for (const k in this.v) this.v[k] = 0; for (const b of ['tGas', 'tBrake', 'tSlide']) $(b)?.classList.remove('on'); }
  /** full screen and an awake display where the phone allows it */
  async immerse() { if (!this.on) return; try { if (!document.fullscreenElement) await document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }); } catch { /* iPhone Safari has no full screen for pages */ } try { this.lock ??= await navigator.wakeLock?.request('screen'); this.lock?.addEventListener('release', () => { this.lock = null; }); } catch { /* not allowed */ } }
}
