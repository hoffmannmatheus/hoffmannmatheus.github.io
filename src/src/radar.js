// Where the sounds come from: you in the middle, what is ahead of you at the top. Distances are squeezed (square root), so that
// the cricket at your feet and the owl across the valley both fit.
import { t as tr, onLang } from './lang.js';
const FAR = 115, KIND = { leaves: ['leaves', '#9dbb86'], brook: ['brook', '#6fb4e8'], grilos: ['crickets', '#c6ff8a'], ras: ['frogs', '#7fe3ff'], asabranca: ['pigeon', '#ffd9a0'], sabia: ['thrush', '#ffd9a0'], coruja: ['owl', '#ffd9a0'], bacurau: ['nightjar', '#ffd9a0'] };
const TURN = 16, LINGER = 9, TAU = Math.PI * 2; // seconds: one sweep; how long a call stays on after it ends
export class Radar {
  constructor(el, heard) { this.el = el; this.heard = heard; this.x = el.getContext('2d'); this.on = 0; this.last = 0; this.calm = matchMedia('(prefers-reduced-motion: reduce)'); new ResizeObserver(() => this.size()).observe(el); this.size(); onLang(() => this.draw(this.last / 1000, this.seen)); }
  size() { const S = this.S = this.el.clientWidth || 340, k = Math.min(2, devicePixelRatio || 1); this.el.width = this.el.height = Math.round(S * k); this.x.setTransform(k, 0, 0, k, 0, 0); this.draw(this.last / 1000, this.seen); }
  // drawn 24 times a second, never when it is hidden or silent
  start() { if (this.raf) return; const f = ms => { const h = this.heard(), dt = (ms - this.last) / 1000; this.raf = requestAnimationFrame(f); if (dt < .04) return; this.last = ms; if (h) this.seen = h; this.on += ((h ? 1 : 0) - this.on) * (1 - Math.exp(-Math.min(dt, .2) * 1.6)); if (!h && this.on < .01) { this.on = 0; cancelAnimationFrame(this.raf); this.raf = 0; } this.draw(ms / 1000, this.seen); }; this.raf = requestAnimationFrame(f); }
  draw(t, h) {
    const x = this.x, S = this.S, R = S / 2 - 12, calm = this.calm.matches, at = (a, d) => { const r = R * Math.min(1, Math.sqrt(d / FAR)); return [Math.sin(a) * r, -Math.cos(a) * r]; }; x.clearRect(0, 0, S, S); x.save(); x.translate(S / 2, S / 2); x.font = '12px monaco,Consolas,"Lucida Console",monospace'; x.textBaseline = 'middle';
    x.lineWidth = 1; for (const d of [10, 30, 100]) { const r = R * Math.sqrt(d / FAR); x.strokeStyle = '#aab2bd40'; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); x.fillStyle = '#aab2bdb0'; x.textAlign = 'center'; const m = d + ' m', w = x.measureText(m).width + 8, X = r * .966, Y = r * .259; x.clearRect(X - w / 2, Y - 7, w, 14); x.fillText(m, X, Y); }
    const s = calm ? 0 : t / TURN % 1 * TAU; if (!calm && this.on && x.createConicGradient) { const g = x.createConicGradient(s - Math.PI / 2, 0, 0); g.addColorStop(0, 'rgba(165,225,121,0)'); g.addColorStop(.82, 'rgba(165,225,121,0)'); g.addColorStop(1, 'rgba(165,225,121,.15)'); x.globalAlpha = this.on; x.fillStyle = g; x.beginPath(); x.arc(0, 0, R * Math.sqrt(100 / FAR), 0, TAU); x.fill(); }
    x.globalAlpha = 1; x.fillStyle = '#E1E3E4'; x.beginPath(); x.arc(0, 0, 4, 0, TAU); x.fill(); if (!this.on || !h) return x.restore();
    const lit = a => calm ? 0 : Math.exp(-(((s - a) % TAU + TAU) % TAU) * 1.5); // just after the sweep went over it
    const name = (n, X, Y, side) => { const w = x.measureText(n).width, m = S / 2 - 3; let l = side < 0 ? X - 9 - w : X + 9; l = Math.max(-m, Math.min(m - w, l)); x.textAlign = 'left'; x.fillText(n, l, Y); };
    for (const b of h.beds) {
      if (b.v < .03) continue; const v = Math.sqrt(b.v); if (b.k === 'wind') { x.globalAlpha = this.on * .5 * v; x.strokeStyle = '#E1E3E4'; x.lineWidth = 2; x.beginPath(); x.arc(0, 0, R + 4, b.a - .3 - Math.PI / 2, b.a + .3 - Math.PI / 2); x.stroke(); if (b.first) { x.fillStyle = '#E1E3E4'; x.textAlign = 'center'; x.globalAlpha = this.on * (.3 + .5 * v); x.fillText(tr('wind'), 0, -R + 4); } continue; }
      const [n, c] = KIND[b.k], [X, Y] = at(b.a, b.d), q = calm ? .5 : (t * .35 + b.a) % 1; x.fillStyle = x.strokeStyle = c; x.globalAlpha = this.on * Math.min(1, v * (.55 + .45 * lit(b.a))); x.beginPath(); x.arc(X, Y, 2.6, 0, TAU); x.fill(); if (b.first) { const g = x.globalAlpha; x.globalAlpha = this.on * Math.min(1, .3 + .6 * v); name(tr(n), X, Y, X); x.globalAlpha = g; } x.lineWidth = 1; x.globalAlpha *= .5 * (1 - q); x.beginPath(); x.arc(X, Y, 3 + q * 9 * v, 0, TAU); x.stroke();
    }
    for (const b of h.calls) { // rings while it calls, then the mark fades
      const gone = h.T - b.end, e = gone > 0 ? 1 - gone / LINGER : 1; if (e <= 0) continue; const [n, c] = KIND[b.k], [X, Y] = at(b.a, b.d); x.fillStyle = x.strokeStyle = c; x.globalAlpha = this.on * e; x.beginPath(); x.arc(X, Y, 3.6, 0, TAU); x.fill(); { const m = `${tr(n)} ${Math.round(b.d)} m`, w = x.measureText(m).width, l = Math.max(3 - S / 2, Math.min(S / 2 - 3 - w, X - w / 2)), y = Y < 40 - S / 2 ? Y + 17 : Y - 17; x.fillStyle = '#2A2F38'; x.fillRect(l - 3, y - 7, w + 6, 14); x.fillStyle = c; x.textAlign = 'left'; x.fillText(m, l, y); }
      if (gone < 0) for (const o of calm ? [.4] : [0, .5]) { const q = calm ? o : ((h.T - b.t) * .55 + o) % 1; x.lineWidth = 1.5; x.globalAlpha = this.on * (1 - q); x.beginPath(); x.arc(X, Y, 4 + q * 20, 0, TAU); x.stroke(); }
    }
    x.restore();
  }
}
