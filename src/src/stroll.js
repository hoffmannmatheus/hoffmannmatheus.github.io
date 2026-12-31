// The walk that walks itself: a loop over the trails that calls at the good spots, sits down, takes its time over the view, and goes on.
import { PONDS, CHALE, ROCK, FARMS } from './height.js';
// where to stop: near = where to leave the trail, seat = sit on the nearest bench, az = where to look when standing
const STOPS = [
  { near: [-21, 6.5], seat: [-25.3, -8.3] }, { near: [-246.6, 225.4], seat: [-249.9, 239.7] }, { near: [-342.5, 230], seat: [-350.7, 230.5] }, { near: [6.4, 247.7], seat: [-2.7, 242.8] },
  { near: [202.6, 136], seat: [192.8, 139.4] }, { near: [310.4, 167.6], seat: [306.7, 158.9] }, { near: [143.4, 40.2], az: 248.6, short: 1 }, { near: [39.2, 8.1], seat: [41.3, -6] } ];
const D = 57.29578, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), rnd = (a, b) => a + (b - a) * Math.random(), ease = t => t * t * (3 - 2 * t);
export class Stroll {
  constructor(world) { this.w = world; this.on = false; this.pace = 1.65; }
  start() {
    const w = this.w, P = w.player; if (this.on) return; this.on = true; this.list = STOPS.map(s => ({ ...s, node: w.trails.nearest(...s.near), bench: s.seat && P.seats.find(b => Math.hypot(b.bx - s.seat[0], b.bz - s.seat[1]) < 2) }));
    const from = w.trails.nearest(P.p.x, P.p.z); let b = 0, bd = 1e9; this.list.forEach((s, i) => { const r = w.trails.route(from, s.node), d = r ? r.length : 1e9; if (d < bd) { bd = d; b = i; } }); this.i = b; this.sway = Math.random() * 99; this.t = 0; P.keys = {};
    const here = P.seat && this.list.findIndex(s => s.bench === P.seat); if (P.seat && here >= 0) { this.i = here; this.arrive(); } else { P.seat = null; this.go(); }
  }
  stop() { if (!this.on) return; this.on = false; this.w.player.auto = null; this.w.lean = 0; setTimeout(() => { if (!this.on) this.w.slowZoom = false; }, 2500); }
  go() { const w = this.w, P = w.player, s = this.list[this.i], a = w.trails.nearest(P.p.x, P.p.z); this.path = w.trails.route(a, s.node) || [s.node]; this.k = 0; this.st = 'walk'; this.lost = 0; w.lean = 0; w.slowZoom = true; }
  arrive() {
    const w = this.w, P = w.player, s = this.list[this.i]; P.auto = null; if (s.bench && !P.seat) P.sit(s.bench); this.st = 'stay'; this.t = 0; const az = s.bench ? s.bench.az : s.az; this.shots = this.plan(az, s.short ? rnd(35, 55) : rnd(80, 150)); this.next(az); }
  // a slow sweep of the horizon, something worth a closer look, another sweep back, ...
  plan(az, T) {
    const w = this.w, c = w.player.p, F = [], see = (x, z, y, kind, z0) => { const d = Math.hypot(x - c.x, z - c.z), b = Math.atan2(x - c.x, -(z - c.z)) * D, e = wrap((b - az) / D) * D; if (d < 9 || d > 1100 || Math.abs(e) > 75) return; const y0 = c.y + 1.2; for (let i = 1; i < 24; i++) { const k = i / 24, X = c.x + (x - c.x) * k, Z = c.z + (z - c.z) * k, g = w.land.heightAt(X, Z) + (d > 60 && k > .12 && k < .93 ? w.land.coverAt(X, Z)[0] * .75 : 0); if (g > y0 + (y - y0) * k) return; } F.push({ az: b, el: Math.atan2(y - y0, d) * D, z: z0 ?? Math.min(1, .45 + d / 500), kind }); };
    for (const p of PONDS) see(p.x, p.z, p.y + .5, 'pond', .5); see(CHALE.x, CHALE.z, CHALE.y + 3, 'house'); see(ROCK.x, ROCK.z, w.land.heightAt(ROCK.x, ROCK.z) + 1, 'rocks'); for (const [x, z] of FARMS) see(x, z, w.land.heightAt(x, z) + 3, 'house'); for (const q of w.animals.cattle.all) see(q.x, q.z, q.y !== undefined ? q.y + 1 : w.land.heightAt(q.x, q.z) + 1, 'cow', .75); { let n = 0; w.forest.near(c.x, c.z, 90, (t, d) => { if (t.sp <= 3 && d > 24 && n++ < 60 && Math.random() < .2) see(t.x, t.z, t.y + 13 * t.s, 'tree', .6); }); }
    const o = []; let t = 0, side = Math.random() < .5 ? 1 : -1, last = ''; while (t < T) { const A = rnd(22, 40), d = rnd(18, 28); o.push({ az: az + side * A, el: rnd(-3, 2), z: 0, t: d }); t += d; side = -side; const L = F.filter(f => f.kind !== last); if (L.length && t < T) { const f = L[Math.random() * L.length | 0]; last = f.kind; o.push({ ...f, t: rnd(7, 10) }, { ...f, az: f.az + rnd(-2.5, 2.5), t: rnd(7, 13) }); t += o.at(-1).t + o.at(-2).t; } else if (t < T && Math.random() < .5) { o.push({ az: az + side * 12, el: rnd(12, 20), z: .15, t: 14 }); t += 14; } }
    o.push({ az, el: -2, z: 0, t: 6 }); return o; }
  next(az) { const P = this.w.player; this.shot = this.shots.shift(); this.s0 = { az: -P.ty * D, el: P.tp * D }; this.st_ = 0; if (this.shot) this.w.lean = this.shot.z; }
  // enough of this view: get up and go on. Between stops there is nothing to skip
  get resting() { return this.on && this.st !== 'walk'; }
  skip() { if (!this.resting) return false; this.w.player.seat = null; this.w.lean = 0; this.i = (this.i + 1) % this.list.length; this.go(); return true; }
  // called every frame before the world moves
  update(dt) {
    if (!this.on) return; const w = this.w, P = w.player, mine = performance.now() - (P.turned || -1e9) > 3500; P.soft = Math.max(P.soft || 0, .2); this.t += dt; const aim = (yaw, pitch, r) => { if (!mine) return; const k = 1 - Math.exp(-dt * r); P.ty += wrap(yaw - P.ty) * k; P.tp += (pitch - P.tp) * k; };
    if (this.st === 'stay') { // look around
      const s = this.shot; if (!s) { P.seat = null; this.i = (this.i + 1) % this.list.length; this.go(); return; } this.st_ += dt; if (!mine) { this.s0 = { az: -P.ty * D, el: P.tp * D }; w.lean = 0; this.st_ = Math.min(this.st_, .01); return; }
      const k = ease(Math.min(1, this.st_ / s.t)), a = this.s0.az + wrap((s.az - this.s0.az) / D) * D * k; w.lean = s.z; P.ty = -a / D; P.tp = (this.s0.el + (s.el - this.s0.el) * k) / D; if (this.st_ >= s.t) this.next(); return; }
    const L = this.path, s = this.list[this.i], p = P.p; let g; if (this.st === 'walk') { while (this.k < L.length - 1 && Math.hypot(L[this.k].x - p.x, L[this.k].z - p.z) < 2.6) this.k++; g = L[this.k]; if (this.k >= L.length - 1 && Math.hypot(g.x - p.x, g.z - p.z) < 1.6) { if (!s.bench) return this.arrive(); this.st = 'reach'; } }
    if (this.st === 'reach') { g = { x: s.bench.x, z: s.bench.z }; if (Math.hypot(s.bench.bx - p.x, s.bench.bz - p.z) < 1.9) return this.arrive(); }
    // a cow on the trail, a tree at the elbow: go round
    let dx = g.x - p.x, dz = g.z - p.z; const d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d; for (const c of w.animals.cattle.all) { const ax = p.x - c.x, az = p.z - c.z, q = Math.hypot(ax, az); if (q < 4.5 && ax * dx + az * dz < .5) { const e = ax * dz - az * dx > 0 ? 1 : -1, m = (1 - q / 4.5) * 2.4; dx += dz * e * m; dz -= dx * e * m; } }
    if (P.v.length() < .3 && this.t > 2) this.lost += dt; else this.lost = Math.max(0, this.lost - dt * .4); if (this.lost > 1.2) { const e = Math.floor(this.lost / 2) % 2 ? 1 : -1; [dx, dz] = [dx * .3 + dz * e, dz * .3 - dx * e]; } if (this.lost > 9) { this.lost = 0; if (this.st === 'reach') return this.arrive(); this.k = Math.min(L.length - 1, this.k + 3); }
    const fast = P.keys.ShiftLeft || P.keys.ShiftRight, want = (fast ? 4.6 : this.pace) * (.93 + .07 * Math.sin(this.t * .3)); P.auto = { x: p.x + dx * 3, z: p.z + dz * 3, sp: want };
    // eyes: along the trail a few steps ahead, wandering a little, now and then on the dog
    const far = L[Math.min(L.length - 1, this.k + 4)], q = this.st === 'reach' ? g : far, T = this.t + this.sway; let yaw = Math.atan2(-(q.x - p.x), -(q.z - p.z)) + .20 * Math.sin(T * .19) + .11 * Math.sin(T * .43 + 1), gy = w.land.heightAt(p.x + dx * 9, p.z + dz * 9) - p.y, pit = Math.atan2(gy, 9) * .75 - .05 + .05 * Math.sin(T * .27 + 2); const dog = w.dog; if (dog) { const a = Math.atan2(-(dog.x - p.x), -(dog.z - p.z)), dd = Math.hypot(dog.x - p.x, dog.z - p.z); if (Math.sin(T * .17) > .72 && dd < 16 && dd > 2 && Math.abs(wrap(a - yaw)) < 1.1) { yaw = a; pit = Math.atan2(dog.y + .5 - p.y - 1.6, dd); } }
    aim(yaw, pit, fast ? 1.5 : .85);
  }
}
