// The Serra with your eyes closed. Sound only: the hours go by slowly, from evening to night to morning and round again.
// Everything is scheduled minutes ahead on the audio clock, so a browser that puts the page to sleep does not leave a hole.
import { noise, bubbles, echo } from './noises.js';
// only voices without anything above 3 kHz: pigeon, owl, nightjar, and a thrush far away. No parakeets, hawks, lapwings or ibises here
export const VOICES = { asabranca: { clips: ['asabranca1'], on: [.8, .35, 0, .5], every: 150, g: .22, cut: 1500 }, sabia: { clips: ['sabia1', 'sabia2'], on: [.7, .5, 0, 1], every: 120, g: .085, cut: 1900 }, coruja: { clips: ['coruja1', 'coruja2'], on: [0, .35, 1, 0], every: 130, g: .20, cut: 1500 }, bacurau: { clips: ['bacurau1', 'bacurau2'], on: [0, .6, .7, .1], every: 150, g: .085, cut: 1700 } };
export const HOURS = ['day', 'sunset', 'night', 'sunrise'], LONG = [25, 25, 75, 25], CYCLE = LONG.reduce((a, b) => a + b) * 60; // minutes
const LEVEL = { wind: [.50, .36, .24, .26], leaves: [.12, .08, .035, .05], brook: [.30, .32, .34, .34], grilos: [.006, .030, .044, .016], ras: [0, .055, .11, .05] };
// how much of each hour there is, s seconds into the cycle: each one holds, then melts into the next over ten minutes
export function hours(s) { s = ((s % CYCLE) + CYCLE) % CYCLE; const w = [0, 0, 0, 0]; let i = 0; while (s >= LONG[i] * 60) { s -= LONG[i] * 60; i++; } const left = LONG[i] * 60 - s, k = left < 600 ? 1 - left / 600 : 0, e = k * k * (3 - 2 * k); w[i] = 1 - e; w[(i + 1) % 4] = e; return w; }
export const begin = i => LONG.slice(0, i).reduce((a, b) => a + b, 0) * 60;
// Where everything is, seen from where you lie: a = bearing (0 ahead, clockwise), d = metres. What you hear and what the radar shows both come from here
const PLACE = { wind: [[-20, 200], [20, 200]], leaves: [[30, 14], [213, 18]], brook: [[333, 20], [12, 30]], grilos: [[316, 6], [143, 9], [174, 12]], ras: [[204, 40], [136, 55]] }, RAD = Math.PI / 180;
const place = (k, i) => ({ a: PLACE[k][i][0] * RAD, d: PLACE[k][i][1] });
// how loud a steady sound is at T: its hour, and its own slow breathing
const slowly = (l, T) => .5 + .5 * Math.sin(T * .021 + l.k) * Math.sin(T * .0083 + l.k * 2);
const loud = (k, i, l, T, w) => { const slow = slowly(l, T), gust = k === 'wind' || k === 'leaves' ? .45 + .75 * slow : k === 'brook' ? .9 + .1 * slow : .35 + .65 * slow; return mix(LEVEL[k], w) * gust * (i ? .8 : 1); };
const mix = (l, w) => l.reduce((a, v, i) => a + v * w[i], 0), AHEAD = 420, STEP = 6;
export class Night {
  constructor(ctx, out, buf) { this.c = ctx; this.out = out; this.buf = buf; this.nb ||= noise(ctx); this.bb = bubbles(ctx); this.ir = echo(ctx); this.run = null; this.birds = 1; }
  // begin at a point of the cycle; whatever is playing dissolves into it
  play(from) {
    const c = this.c, t = c.currentTime + .05; this.stop(6); const bus = c.createGain(), src = []; bus.gain.setValueAtTime(0, t); bus.gain.linearRampToValueAtTime(1, t + 7); bus.connect(this.out);
    const loop = (b, end, type, f, q, [kind, n], rate = 1) => { const at = place(kind, n), pan = Math.sin(at.a); const s = c.createBufferSource(), F = c.createBiquadFilter(), v = c.createGain(), p = c.createStereoPanner?.() || c.createGain(); s.buffer = b; s.loop = true; s.loopStart = end[0]; s.loopEnd = end[1]; s.playbackRate.value = rate; F.type = type; F.frequency.value = f; F.Q.value = q; v.gain.value = 0; if (p.pan) p.pan.value = pan; s.connect(F).connect(v).connect(p).connect(bus); s.start(t, end[0] + Math.random() * (end[1] - end[0])); src.push(s); return { v: v.gain, f: F.frequency, k: Math.random() * 99, ...at }; };
    const N = [0, 8.5], B = this.buf, L = { wind: [loop(this.nb, N, 'lowpass', 240, .3, ['wind', 0]), loop(this.nb, N, 'lowpass', 300, .3, ['wind', 1], .83)], leaves: [loop(this.nb, N, 'bandpass', 1500, .4, ['leaves', 0], .9), loop(this.nb, N, 'bandpass', 1250, .4, ['leaves', 1], .8)], brook: [loop(this.bb, [0, 7], 'lowpass', 1700, .3, ['brook', 0], .84), loop(this.bb, [0, 7], 'lowpass', 1500, .3, ['brook', 1], .71)], grilos: [], ras: [] };
    if (B.grilos) for (const [i, r] of [.80, .86, .74].entries()) L.grilos.push(loop(B.grilos, [.06, B.grilos.duration - .06], 'lowpass', 3600, .3, ['grilos', i], r)); if (B.ras) for (const [i, r] of [.92, .83].entries()) L.ras.push(loop(B.ras, [.06, B.ras.duration - .06], 'lowpass', 1300, .3, ['ras', i], r));
    const rv = c.createConvolver(); rv.buffer = this.ir; const rg = c.createGain(); rg.gain.value = .8; rv.connect(rg).connect(bus); this.run = { bus, src, L, rv, calls: [], t0: t, from, to: t, next: Object.fromEntries(Object.keys(VOICES).map(k => [k, t + 15 + Math.random() * this.gap(k)])) }; this.plan();
  }
  hour() { const r = this.run; return r ? hours(r.from + this.c.currentTime - r.t0) : null; }
  // write the next minutes down; harmless to call as often as you like
  plan() {
    const r = this.run, c = this.c; if (!r) return; const end = c.currentTime + AHEAD; if (r.to < c.currentTime) r.to = c.currentTime + .1;
    for (; r.to < end; r.to += STEP) { const w = hours(r.from + r.to - r.t0), T = r.to; for (const k in r.L) r.L[k].forEach((l, i) => { l.v.setTargetAtTime(loud(k, i, l, T, w), T, 3.5); if (k === 'wind') l.f.setTargetAtTime(170 + 200 * slowly(l, T), T, 4); }); }
    for (const k in VOICES) { const V = VOICES[k]; while (r.next[k] < end) { const T = r.next[k], on = mix(V.on, hours(r.from + T - r.t0)); let t = T; if (Math.random() < on) { const n = 1 + Math.random() * 2.6 | 0, a = Math.random() * 6.2832, d = 45 / (.45 + .55 * Math.random()); /* 45 to 100 m, any side */ for (let i = 0; i < n; i++) t += this.call(k, t, a, d) + (7 + Math.random() * 9) * (this.birds > 4 ? .6 : 1); } r.next[k] = t + this.gap(k) * (.5 + Math.random()); } }
  }
  call(k, t, a, d) { const V = VOICES[k], back = .5 - .5 * Math.cos(a), far = 45 / d * (1 - .15 * back), pan = .85 * Math.sin(a), c = this.c, /* farther is softer, behind you a little duller */ r = this.run, b = this.buf[V.clips[Math.random() * V.clips.length | 0]]; if (!b) return 0; const s = c.createBufferSource(), f = c.createBiquadFilter(), v = c.createGain(), w = c.createGain(), p = c.createStereoPanner?.() || c.createGain(); s.buffer = b; s.playbackRate.value = .93 + Math.random() * .05; f.type = 'lowpass'; f.Q.value = .3; f.frequency.value = V.cut * (.75 + .35 * far) * (1 - .15 * back); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(V.g * far, t + .25); w.gain.value = .5; if (p.pan) p.pan.value = pan; s.connect(f).connect(v); v.connect(p).connect(r.bus); v.connect(w).connect(r.rv); s.start(t); r.src.push(s); r.calls = r.calls.filter(q => q.end > c.currentTime - 20); r.calls.push({ k, a, d, t, end: t + b.duration / s.playbackRate.value, s, v, w, p }); s.onended = () => { const i = r.src.indexOf(s); if (i >= 0) r.src.splice(i, 1); v.disconnect(); w.disconnect(); p.disconnect(); }; return b.duration; }
  // seconds between two visits of a bird; the owl never gets as busy as the others
  gap(k) { return VOICES[k].every / (k === 'coruja' ? Math.min(5, this.birds) : this.birds); }
  // how often birds call, 1 = seldom. Calls already written down but not begun are taken back and drawn again
  often(n) {
    this.birds = n; const r = this.run, now = this.c.currentTime; if (!r) return;
    r.calls = r.calls.filter(q => { if (q.t < now + .3) return true; q.s.onended = null; for (const e of [q.s, q.v, q.w, q.p]) e.disconnect(); try { q.s.stop(); } catch { } const i = r.src.indexOf(q.s); if (i >= 0) r.src.splice(i, 1); return false; });
    for (const k in r.next) r.next[k] = now + 4 + Math.random() * this.gap(k); this.plan();
  }
  // what can be heard right now, for the radar: v = 0..1
  heard() {
    const r = this.run, c = this.c; if (!r) return null; const T = c.currentTime - (c.outputLatency || 0), w = hours(r.from + T - r.t0), beds = []; for (const k in r.L) { const top = Math.max(...LEVEL[k]); r.L[k].forEach((l, i) => beds.push({ k, a: l.a, d: l.d, first: !i, v: Math.min(1, loud(k, i, l, T, w) / top) })); }
    return { T, beds, calls: r.calls.filter(q => q.t <= T) };
  }
  stop(sec = 3) { const r = this.run, t = this.c.currentTime; if (!r) return; this.run = null; const g = r.bus.gain; g.cancelScheduledValues(t); g.setValueAtTime(Math.min(1, Math.max(0, g.value)), t); g.linearRampToValueAtTime(0, t + sec); for (const s of r.src) try { s.stop(t + sec + .1); } catch { } setTimeout(() => r.bus.disconnect(), sec * 1000 + 1500); }
}
export const CLIPS = ['asabranca1', 'sabia1', 'sabia2', 'coruja1', 'coruja2', 'bacurau1', 'bacurau2', 'ras', 'grilos'];
