// Procedural trees of the Serra Catarinense. Units are metres; q = 1 for close-up, lower for distance.
import * as THREE from 'three';
import { rng } from './leaves.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
class Build {
  constructor(seed, q) { this.perch = []; this.r = rng(seed); this.g = rng(seed + 77); /* accidents: broken and missing limbs */ this.f = rng(seed + 999); /* foliage dice, so both detail levels grow the same branches */ this.q = q; this.p = []; this.n = []; this.u = []; this.d = []; this.ix = []; this.cc = V(0, 0, 0); this.cr = V(1, 1, 1); }
  R(a, b) { return a + (b - a) * this.r(); }
  vert(p, n, u, v, kind, ao, sway, bark) { this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.u.push(u, v); this.d.push(kind, ao, sway, bark); return this.p.length / 3 - 1; }
  tube(pts, rad, sides, ao = 1, bark = 0) { // pts: Vector3[], rad: number[]
    sides = Math.max(3, Math.round(sides * (this.q < 1 ? .6 : 1))); let prev = null, up = V(.31, .1, .94), len = 0;
    for (let i = 0; i < pts.length; i++) {
      const t = (i < pts.length - 1 ? pts[i + 1].clone().sub(pts[i]) : pts[i].clone().sub(pts[i - 1])).normalize(), a = up.clone().cross(t).normalize(), b = t.clone().cross(a); if (i) len += pts[i].distanceTo(pts[i - 1]);
      const ring = []; for (let k = 0; k <= sides; k++) { const w = k / sides * 6.28318, n = a.clone().multiplyScalar(Math.cos(w)).addScaledVector(b, Math.sin(w)); ring.push(this.vert(pts[i].clone().addScaledVector(n, rad[i]), n, k / sides, len, 0, ao, Math.min(1, pts[i].y / 22) * .5, bark)); }
      if (prev) for (let k = 0; k < sides; k++) this.ix.push(prev[k], ring[k], prev[k + 1], prev[k + 1], ring[k], ring[k + 1]); prev = ring;
    }
  }
  card(c, size, tile, dir, ao = 1, sway = 1, asp = 1) { // a leaf spray facing roughly along dir
    const z = dir.clone().normalize(), x = V(this.R(-1, 1), this.R(-.6, .6), this.R(-1, 1)).cross(z).normalize(), y = z.clone().cross(x), o = [];
    const out = V((c.x - this.cc.x) / this.cr.x, (c.y - this.cc.y) / this.cr.y, (c.z - this.cc.z) / this.cr.z), od = Math.min(1, out.length()); out.normalize();
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = c.clone().addScaledVector(x, a * size * .5).addScaledVector(y, b * size * .5 * asp), n = out.clone().multiplyScalar(1.1).addScaledVector(z, .16).addScaledVector(x, a * .3).addScaledVector(y, b * .3).normalize(); o.push(this.vert(p, n, (tile % 4 + .5 + a * .498) / 4, ((tile >> 2) + .5 - b * .498) / 3, 1, ao * (.62 + .38 * od * od), sway, 0)); }
    this.ix.push(o[0], o[1], o[2], o[0], o[2], o[3]);
  }
  tuft(c, size, tile, dir, k, ao, sway) { for (let i = 0; i < k; i++) this.card(c.clone().add(V(this.R(-.2, .2), this.R(-.15, .15), this.R(-.2, .2)).multiplyScalar(size)), size * this.R(.85, 1.15), tile, dir.clone().add(V(this.R(-1, 1), this.R(-1, 1), this.R(-1, 1)).multiplyScalar(i ? 1.1 : .3)), ao, sway); }
  brush(c, up, S, ao) { // araucaria: a dense pom-pom of upright ropes on a branch tip
    const F = (a, b) => a + (b - a) * this.f(), u = up.clone().normalize(), x0 = V(F(-1, 1), .1, F(-1, 1)).cross(u).normalize(), z0 = u.clone().cross(x0), mid = c.clone().addScaledVector(u, S * .30), full = this.q >= 1;
    const nrm = p => p.clone().sub(mid).multiplyScalar(1 / S).addScaledVector(V((p.x - this.cc.x) / this.cr.x, (p.y - this.cc.y) / this.cr.y, (p.z - this.cc.z) / this.cr.z), .32).add(V(0, .12, 0)).normalize(), put = (p, tu, tv, a, sw) => this.vert(p, nrm(p), tu, tv, 1, ao * a, sw, 0), E = .498;
    const n = full ? 3 : 2, ph = F(0, 3); for (let i = 0; i < n; i++) { const a = ph + i / n * 3.1416, d = x0.clone().multiplyScalar(Math.cos(a)).addScaledVector(z0, Math.sin(a)), k = full ? .88 : 1, o = [[-1, 0], [1, 0], [1, 1], [-1, 1]].map(([s, h]) => put(c.clone().addScaledVector(d, s * S * .60 * k).addScaledVector(u, (h * 1.02 - .06) * S * k), (3.5 + s * E) / 4, (1.5 + E - h * 2 * E) / 3, h ? 1 : .50, .4)); this.ix.push(o[0], o[1], o[2], o[0], o[2], o[3]); }
    { const h = c.clone().addScaledVector(u, S * (full ? .42 : .50)), o = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => put(h.clone().addScaledVector(x0, a * S * .56).addScaledVector(z0, b * S * .56), (.5 + a * E) / 4, (.5 + b * E) / 3, .86, .4)); this.ix.push(o[0], o[1], o[2], o[0], o[2], o[3]); }
    if (!full) return; const N = 30; for (let k = 0; k < N; k++) { const a = k * 2.39996 + F(-.2, .2), th = 1.62 * Math.sqrt((k + .5) / N), r = x0.clone().multiplyScalar(Math.cos(a)).addScaledVector(z0, Math.sin(a)), L = S * F(.82, 1.06) * (1 - .20 * th / 1.6), w = S * .055, side = r.clone().cross(u).addScaledVector(r, F(-.5, .5)).addScaledVector(u, F(-.3, .3)).normalize(), tu = k % 4; let p = c.clone(), pr = null; for (let i = 0; i <= 3; i++) { const t = i / 3, g = th * (1.06 - .62 * t); if (i) p = p.clone().addScaledVector(r, Math.sin(g) * L / 3).addScaledVector(u, Math.cos(g) * L / 3); const o = [-1, 1].map(s => put(p.clone().addScaledVector(side, s * w), (tu + .5 + s * .40) / 16, (2.5 + E - t * 2 * E) / 3, .46 + .54 * t, .4 + .3 * t)); if (pr) this.ix.push(pr[0], pr[1], o[0], o[0], pr[1], o[1]); pr = o; } }
  }
  geo() { const g = new THREE.BufferGeometry(); g.userData.perch = this.perch; g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('aD', new THREE.Float32BufferAttribute(this.d, 4)); g.setIndex(this.ix); return g; }
}
const trunk = (b, H, lean, bow, n) => { const a = b.R(0, 6.28), dx = Math.cos(a), dz = Math.sin(a), pts = []; for (let i = 0; i <= n; i++) { const t = i / n, o = lean * t * H + Math.sin(t * 3.14) * bow; pts.push(V(dx * o, H * t - (i ? 0 : .6), dz * o)); } return pts; };
const at = (pts, t) => { const f = Math.min(.9999, t) * (pts.length - 1), i = f | 0; return pts[i].clone().lerp(pts[i + 1], f - i); };

