// The birds you hear. Each one has a perch on a real tree (or a spot in the grass), sings from there, and is silent or gone when it leaves.
import { leanOff } from './trees.js';
import { blobMesh, wings, merge } from './creatures.js';
const ARA = [0, 1, 2, 3, 12, 13, 14], blk = [.02, .02, .022], wht = [.62, .60, .55];
// n birds; clips; hours; where: tree species or 'ground'; gap between songs, songs per bout, silence between bouts (s); size in units of a 23 cm bird; look
const KINDS = {
  sabia: { n: 3, clips: ['sabia1', 'sabia2'], on: 'day sunset sunrise', where: [5, 6, 7], gap: [8, 14], bout: [3, 5], rest: [195, 435], gain: .85, size: 1.05, look: { back: [.13, .085, .05], belly: [.46, .15, .035], head: [.13, .09, .055], bib: [.40, .33, .25] } },
  ticotico: { n: 3, clips: ['ticotico1'], on: 'day sunset sunrise', where: [6, 8, 9], gap: [9, 16], bout: [2, 5], rest: [240, 540], gain: .80, size: .72, look: { back: [.17, .10, .055], belly: [.42, .37, .30], head: [.30, .29, .27], cap: blk, bib: [.38, .14, .05] } },
  grimpeiro: { n: 3, clips: ['grimpeiro1', 'grimpeiro2'], on: 'day sunrise', where: ARA, gap: [9, 18], bout: [2, 3], rest: [270, 600], gain: .65, size: .78, look: { back: [.30, .13, .05], belly: [.36, .25, .15], head: [.20, .12, .07], tail: 1.5 } },
  trinca: { n: 2, clips: ['trinca1'], on: 'day sunset sunrise', where: [5, 7, 9], gap: [7, 13], bout: [3, 6], rest: [270, 600], gain: .75, size: .9, look: { back: [.12, .13, .06], belly: [.34, .27, .18], head: [.16, .16, .14], bib: [.5, .45, .36] } },
  gralha: { n: 3, clips: ['gralha1', 'gralha2'], on: 'day sunset sunrise', where: ARA, gap: [14, 30], bout: [1, 2], rest: [345, 750], gain: .75, size: 1.6, look: { back: [.02, .075, .30], belly: [.03, .10, .34], head: blk, bib: blk, tail: 1.25 } },
  bemtevi: { n: 2, clips: ['bemtevi1', 'bemtevi2'], on: 'day sunset sunrise', where: [9, 7], gap: [9, 18], bout: [2, 3], rest: [330, 645], gain: .70, size: 1.05, look: { back: [.17, .12, .06], belly: [.72, .50, .03], head: blk, cap: wht, bib: wht } },
  asabranca: { n: 2, clips: ['asabranca1'], on: 'day sunset sunrise', where: [0, 2, 4, 9], gap: [12, 22], bout: [2, 3], rest: [330, 645], gain: .60, size: 1.45, look: { back: [.17, .14, .13], belly: [.26, .17, .16], head: [.24, .16, .15], tail: 1.1 } },
  quero: { n: 2, clips: ['quero1'], on: 'day sunset sunrise', where: 'ground', gap: [25, 50], bout: [1, 1], rest: [330, 705], gain: .55, size: 1.35, wary: 24, look: { back: [.24, .21, .17], belly: wht, head: [.30, .30, .31], bib: blk, legs: 7 } },
  coruja: { n: 2, clips: ['coruja1', 'coruja2'], on: 'night', where: [5, 7, 9, 0], gap: [10, 18], bout: [2, 3], rest: [225, 360], gain: 1, size: 1.0, look: { back: [.17, .12, .08], belly: [.36, .28, .20], head: [.20, .14, .09], owl: 1 } },
  bacurau: { n: 3, clips: ['bacurau1', 'bacurau2'], on: 'night sunset', where: 'ground', gap: [5, 10], bout: [3, 5], rest: [210, 360], gain: .45, size: 1.2, look: { back: [.13, .095, .065], belly: [.20, .14, .09], head: [.15, .11, .075], low: 1, tail: 1.2 } },
};
const bk = [.05, .045, .04];
function perched(l) { // centimetres, feet at the origin, looking along +z
  const h = l.legs || (l.low ? -1.6 : 2.6), u = l.owl ? 1.35 : 1, T = l.tail || 1, H = h + (l.low ? 7.6 : 9.6) * (l.owl ? 1.05 : 1), hz = l.owl ? 2.2 : 5.0, hr = l.owl ? 3.5 : 2.45, b = l.bib || l.belly, p = [
    [0, h + 3.6, -4.2, 0, h + 6.2, 2.6, 2.7 * u, 3.0 * u, 2.4, ...l.back], [0, h + 2.4, -2, 0, h + 4.4, 3.6, 2.5 * u, 2.5 * u, 2, ...l.belly], [0, h + 6, 4.4, 0, h + 7.2, 4.8, 2.5, 2.1, 1.4, ...b],
    [0, H, hz, 0, H + .1, hz + .4, hr, hr, 1.4, ...l.head, 5.5], [0, H - .2, hz + hr * .8, 0, H - .5, hz + hr + (l.owl ? .5 : 2.1), .7, .28, .5, ...bk, 5.5], [0, h + 3.2, -6, 0, h + .8 - (l.low ? -1 : 1), -7 - 7 * T, 1.25, 1.05, 1.4, ...l.back]];
  if (l.cap) p.push([0, H + 1.4, hz - 1.4, 0, H + 1.5, hz + 1.2, 1.35, 1.2, .5, ...l.cap, 5.5]);
  for (const s of [-1, 1]) { p.push([s * hr * .74, H + .5, hz + hr * .5, s * hr * .74, H + .5, hz + hr * .55, l.owl ? 1 : .55, l.owl ? 1 : .55, .15, ...(l.owl ? [.5, .33, .04] : [.012, .012, .012]), 5.5]); if (l.owl) p.push([s * 2, H + 2.8, hz, s * 2.7, H + 4.7, hz - .2, .8, .25, .5, ...l.head, 5.5]); if (!l.low) p.push([s * 1.1, h + 2, -.2, s * 1.1, .1, .4, .5, .42, .3, .16, .09, .06]); }
  return blobMesh(p, .62);
}
function flying(l) {
  const T = l.tail || 1, k = l.owl ? 1.2 : 1; return merge([blobMesh([[0, 0, -4, 0, .2, 3.4, 2.5 * k, 2.8 * k, 2, ...l.back], [0, -.9, -2.5, 0, -.7, 3.2, 2.2 * k, 2.3 * k, 1.6, ...l.belly], [0, .7, 6, 0, .7, 6.6, 2.3 * k, 2.1 * k, 1.4, ...l.head], [0, .5, 8.6, 0, .3, 10.4, .6, .25, .4, ...bk], [0, 0, -6, 0, 0, -7 - 7 * T, 1.3, 1.6, 1.4, ...l.back]], .8), wings(17, 9, 2, (t, f) => l.back.map((v, i) => t > .6 ? v * .6 : f > .7 ? v * .8 : v + .02), 0, -.16)]);
}
const rnd = (a, b) => a + (b - a) * Math.random(), pick = l => l[Math.random() * l.length | 0];
export class Singers {
  constructor(zoo) {
    this.zoo = zoo; this.all = []; const gs = {};
    for (const k in KINDS) { const K = KINDS[k], g = [perched(K.look), flying(K.look)], H = (K.look.legs || (K.look.low ? -1.6 : 2.6)) + 7; for (let i = 0; i < K.n; i++) { const m = zoo.mesh(g[0], [H, 0, 2.6, 0]), f = zoo.mesh(g[1]); m.scale.setScalar(K.size * .0115); f.scale.setScalar(K.size * .0115); m.visible = f.visible = false; this.all.push({ kind: k, K, m, f, st: 'away', wait: 0, sing: 0, head: 0, yaw: 0, fp: 0, id: Math.random() * 9 }); } }
  }
  // somewhere to sit between r0 and r1 metres from (cx, cz), or null
  perch(K, cx, cz, r0, r1) {
    const Z = this.zoo, L = Z.land, F = Z.forest; if (K.where === 'ground') { const p = Z.open(cx, cz, r0, r1); return p && { x: p[0], z: p[1], y: L.heightAt(p[0], p[1]), sway: 0, ground: 1 }; }
    for (let i = 0; i < 14; i++) { const a = Math.random() * 6.283, r = rnd(r0, r1), x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, c = []; F.near(x, z, 20, t => { if (K.where.includes(t.sp) && !this.all.some(s => s.at && s.at.tree === t)) c.push(t); }); if (!c.length) continue;
      const t = pick(c), P = F.geo[t.sp][0].userData.perch; if (!P.length) continue; const p = pick(P), s = Math.sin(t.a), k = Math.cos(t.a), y = p[1] * t.s, hh = Math.min(1, y / 18), o = leanOff(t.lean, y); return { tree: t, x: t.x + (p[0] * k + p[2] * s) * t.s + o[0], y: t.y + y - .02, z: t.z + (-p[0] * s + p[2] * k) * t.s + o[1], bx: t.x, bz: t.z, sway: hh * hh * .34 }; }
    return null;
  }
  sit(b, p) { b.at = p; b.st = 'sit'; b.left = Math.round(rnd(...b.K.bout)); b.next = rnd(1, 6); b.m.visible = true; b.f.visible = false; b.yaw = Math.random() * 6.28; b.m.userData.u.uPerch.value.set(p.bx || 0, p.bz || 0, p.sway); this.zoo.put(b.m, p.x, p.y, p.z, b.yaw); }
  fly(b, p) { b.st = 'fly'; b.from = b.at; b.to = p; b.at = { tree: p.tree }; b.k = 0; b.len = Math.max(8, Math.hypot(p.x - b.from.x, p.y - b.from.y, p.z - b.from.z)); b.m.visible = false; b.f.visible = true; b.sing = 0; }
  // where a sound from this bird should come from right now
  voice(b) { return () => (b.f.visible ? b.f : b.m).position; }
  update(dt, cam, mode, flap) {
    const Z = this.zoo, A = Z.audio;
    for (const b of this.all) {
      const K = b.K, on = K.on.includes(mode); if (!on && (b.st !== 'fly') && (b.st === 'away' || Math.hypot(b.at.x - cam.x, b.at.z - cam.z) > 45)) { b.st = 'away'; b.at = null; b.wait = 0; b.m.visible = b.f.visible = false; continue; } // nobody vanishes in front of you: they just stop singing
      if (b.st === 'away') { if ((b.wait -= dt) > 0) continue; const p = this.perch(K, cam.x, cam.z, 16, 120); b.wait = 2; if (p) { this.sit(b, p); b.next = rnd(2, K.rest[1] * .8); } continue; }
      if (b.st === 'sit') {
        const d = Math.hypot(b.at.x - cam.x, b.at.y - cam.y, b.at.z - cam.z); if (d > 200) { b.st = 'away'; b.at = null; b.wait = rnd(0, 3); b.m.visible = false; continue; }
        if (d < 7.5) { const p = this.perch(K, b.at.x + (b.at.x - cam.x) * 5, b.at.z + (b.at.z - cam.z) * 5, 5, 45); if (p) { this.fly(b, p); continue; } }
        if (K.wary && d < K.wary && !b.warned) { b.warned = 1; b.next = rnd(.3, 2); } else if (d > K.wary * 2) b.warned = 0; // lapwings announce visitors
        b.sing -= dt; if (on && (b.next -= dt) < 0) { const s = A?.play(pick(K.clips), this.voice(b), K.gain * rnd(.85, 1.1)); if (s) { b.sing = s; b.left--; b.next = s + rnd(...K.gap); if (b.left <= 0) { b.left = Math.round(rnd(...K.bout)); b.next = s + rnd(...K.rest); b.go = Math.random() < .7 ? s + rnd(4, 25) : 1e9; } } else b.next = rnd(2, 6); }
        if (b.go !== undefined && (b.go -= dt) < 0) { b.go = undefined; const p = this.perch(K, b.at.x, b.at.z, 18, 65); if (p) { this.fly(b, p); continue; } }
        const T = Z.t, s = b.sing > 0; if (!s && Math.sin(T * .9 + b.id * 7) > .985) b.yaw += rnd(-.5, .5) * dt * 20; b.head += ((s ? -.42 + .12 * Math.sin(T * 17) : .10 * Math.sin(T * .7 + b.id)) - b.head) * Math.min(1, dt * 9); b.m.userData.u.uHead.value.y = b.head; Z.put(b.m, b.at.x, b.at.y, b.at.z, b.yaw, s ? -.14 + .025 * Math.sin(T * 17) : .04 * Math.sin(T * .5 + b.id));
      } else {
        b.k = Math.min(1, b.k + dt * 9 / b.len); const k = b.k, e = k * k * (3 - 2 * k), p = b.from, q = b.to, x = p.x + (q.x - p.x) * e, z = p.z + (q.z - p.z) * e, y = Math.max(Z.land.heightAt(x, z) + .3, p.y + (q.y - p.y) * e + Math.sin(3.1416 * k) * Math.min(5, b.len * .1)); b.fp += dt * 38 / Math.sqrt(K.size); const bound = Math.sin(b.fp * .13) > -.35; flap(b.f, bound ? .85 : .1, b.fp, .1, 0, bound ? 1 : .6); Z.put(b.f, x, y, z, Math.atan2(q.x - p.x, q.z - p.z), k < .12 ? -.4 : k > .9 ? -.4 : 0); if (k >= 1) { const yaw = b.f.rotation.y; const quiet = b.next - b.len / 9, left = b.left; this.sit(b, q); b.yaw = yaw; b.left = left; b.next = Math.max(quiet, rnd(3, 12)); } // moving house does not cut the rest short
      }
    }
  }
}
