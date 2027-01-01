import { SPECIES } from './treegen.js'; import { Glider, PACE } from './glider.js';
// Where can you take off? Open ground, steep enough, the wind coming up at you, nothing in the way below.
const G = () => 7 - 1.5 * (PACE - 1); // what a wing just off the ground is sure to clear: 1 m down for every 7 ahead
const wrap = a => a - Math.round(a / 6.28318531) * 6.28318531;
// yes: { ok, yaw, drop }; no: { why }
export function check(w, x, z, quick) {
  const L = w.land, A = w.wind, y = L.heightAt(x, z), n = L.normalAt(x, z, 9), s = Math.hypot(n[0], n[2]) / n[1]; if (Math.max(Math.abs(x), Math.abs(z)) > 3600) return { why: 'too far away' };
  for (let a = 0; a < 9; a++) { const r = a ? 9 : 0; if (L.coverAt(x + Math.cos(a * .785) * r, z + Math.sin(a * .785) * r)[0] > 1.2) return { why: 'trees in the way' }; } if (w.farms.blocks.some(b => b.w > 2 && Math.hypot(b.x - x, b.z - z) < 20) || L.wetAt(x, z)) return { why: 'no room here' };
  if (s < .17) return { why: 'too flat' }; if (s > .95) return { why: 'too steep' };
  const down = Math.atan2(-n[0], -n[2]), into = Math.atan2(A.dir[0], A.dir[1]), off = wrap(into - down), blow = A.at(x, y + 2, z), sp = Math.hypot(blow[0], blow[2]); if (A.speed > 1.5 && Math.abs(off) > .96) return { why: Math.abs(off) > 2 ? 'wind from behind' : 'wind from the side' }; if (sp > 9.5) return { why: 'too much wind' };
  const yaw = down + Math.max(-.5, Math.min(.5, off)), fx = -Math.sin(yaw), fz = -Math.cos(yaw); let drop = 0; for (let d = 6; d < 760; d += d < 120 ? 7 : 16) { const X = x + fx * d, Z = z + fz * d, g = L.heightAt(X, Z), path = y + 1 - Math.max(0, d - 22) / G() - (d < 22 ? d * .12 : 2.6), c = L.coverAt(X, Z)[0]; drop = Math.max(drop, y - g); if (drop > 24 && g + 2 > path && c < 1) break; if (g + (c > 1.2 ? c * 1.15 + 2 : d < 30 ? -1 : .5) > path) return { why: c > 1.2 ? 'trees in the way' : 'not enough drop' }; }
  if (drop < 22) return { why: 'not enough drop' }; let clash = 0; w.forest.near(x, z, 14, (t, r) => { if (t.sp < 10 || t.sp > 11) clash ||= r < 7; }); if (clash) return { why: 'trees in the way' }; const q = { ok: 1, yaw, drop, x, z, y }; return quick || clears(w, q) ? q : { why: 'trees in the way' };
}
// the best ones around, apart from each other
export function sites(w, most = 6) {
  const c = []; for (let x = -2600; x <= 2600; x += 24) for (let z = -2600; z <= 2600; z += 24) { const q = check(w, x, z, true); if (q.ok) c.push(q); } const near = q => q.drop - Math.hypot(q.x + 150, q.z - 100) * .02; c.sort((a, b) => near(b) - near(a)); const A = w.wind, was = [A.heat, A.time], o = [], no = []; let n = 0; A.heat = A.time = 0; /* a quiet moment, the same every time */ for (const q of c) { if (o.length >= most || n > 45) break; if (!o.every(p => Math.hypot(p.x - q.x, p.z - q.z) > 260) || no.filter(p => Math.hypot(p.x - q.x, p.z - q.z) < 90).length > 2) continue; n++; clears(w, q) ? o.push(q) : no.push(q); } [A.heat, A.time] = was; return o;
}
// in the branches of something? r: how big the thing that touches them is
export function branches(w, x, y, z, r) {
  const L = w.land; let hit = null; const e = Math.max(Math.abs(x), Math.abs(z)); w.forest.near(x, z, 15, (t, d) => { if (hit || t.sp === 10 || t.sp === 11) return; const S = SPECIES[t.sp], h = S.h * t.s, q = (y - t.y) / h; if (q > 1 || q < -.05) return; const ara = t.sp < 3 || t.sp > 11, R = ara ? (q > .70 ? .27 : .03) : t.sp === 4 ? (q > .25 ? .20 * (1.08 - q) * 1.3 : .03) : t.sp === 3 ? .18 * (1.1 - q) : q > .3 ? .27 * Math.sqrt(Math.max(0, 1 - ((q - .62) / .42) ** 2)) : .03; if (d < R * h + r * .5) hit = { x: t.x, z: t.z, y: t.y + h * (ara ? .8 : .62), h }; });
  if (!hit && e > 1500) { const c = L.coverAt(x, z)[0], g = L.heightAt(x, z); if (c > 3 && y < g + c * .75) hit = { x, z, y: g + c * .6, h: c }; } return hit;
}
// try it: hands up, straight ahead for 25 seconds (13 with the small wing, and it may turn: there is no floating over everything with that one)
const tried = new Glider(), clears = (w, q) => glides(w, q, 0) || PACE > 1 && (glides(w, q, 1) || glides(w, q, -1));
function glides(w, q, side) {
  const g = tried, L = w.land, A = w.wind, fx = -Math.sin(q.yaw), fz = -Math.cos(q.yaw), x = q.x + fx * 13, z = q.z + fz * 13, W = A.at(x, q.y + 5, z); g.set(x, L.heightAt(x, z) + 1, z, q.yaw, [W[0], 0, W[2]], 8.2 * PACE); const air = (a, b, c) => A.at(a, b, c);
  for (let t = 0, T = PACE > 1 ? 13 : 25; t < T; t += 1 / 30) { if (side && t > 3) { const on = t < 6.5 ? 1 : 0; g.in.lean = side * .6 * on; g.in[side > 0 ? 'r' : 'l'] = .4 * on; } g.step(1 / 30, air); const p = g.p, h = p.y - L.heightAt(p.x, p.z); if (h < 0 && t < 5) { p.y -= h; g.v.y = Math.max(g.v.y, (L.heightAt(p.x + g.v.x, p.z + g.v.z) - p.y)); continue; } /* feet down again: keep running */ if (h < .9 && t > 5.5) return t > T * .56; if (h < -1) return false; if (h > 1.5 && h < 40) for (const k of [-3.2, 0, 3.2]) if (branches(w, p.x - fz * k, p.y - 1.5, p.z + fx * k, 2)) return false; } return true;
}