function araucaria(b, H, o) { // crown depth, R radius, S brush size, bowl: 1 = arms lie flat then sweep up, 0 = arms rise in a V; young: a cone
  const q = b.q, P = trunk(b, H * .965, o.lean ?? .015, o.bow ?? .3, q < 1 ? 5 : 12), n = P.length - 1, rad = P.map((_, i) => H * .0168 * (1 - .42 * i / n - .3 * (i / n) ** 8) * (i ? 1 : 1.35)); b.tube(P, rad, 11, 1, 1);
  const W = o.whorls, top = P[n], R = o.R, S = o.S; b.cc = V(top.x, top.y - H * o.depth * .5, top.z); b.cr = V(R, H * o.depth * .62, R);
  const dome = r => top.y + S * .10 - R * (o.drop ?? .20) * (r / R) ** 2.5, tips = [];
  const arm = (p, e, r0, bend, sag, k) => { const m = q < 1 ? 3 : k, pts = []; for (let i = 0; i <= m; i++) { const s = i / m; pts.push(V(p.x + (e.x - p.x) * s, p.y + (e.y - p.y) * s ** bend - sag * Math.sin(3.1416 * s), p.z + (e.z - p.z) * s)); } b.tube(pts, pts.map((_, i) => r0 * (1 - .62 * i / m)), 5, .62, 1); return s => V(p.x + (e.x - p.x) * s, p.y + (e.y - p.y) * s ** bend - sag * Math.sin(3.1416 * s), p.z + (e.z - p.z) * s); };
  // storms, age and shade take limbs away: torn stubs on the bare trunk, a dead arm or two, holes in the crown
  const gap = o.gap ?? 0, sec = b.g() * 6.283; for (let i = 0; i < (o.stubs ?? 0); i++) { const y = 1 - o.depth - .03 - b.g() ** 1.4 * .42, c = at(P, y), a = b.g() * 6.283, l = .18 + b.g() ** 2 * 1.15, up = b.g() * .5 - .15, r0 = .028 + .018 * b.g(); b.tube([c, V(c.x + Math.cos(a) * (l * .5 + .15), c.y + up * l * .4, c.z + Math.sin(a) * (l * .5 + .15)), V(c.x + Math.cos(a) * (l + .15), c.y + up * l, c.z + Math.sin(a) * (l + .15))], [r0 * 1.5, r0 * 1.05, r0 * .8], 5, .8, 1); }
  for (let i = 0; i < (o.dead ?? 0); i++) { const c = at(P, 1 - o.depth - .02 - b.g() * .10), a = sec + 2 + b.g() * 3, l = R * (.35 + .35 * b.g()), e = V(c.x + Math.cos(a) * l, c.y - l * (.02 + .22 * b.g()), c.z + Math.sin(a) * l), f = arm(c, e, .05, 1.5, -.05 * l, 5); for (let k = 0; k < 3; k++) { const p = f(.45 + .2 * k), s = k % 2 ? 1 : -1, m = .4 + b.g() * .7; b.tube([p, V(p.x + Math.cos(a + s * .8) * m, p.y + m * (b.g() * .5 - .2), p.z + Math.sin(a + s * .8) * m)], [.018, .007], 3, .7, 1); } }
  for (let w = 0; w < W; w++) {
    const t = w / (W - 1), c = at(P, 1 - (o.depth * (1 - t) + .012)), L = o.young ? R * (1.02 - .84 * t) : R * (1 - .66 * t ** 1.25), nb = Math.round(b.R(5.6, 8) - (o.young ? 1 : 1.6 * t)), ph = b.R(0, 6.283);
    for (let k = 0; k < nb; k++) {
      const a = ph + k / nb * 6.283 + b.R(-.2, .2) * (1 + 1.2 * gap), l = L * b.R(.80 - .5 * gap, 1.06), dx = Math.cos(a), dz = Math.sin(a), ty = o.young ? c.y + l * (.10 + .5 * t) : Math.max(c.y + l * .10, dome(l) - S * (.55 + .9 * (1 - t) * b.r())), e = V(c.x + dx * l, ty, c.z + dz * l), bend = o.young ? 1.5 : 1.15 + 1.5 * (o.bowl ?? 1);
      { const lost = b.g(), hole = Math.cos(a - sec) > 1 - (o.hole ?? 0) && t < .75; if (t < .95 && (lost < gap || hole && lost < .85)) { if (b.g() < .55) { const q2 = .12 + .22 * b.g(); arm(c, V(c.x + dx * l * q2, c.y + l * q2 * .1, c.z + dz * l * q2), .030 + .010 * l, 1.2, 0, 2); } continue; } }
      const f = arm(c, e, .030 + .0125 * l, bend, l * (o.young ? .05 : .035 * (o.bowl ?? 1)), 6); tips.push([e, dx, dz, 1]);
      const ns = Math.round((o.young ? 1.4 : 4.2) * l / R + b.R(-.3, .5)); for (let i = 0; i < ns; i++) { const s = .56 + .36 * (i + b.r() * .7) / Math.max(1, ns), g = f(s), sd = i % 2 ? 1 : -1, ll = (l * .30 * (1.25 - s) + S * .55) * b.R(.85, 1.15), sa = sd * b.R(.65, 1.05), ex = dx * Math.cos(sa) - dz * Math.sin(sa), ez = dz * Math.cos(sa) + dx * Math.sin(sa), h = V(g.x + ex * ll, 0, g.z + ez * ll), rr = Math.hypot(h.x - top.x, h.z - top.z); h.y = o.young ? g.y + ll * .35 : g.y + Math.max(.18 * ll, (dome(rr) - S * .75 - g.y) * b.R(.35, .85)); arm(g, h, .016 + .004 * l, 1.9, 0, 3); tips.push([h, ex, ez, b.R(.74, .95)]); }
    }
  }
  tips.push([top.clone().add(V(0, -.1, 0)), 0, 0, 1.05]);
  for (const [e, dx, dz, k] of tips) { const r = Math.hypot(e.x - top.x, e.z - top.z), dn = o.young ? 0 : Math.min(1, Math.max(0, (dome(r) - S * .5 - e.y) / (S * 1.6))), up = V(dx * .34, 1, dz * .34).normalize(), sz = S * k * (o.young ? .62 + .5 * (top.y - e.y) / (H * o.depth) : 1); b.brush(e, up, sz, 1 - .38 * dn); if (dn < .2) b.perch.push([e.x + up.x * sz * .86, e.y + up.y * sz * .86, e.z + up.z * sz * .86]); }
}
function pine(b, H) {
  const q = b.q, P = trunk(b, H, .008, .15, 6); b.tube(P, P.map((_, i) => H * .0125 * (1 - .9 * i / 6)), 8, 1, 2); b.cc = V(0, H * .55, 0); b.cr = V(H * .2, H * .5, H * .2);
  const W = q < 1 ? 11 : 17; for (let w = 0; w < W; w++) { const t = w / W, y = .26 + .73 * t, c = at(P, y), L = H * .215 * (1 - t) ** .75 * (t < .14 ? .75 : 1) + .4, nb = q < 1 ? 5 : 6, ph = b.R(0, 6.28); for (let k = 0; k < nb; k++) { const a = ph + k / nb * 6.283 + b.R(-.3, .3), l = L * b.R(.75, 1.12), dx = Math.cos(a), dz = Math.sin(a), f = s => V(c.x + dx * l * s, c.y + l * (.12 + .38 * t) * s + l * .16 * s * s, c.z + dz * l * s); if (q >= 1 || k % 2) b.tube([f(0), f(.5), f(1)], [.055, .035, .012], 3, .55, 2); const m = q < 1 ? 2 : 4; for (let i = 0; i < m; i++) { const s = .35 + .68 * (i + .5) / m; b.tuft(f(s), (q < 1 ? 2.3 : 1.55) * (.65 + .5 * (1 - t)), 1, V(dx * .4, 1, dz * .4), q < 1 ? 1 : 2, .55 + .45 * s, .7); } } }
  b.perch.push([P[6].x, H * 1.02, P[6].z]); b.tuft(V(P[6].x, H * .985, P[6].z), 1.3, 1, V(1, .4, 0), 2, 1, .8);
}
function broad(b, H, o) { // forking hardwoods: canela, bracatinga, aroeira, cedro...
  const q = b.q, tips = [], stems = o.stems || 1; b.cc = V(0, H * (o.cy ?? .68), 0); b.cr = V(H * o.w, H * (o.ch ?? .36), H * o.w);
  const grow = (p, d, L, r, lv) => {
    const n = lv === 0 ? 4 : 2, pts = [p.clone()], dir = d.clone(); let c = p.clone(); for (let i = 1; i <= n; i++) { dir.add(V(b.R(-.16, .16), b.R(0, .10), b.R(-.16, .16)).multiplyScalar(o.twist ?? 1)).normalize(); c = c.clone().addScaledVector(dir, L / n); pts.push(c); }
    const r1 = r * (lv >= o.levels - 1 ? .35 : .66); if (lv < (q < 1 ? 3 : 4) || o.bare) b.tube(pts, pts.map((_, i) => r + (r1 - r) * i / n), lv ? (lv > 2 ? 3 : 5) : 8, lv ? .75 : 1, 0);
    const D = o.levels; if (lv >= D - 2 && lv < D) tips.push([pts[1], dir, lv]); if (lv >= D) { tips.push([c, dir, lv]); return; }
    const kids = lv === 0 ? 3 + (b.r() > .5) : 2 + (b.r() > .62), ph = b.R(0, 6.28); for (let k = 0; k < kids; k++) { const base = c.clone().addScaledVector(dir, -r1 * 1.1); const a = ph + k / kids * 6.283 + b.R(-.4, .4), sp = (lv ? .62 : .52) * (o.spread ?? 1) * b.R(.7, 1.25), x = V(1, 0, .2).cross(dir).normalize(), y = dir.clone().cross(x); grow(base, dir.clone().multiplyScalar(Math.cos(sp)).addScaledVector(x, Math.cos(a) * Math.sin(sp)).addScaledVector(y, Math.sin(a) * Math.sin(sp)).add(V(0, .12, 0)).normalize(), L * (lv ? .74 : .50) * b.R(.8, 1.15), r1 * .90, lv + 1); }
  };
  for (let s = 0; s < stems; s++) { const a = s * 2.4 + b.R(0, 1); grow(V(Math.cos(a) * .3 * (stems - 1), -.5, Math.sin(a) * .3 * (stems - 1)), V(Math.cos(a) * (stems > 1 ? .24 : .05), 1, Math.sin(a) * (stems > 1 ? .24 : .05)).normalize(), H * (o.bole ?? .42) * b.R(.88, 1.08), H * .019 / Math.sqrt(stems), 0); }
  if (o.skirt) for (let k = 0; k < 9; k++) { const a = k * 2.4 + b.R(-.4, .4), y = H * b.R(.36, .54), R = H * o.w * b.R(.35, .62), e = V(Math.cos(a) * R, y, Math.sin(a) * R), s = V(0, y * .72, 0); b.tube([s, s.clone().lerp(e, .5).add(V(0, -.1, 0)), e], [H * .005, H * .0035, H * .0015], 4, .6, 0); tips.push([V(Math.cos(a) * R, y, Math.sin(a) * R), V(Math.cos(a), .4, Math.sin(a)), 9]); }
  for (const [p, , lv] of tips) if (lv === o.levels) b.perch.push([p.x, p.y + (o.bare ? 0 : H * (o.ls ?? .13) * .55), p.z]);
  const per = (o.dens ?? 1) * (q < 1 ? 1 : 2.4); for (const [p, d, lv] of tips) { let k = per * (lv >= o.levels ? 1 : .6); k = Math.floor(k) + (b.r() < k % 1); for (let i = 0; i < k; i++) { const sz = H * (o.ls ?? .13) * (q < 1 ? 1.45 : 1), c = p.clone().add(V(b.R(-1, 1), b.R(-.6, .8), b.R(-1, 1)).multiplyScalar(sz * .45)); const y = (c.y - b.cc.y) / b.cr.y; b.card(c, sz * b.R(.8, 1.2), o.tile, d.clone().add(V(b.R(-1, 1), b.R(-.4, 1.2), b.R(-1, 1))), Math.min(1, .72 + .3 * y), 1); } }
}
function fern(b, H) { const P = trunk(b, H, .05, .1, 4); b.tube(P, [.17, .14, .13, .13, .12], 7, .6, 3); const top = P[4]; b.cc = V(top.x, H - .8, top.z); b.cr = V(2, 1.5, 2); const n = b.q < 1 ? 11 : 20; for (let k = 0; k < n; k++) { const a = k * 2.4, L = b.R(1.6, 2.3), e = .15 + 1.05 * k / n, dx = Math.cos(a), dz = Math.sin(a), sx = -dz, sz = dx, m = 5; let pr = null; for (let i = 0; i <= m; i++) { const t = i / m, x = L * t * .95, y = L * (e * t - (.55 + e * .55) * t * t), w = .36; const o = [-1, 1].map(s => b.vert(V(top.x + dx * x + sx * s * w, top.y + y - Math.abs(s) * .03, top.z + dz * x + sz * s * w), V(-dx * (t - .3) * .4 + sx * s * .3, 1, -dz * (t - .3) * .4 + sz * s * .3).normalize(), (2 + .004 + t * .992) / 4, (1 + .5 + s * .49) / 3, 1, .55 + .45 * t, t, 0)); if (pr) b.ix.push(pr[0], o[0], pr[1], pr[1], o[0], o[1]); pr = o; } } }
function shrub(b, H) { // vassoura: a low dome of fine sprays
  b.cc = V(0, H * .25, 0); b.cr = V(H * .62, H * .75, H * .62); const n = b.q < 1 ? 9 : 26; for (let k = 0; k < n; k++) { const a = k * 2.4, e = Math.asin((k + .5) / n), r = H * .42 * b.R(.7, 1.1), c = V(Math.cos(a) * Math.cos(e) * r, H * .16 + Math.sin(e) * r * 1.35, Math.sin(a) * Math.cos(e) * r); b.card(c, H * (b.q < 1 ? .62 : .44) * b.R(.8, 1.2), 3, V(Math.cos(a) + b.R(-.6, .6), .5 + b.R(-.5, .5), Math.sin(a) + b.R(-.6, .6)), .85, .6); }
}

