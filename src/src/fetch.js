// The oldest game: pick up a stick, throw it, Urso brings it back. st: '' nothing going on, 'hand', 'air', 'down' (lying where it fell), 'mouth'
import * as THREE from 'three';
import { pondAt, pondR } from './height.js'; import { pushOut } from './farms.js'; import { SPECIES } from './treegen.js';
const UP = new THREE.Vector3(0, 1, 0), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), REACH = 2.1;
export class Fetch {
  constructor(world) { this.w = world; this.st = ''; this.p = V(); this.q = Q(); this.v = V(); this.toy = world.litter.solo(); this.t = 0; }
  // the stick you are looking at, if you can reach it: { o } from the woods or { toy } from the last throw. m = how far from the middle of the view
  reach() {
    const w = this.w, P = w.player; if (this.st === 'hand' || this.st === 'air' || this.st === 'mouth' || w.free || P.petting || P.seat) return null; let best = null; const v = this.a ||= V(), test = (x, y, z, hit) => { const d = Math.hypot(x - P.p.x, z - P.p.z); if (d > REACH || Math.abs(y - P.p.y) > 1.6) return; v.set(x, y + .05, z).project(w.cam); const m = Math.hypot(v.x * .8, v.y); if (v.z > 1 || m > .85) return; if (!best || m < best.m) best = { ...hit, m }; };
    if (this.st === 'down') { test(this.p.x, this.p.y, this.p.z, { toy: 1 }); if (best && this.w.dog.st === 'offer') best.m -= .4; /* he put it there for you */ } for (const o of w.litter.sticks(P.p.x, P.p.z)) test(o.x, o.y, o.z, { o }); return best;
  }
  take(hit = this.reach()) {
    if (!hit) return false; const L = this.w.litter; if (hit.o) { if (this.st === 'down') L.leave(this.i, this.p, this.s, this.q, this.tint); hit.o.gone = true; L.last.x = 1e9; this.i = hit.o.i; this.s = Math.min(1, Math.max(.72, hit.o.s)); this.tint = hit.o.t; this.p.set(hit.o.x, hit.o.y, hit.o.z); this.q.copy(hit.o.q); }
    this.from = { p: this.p.clone(), q: this.q.clone() }; this.st = 'hand'; this.t = 0; this.w.player.dip = .42; this.say('twig', .35); return true;
  }
  // along the view, with a little loft; everything about the flight is known at once, so Urso can run to where it will land
  throw() {
    if (this.st !== 'hand' || this.t < .45) return false; const P = this.w.player, a = P.yaw, e = Math.min(1.05, Math.max(-.1, P.pitch + .42)), S = 12.4; this.v.set(-Math.sin(a) * Math.cos(e) * S + P.v.x * .6, Math.sin(e) * S, -Math.cos(a) * Math.cos(e) * S + P.v.y * .6); this.p.set(P.p.x - Math.sin(a) * .5 + Math.cos(a) * .25, P.y + P.eye + .1, P.p.z - Math.cos(a) * .5 - Math.sin(a) * .25); this.axis = V(Math.cos(a), .25, -Math.sin(a)).normalize(); this.spin = 11; this.hits = 0;
    const keep = [this.p.clone(), this.v.clone(), this.q.clone(), this.spin]; this.st = 'air'; for (let i = 0; i < 1400 && this.st === 'air'; i++) this.fall(1 / 120, true); this.land = this.p.clone(); [this.p, this.v, this.q, this.spin] = keep; this.hits = 0; this.st = 'air'; this.t = 0; this.rest = 0; this.fresh = true; this.say('whoosh', .5); return true;
  }
  fall(dt, dry) {
    const p = this.p, v = this.v, w = this.w, L = w.land; v.y -= 9.8 * dt; v.multiplyScalar(1 - .10 * dt); p.addScaledVector(v, dt); this.q.premultiply(Q().setFromAxisAngle(this.axis, -this.spin * dt));
    w.forest.near(p.x, p.z, 1.2, (t, d) => { if (t.sp === 10 || t.sp === 11) return; const h = p.y - t.y, H = SPECIES[t.sp].h * t.s, r = .06 + H * .012; if (d < r && h < H * .8) { const nx = (p.x - t.x) / (d || 1), nz = (p.z - t.z) / (d || 1), k = v.x * nx + v.z * nz; if (k < 0) { v.x -= 1.4 * k * nx; v.z -= 1.4 * k * nz; v.multiplyScalar(.6); if (!dry) this.say('knock', 1); } p.x = t.x + nx * r; p.z = t.z + nz * r; } });
    if (p.y - L.heightAt(p.x, p.z) < 4) { const x = p.x, z = p.z; pushOut(w.farms.blocks, p); if (Math.abs(p.x - x) + Math.abs(p.z - z) > .001) { v.x *= -.25; v.z *= -.25; } }
    const P = pondAt(p.x, p.z), wet = pondR(p.x, p.z) < 1.02 && L.heightAt(p.x, p.z) < P.y, g = wet ? P.y : (L.deckAt(p.x, p.z) ?? L.heightAt(p.x, p.z)) + .02; if (p.y > g) return; p.y = g;
    if (wet) { if (!dry) { this.say('splash', 1); const r = w.dog.rings?.(P)?.[2]; if (r) { r.x = p.x; r.y = p.z; r.z = 1; } } return this.settle(true); }
    if (!dry && v.y < -1.5) this.say('thud', Math.min(1, -v.y / 7)); const n = L.normalAt(p.x, p.z, .5), k = v.x * n[0] + v.y * n[1] + v.z * n[2]; if (k < 0) { v.x -= 1.32 * k * n[0]; v.y -= 1.32 * k * n[1]; v.z -= 1.32 * k * n[2]; } v.multiplyScalar(.58); this.spin *= -.55; if (++this.hits > 7 || v.length() < 1.1) this.settle(false);
  }
  settle(wet) { this.st = 'down'; this.wet = wet; this.lie(this.p.x, this.p.z, Math.atan2(...(e => [e.x, e.z])(V(0, 0, 1).applyQuaternion(this.q))), wet && this.p.y); }
  // flat on the ground, pointing along a
  lie(x, z, a, y) { const L = this.w.land, n = y ? [0, 1, 0] : L.normalAt(x, z, .4); this.p.set(x, y || (L.deckAt(x, z) ?? L.heightAt(x, z)) + .012, z); this.q.setFromUnitVectors(UP, V(...n)).multiply(Q().setFromAxisAngle(UP, a)); }
  // Urso's part
  bitten() { if (this.st !== 'down') return false; this.st = 'mouth'; return true; }
  dropped(x, z, a) { const P = pondAt(x, z); this.st = 'down'; this.wet = pondR(x, z) < 1.02 && this.w.land.heightAt(x, z) < P.y; this.lie(x, z, a, this.wet && P.y); this.say('thud', .25); }
  say(k, g) { const p = this.p.clone(); this.w.sound.dog(k, () => p, g); }
  update(dt) {
    this.t += dt; if (this.st === 'air') { let left = dt; while (left > 0 && this.st === 'air') { this.fall(Math.min(1 / 120, left)); left -= 1 / 120; } }
    if (this.st === 'down' && this.wet) this.p.y = pondAt(this.p.x, this.p.z).y + .008 * Math.sin(this.w.U.uTime.value * 1.7);
    if (this.st === 'down' && Math.hypot(this.p.x - this.w.player.p.x, this.p.z - this.w.player.p.z) > 60 && this.w.dog.st !== 'chase') { this.st = ''; if (!this.wet) this.w.litter.leave(this.i, this.p, this.s, this.q, this.tint); }
  }
  // after the camera has moved: where the stick is seen
  show() {
    const on = this.st === 'hand' || this.st === 'air' || this.st === 'down'; if (!on || this.st === 'hand' && this.w.free) return this.toy.set(null);
    if (this.st === 'hand') { const c = this.w.cam, P = this.w.player, k = Math.min(1, this.t / .45), e = k * k * (3 - 2 * k), b = Math.sin(P.bob) * .012, to = V(.36, -.36 + Math.abs(b), -.80 + b).applyQuaternion(c.quaternion).add(c.position), tq = c.quaternion.clone().multiply(Q().setFromEuler(new THREE.Euler(1.0, .42, .1))); this.p.lerpVectors(this.from.p, to, e); this.q.slerpQuaternions(this.from.q, tq, e); }
    this.toy.set(this.i, this.p, this.s, this.q, this.tint);
  }
}
