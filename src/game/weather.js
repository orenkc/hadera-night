// Time of day and weather, as plain numbers. No rendering here, so it runs in node too.
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), D = Math.PI / 180, LAT = 32.43, LON = 34.93;
export const dayOfYear = (d = new Date()) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5);
/** hours the clock in Israel runs ahead of UTC on a given date */
export const tz = (d = new Date()) => { try { const p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', hour: 'numeric', hourCycle: 'h23', day: 'numeric' }).formatToParts(d), g = k => +p.find(q => q.type === k).value; return (g('hour') - d.getUTCHours() + 48) % 24; } catch { return 2; } };
export const nowMinutes = (d = new Date()) => ((d.getUTCHours() + tz(d)) * 60 + d.getUTCMinutes()) % 1440;
/** where the sun really stands over Hadera. x = east, y = up, z = south */
export function sun(min, doy, off) {
  const B = 2 * Math.PI * (doy - 81) / 364, eq = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B), H = ((min + eq) / 60 - off + LON / 15 - 12) * 15 * D, dec = 23.45 * D * Math.sin(2 * Math.PI * (284 + doy) / 365), sl = Math.sin(LAT * D), c = Math.cos(LAT * D);
  const y = sl * Math.sin(dec) + c * Math.cos(dec) * Math.cos(H), x = -Math.cos(dec) * Math.sin(H), n = Math.sin(dec) * c - Math.cos(dec) * Math.cos(H) * sl; return { x, y, z: -n, el: Math.asin(cl(y, -1, 1)) / D };
}
export function sunTimes(doy, off) { let r = 360, s = 1080, p = sun(0, doy, off).el; for (let m = 2; m < 1440; m += 2) { const e = sun(m, doy, off).el; if (p < -.8 && e >= -.8) r = m; if (p >= -.8 && e < -.8) s = m; p = e; } return [r, s]; }
/** what kind of shift: where the clock starts and how long it runs */
export function period(k, doy, off, now) { const [r, s] = sunTimes(doy, off), q = (v, n) => Math.round(v / n) * n; return k === 'now' ? [now, 240] : k === 'morning' ? [q(r - 20, 10), 240] : k === 'dusk' ? [q(s - 90, 10), 240] : k === 'night' ? [60, 240] : [600, 1440]; }
//            cover dark rain fog dust wind pass(sunlight let through)
export const SKY = { clear: { cover: .08, dark: 0, rain: 0, fog: 0, dust: 0, wind: .35 }, fair: { cover: .42, dark: .05, rain: 0, fog: 0, dust: 0, wind: .5 }, cloudy: { cover: .82, dark: .35, rain: 0, fog: .05, dust: 0, wind: .6 }, drizzle: { cover: .86, dark: .4, rain: .3, fog: .12, dust: 0, wind: .5 }, rain: { cover: .95, dark: .65, rain: .75, fog: .16, dust: 0, wind: .9 }, storm: { cover: 1, dark: 1, rain: 1, fog: .22, dust: 0, wind: 1.6 }, fog: { cover: .5, dark: .1, rain: 0, fog: 1, dust: 0, wind: .12 }, sharav: { cover: .2, dark: 0, rain: 0, fog: 0, dust: 1, wind: 1.1 } };
export const NAMES = { clear: 'בהיר', fair: 'מעונן חלקית', cloudy: 'מעונן', drizzle: 'טפטוף', rain: 'גשם', storm: 'סופת ברקים', fog: 'ערפל', sharav: 'שרב' };
const NEXT = { clear: ['fair', 'fair', 'sharav', 'cloudy'], fair: ['cloudy', 'clear', 'drizzle'], cloudy: ['rain', 'drizzle', 'fair', 'storm'], drizzle: ['rain', 'fair', 'cloudy'], rain: ['storm', 'drizzle', 'fair', 'cloudy'], storm: ['rain', 'drizzle', 'fair'], fog: ['clear', 'fair'], sharav: ['fair', 'cloudy'] };
/** WMO weather codes, as forecast services send them */
export const fromCode = (c, cloud = 0) => c >= 95 ? 'storm' : c === 51 || c === 53 || c === 56 || c === 61 || c === 80 ? 'drizzle' : c >= 51 ? 'rain' : c === 45 || c === 48 ? 'fog' : cloud > 75 || c === 3 ? 'cloudy' : cloud > 25 || c === 2 ? 'fair' : 'clear';
export class Weather {
  constructor(rnd = Math.random) { this.rnd = rnd; this.now = { ...SKY.fair }; this.wet = 1; this.pool = 1; this.flash = 0; this.ev = []; this.set('fair', true); this.fixed = null; this.plan = null; this.left = 60; this.temp = null; this.bolt = 5; }
  set(k, snap) { const old = this.kind; this.kind = k; this.to = { ...SKY[k] }; this.left = 55 + this.rnd() * 60; if (snap) { Object.assign(this.now, this.to); this.wet = this.pool = this.to.rain > 0 ? 1 : k === 'fog' ? .35 : 0; } else if (old !== k) this.ev.push({ k: 'change', from: old, to: k }); }
  /** mode: 'auto' lets it change by itself, a kind pins it, and a plan ([{t, k, temp}]) follows a forecast */
  begin(mode, hour, plan = null) { this.ev.length = 0; this.fixed = SKY[mode] ? mode : null; this.plan = plan; if (plan?.length) { this.set(plan[0].k, true); this.temp = plan[0].temp; } else { this.temp = null; const R = this.rnd(); this.set(this.fixed || (hour < 7 || hour > 22 ? (R < .4 ? 'fair' : R < .65 ? 'drizzle' : R < .85 ? 'clear' : 'fog') : R < .6 ? 'fair' : 'clear'), true); if (!this.fixed && (hour < 5 || hour > 20)) this.wet = this.pool = Math.max(this.wet, .8); } }
  step(dt, min) {
    if (!(dt > 0)) return; const n = this.now, k = 1 - Math.exp(-dt / 7); for (const q in this.to) n[q] += (this.to[q] - n[q]) * k;
    if (this.plan) { const h = this.plan.filter(p => p.t <= min).at(-1); if (h && h.k !== this.kind) this.set(h.k); if (h) this.temp = h.temp; } else if (!this.fixed && (this.left -= dt) < 0) { const L = NEXT[this.kind], hour = min / 60 % 24; let q = L[this.rnd() * L.length | 0]; if (q === 'sharav' && (hour < 8 || hour > 18)) q = 'fair'; if (this.kind === 'clear' && hour > 3 && hour < 7.5 && this.rnd() < .5) q = 'fog'; this.set(q); }
    // the road soaks fast and dries slowly, puddles last longest; sun and wind help
    if (n.rain > .06) { this.wet = cl(this.wet + dt * n.rain * .09); this.pool = cl(this.pool + dt * n.rain * .035); } else { const d = (1 - n.cover * .6) * (.6 + n.wind * .4) * (n.dust > .4 ? 2 : 1); this.wet = cl(this.wet - dt * .011 * d); this.pool = cl(this.pool - dt * .007 * d); }
    this.flash = Math.max(0, this.flash - dt * 5); if (this.kind === 'storm' && n.dark > .75 && (this.bolt -= dt) < 0) { this.bolt = 5 + this.rnd() * 12; this.flash = 1; this.again = this.rnd() < .6 ? .16 : 0; this.ev.push({ k: 'thunder', d: .4 + this.rnd() * 3.5 }); } if (this.again > 0 && (this.again -= dt) <= 0) this.flash = .8;
  }
}
/** real forecast for Hadera. Only called when the player picks "now"; the request carries nothing but the town's coordinates */
export async function forecast(ms = 4000) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&hourly=temperature_2m,cloud_cover,weather_code&forecast_days=2&timezone=Asia%2FJerusalem`, { signal: c.signal, referrerPolicy: 'no-referrer', credentials: 'omit' }); if (!r.ok) return null; const h = (await r.json()).hourly; return h.time.map((_, i) => ({ t: i * 60 - 30, k: fromCode(h.weather_code[i], h.cloud_cover[i]), temp: Math.round(h.temperature_2m[i]) })); } catch { return null; } finally { clearTimeout(t); }
}
/** a believable temperature when there is no forecast */
export const guessTemp = (min, doy, k) => Math.round(20.5 - 6.8 * Math.cos((doy - 32) / 365 * 6.283) + 4.2 * Math.cos((min / 60 - 14.5) / 24 * 6.283) + (k === 'sharav' ? 9 : k === 'rain' || k === 'storm' ? -2.5 : k === 'cloudy' ? -1 : 0));