// name, reference height, builder
export const SPECIES = [
  { id: 'araucariaA', h: 21, f: b => araucaria(b, 21, { depth: .20, R: 7.0, S: 1.62, whorls: 6, gap: .08, stubs: 7 }) },
  { id: 'araucariaB', h: 18, f: b => araucaria(b, 18, { depth: .22, R: 5.7, S: 1.5, whorls: 5, lean: .06, bow: 1.0, bowl: .12, drop: .12, gap: .10, stubs: 6, dead: 1 }) },
  { id: 'araucariaC', h: 24, f: b => araucaria(b, 24, { depth: .24, R: 7.9, S: 1.75, whorls: 7, bow: .4, drop: .26, gap: .14, stubs: 9, dead: 1 }) },
  { id: 'araucariaJovem', h: 11, f: b => araucaria(b, 11, { depth: .74, R: 2.9, S: 1.15, whorls: 10, young: 1 }) },
  { id: 'pinus', h: 20, f: b => pine(b, 20) },
  { id: 'canela', h: 13, f: b => broad(b, 13, { w: .34, cy: .60, ch: .42, levels: 4, tile: 2, dens: 1.7, ls: .18, bole: .25, spread: .95, skirt: 1 }) },
  { id: 'guamirim', h: 11, f: b => broad(b, 11, { w: .32, cy: .60, ch: .42, levels: 4, tile: 3, dens: 1.35, ls: .165, stems: 2, bole: .25, skirt: 1 }) },
  { id: 'bracatinga', h: 14, f: b => broad(b, 14, { w: .24, cy: .68, ch: .36, levels: 4, tile: 3, dens: 1.3, ls: .15, bole: .40, spread: .78 }) },
  { id: 'florida', h: 11, f: b => broad(b, 11, { w: .32, cy: .62, ch: .4, levels: 4, tile: 4, dens: 1.2, ls: .16, bole: .28 }) },
  { id: 'nua', h: 12, f: b => broad(b, 12, { w: .30, levels: 5, tile: 5, dens: .24, ls: .10, bole: .42, bare: 1, spread: .95, twist: 1.7 }) },
  { id: 'xaxim', h: 3.4, f: b => fern(b, 3.4) },
  { id: 'vassoura', h: 1.5, f: b => shrub(b, 1.5) },
  // araucarias with a past: half the crown gone; thin and forlorn; a middle-aged one still deep in the crown
  { id: 'araucariaD', h: 20, f: b => araucaria(b, 20, { depth: .24, R: 6.8, S: 1.55, whorls: 6, lean: .03, bow: .7, bowl: .8, gap: .16, hole: .75, stubs: 11, dead: 2 }) },
  { id: 'araucariaE', h: 22, f: b => araucaria(b, 22, { depth: .30, R: 5.6, S: 1.45, whorls: 6, lean: .02, bow: -.6, bowl: .5, drop: .10, gap: .36, stubs: 12, dead: 3 }) },
  { id: 'araucariaF', h: 16, f: b => araucaria(b, 16, { depth: .46, R: 4.9, S: 1.4, whorls: 8, lean: .03, bow: .5, bowl: .6, drop: .34, gap: .20, hole: .3, stubs: 6, dead: 1 }) },
];
export const ARAUCARIAS = [0, 1, 2, 3, 12, 13, 14];
export const buildTree = (s, q) => { const b = new Build(100 + s * 17, q); SPECIES[s].f(b); b.perch.sort((x, y) => y[1] - x[1]).splice(9); return b.geo(); };
