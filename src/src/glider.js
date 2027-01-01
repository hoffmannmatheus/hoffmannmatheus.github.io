// A paraglider: five pieces of an arched wing on rigid lines, 6.6 m above the pilot, each meeting the air on its own.
// Nothing here says "turn" or "swing": that comes out of where the forces act. Plain numbers in SI units, no graphics, so it also runs in node (tools/polar.mjs).
import { Vector3, Quaternion } from 'three';
export const G = 9.81, MASS = 95;
// The wings to choose from, for the same pilot. area m2, span m (arched), lines m, trim: how nose-down it is rigged (less = faster), drag: more (or less, a cleaner wing) than the trainer, stiff, calm: how hard its swings and its turning are damped, for its size; cloth: what CLOTH in cloth.js should be instead
export const WINGS = { trainer: { area: 25.5, span: 8.8, lines: 6.6, trim: .016, drag: 0, stiff: 1, calm: 1 }, sport: { area: 22, span: 8.5, lines: 6.1, trim: .002, drag: -.006, stiff: 1.3, calm: 2, cloth: { limp: .1, lip: .07, leg: 5.2, deep: .5, skew: .47 } } };
export let KIND, LINES, SPAN, CHORD, AREA, PACE; let S, R, big, W0; // filled in by fit()
const ARC = [-50, -26, 0, 26, 50].map(a => a * Math.PI / 180), SHARE = [.15, .225, .25, .225, .15];
export function fit(kind) { W0 = WINGS[KIND = kind]; S = AREA = W0.area; SPAN = W0.span; LINES = W0.lines; CHORD = 2.95 * S / 25.5 * 8.8 / SPAN; R = SPAN / 2 / Math.sin(ARC[4] * 1.12); big = S / 25.5 * (LINES / 6.6) ** 2; PACE = Math.sqrt(25.5 / S); } // PACE: how much faster than the trainer it flies; // big: size of the wing as far as swinging goes
fit('trainer');
export const TUNE = { fin: .038, yaw: .033, yaw2: .636, yaw4: .544, pitch: 95, roll: 3, cd0: .0125, Ix: 250, hold: .2, deep: .26, spin: .717, exit: 2.5, whirl: .6, light: 9.2, heavy: 1, bite: .2, dive: .15, press: .06 }; // hold: how much earlier a stalled piece stalls until its brake is let up; spin: how much of the yaw damping a half stalled wing loses
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// lift and drag of a piece of wing at angle of attack a (rad), b = how far its trailing edge is pulled down 0..1
export function section(a, b, out, lost = 0) {
  const a0 = -.075 - .165 * b, stall = .38 - TUNE.deep * b ** 3.2 - TUNE.hold * lost, lin = 4.05 * (a - a0), plate = 1.05 * Math.sin(2 * a), k = sm(stall, stall + .11, a), n = sm(-.13, -.055, a + TUNE.press * b); // k: how stalled; n: 0 when the front tucks under
  const cl = (lin * (1 - k) + plate * k) * n, free = lin * (1 - k); out.cl = cl; out.cd = TUNE.cd0 + W0.drag + .102 * free * free * .80 + .014 * b + .085 * b * b * b + k * (.16 + .08 * lost + (1.25 + .85 * lost) * Math.sin(a) ** 2) /* stalled cloth is a plate, pushed square to itself; with the brakes up it fills and pulls ahead again */ + (1 - n) * .14; out.k = k; return out;
}
export class Glider {
  constructor() {
    this.p = new Vector3(); this.v = new Vector3(); this.q = new Quaternion(); this.w = new Vector3(); // place, speed, attitude (x right, y up, -z ahead), rotation in its own axes
    this.in = { l: 0, r: 0, lean: 0, bar: 0, ears: 0 }; this.c = { l: 0, r: 0, lean: 0, bar: 0, ears: 0 }; // what the hands ask for, and what the wing has got so far
    this.fold = [0, 0]; this.sec = ARC.map(() => ({ cl: 0, cd: 0, k: 0, a: 0, v: 0, lost: 0 })); this.air = 10; this.load = 1; this.stall = 0; this.rho = 1.09; this.t = 0;
  }
  // steady flight towards yaw, in air that moves with wind [x, y, z]
  set(x, y, z, yaw, wind = [0, 0, 0], speed = 10.3 * PACE) {
    this.p.set(x, y, z); this.q.setFromAxisAngle(new Vector3(0, 1, 0), yaw); this.v.set(-Math.sin(yaw) * speed + wind[0], -1.15 * PACE ** 2 + wind[1], -Math.cos(yaw) * speed + wind[2]); this.w.set(0, 0, 0); this.fold = [0, 0]; for (const o of this.sec) o.lost = o.k = 0; for (const k in this.c) this.c[k] = this.in[k] = 0; this.load = 1; this.stall = 0;
  }
  // wind(x, y, z) -> [x, y, z]; asked for at both halves of the wing and the middle
  step(dt, wind) {
    const c = this.c, i = this.in, to = (k, r) => { c[k] += clamp(i[k] - c[k], -r * dt, r * dt); }; const most = Math.min(1, (TUNE.light * PACE / Math.max(1, this.air)) ** TUNE.heavy); /* fast air makes both brakes together too heavy to pull all the way: full travel only comes back as the speed goes */ const both = 1 - (1 - most) * sm(.15, .5, Math.min(i.l, i.r)); /* the deeper hand stays the deeper one */ for (const k of ['l', 'r']) c[k] += (i[k] * both - c[k]) * (1 - Math.exp(-dt * 7)); to('bar', 1.1); to('ears', .8); c.lean += (i.lean - c.lean) * (1 - Math.exp(-dt * 4.5)); this.t += dt;
    const X = tv1, at = (x, y) => { X.set(x, y, 0).applyQuaternion(this.q).add(this.p); return wind(X.x, X.y, X.z); }; const W = [at(-3, LINES - 1), at(0, LINES), at(3, LINES - 1)], low = at(0, 0); const n = Math.max(1, Math.ceil(dt / .004)), h = dt / n; for (let s = 0; s < n; s++) this.sub(h, W, low);
    for (const s of [0, 1]) { const o = this.sec[s ? 4 : 0], m = this.sec[s ? 3 : 1], bad = sm(-.035, -.11, Math.min(o.a, m.a + .03) + 1.3 * TUNE.press * c[s ? 'r' : 'l']) * sm(2, 5, o.v); this.fold[s] = clamp(this.fold[s] + (bad > .2 ? bad * 5 : -(.35 + .5 * c[s ? 'r' : 'l'])) * dt, 0, .8); } // a side that loses its pressure folds, and opens again by itself
    this.stall += (Math.max(...this.sec.map(s => s.k)) - this.stall) * (1 - Math.exp(-dt * 5));
  }
  sub(h, W, low) {
    const c = this.c, q = this.q, iq = tq.copy(q).conjugate(), F = tv2.set(0, 0, 0), M = tv3.set(0, 0, 0), v = tv4, w = this.w, eps = W0.trim - .060 * c.bar, ce = Math.cos(eps), se = Math.sin(eps), rho = this.rho, ears = c.ears;
    const local = W.map((a, i) => LW[i].set(this.v.x - a[0], this.v.y - a[1], this.v.z - a[2]).applyQuaternion(iq)); const cx = c.lean * .13; // leaning: the weight hangs from one side
    for (let i = 0; i < 5; i++) {
      const f = ARC[i], sf = Math.sin(f), cf = Math.cos(f), side = i < 2 ? 0 : 1, tip = i === 0 || i === 4, b = i === 2 ? (c.l + c.r) * .40 : (side ? c.r : c.l) * (tip ? 1 : .96), fold = i === 2 ? 0 : this.fold[side] * (tip ? 1 : .55), sz = 1 - Math.max(fold, tip ? ears * .85 : 0);
      const rx = R * sf - cx, ry = LINES - R * (1 - cf), rz = .0, U = local[i < 2 ? 0 : i === 2 ? 1 : 2], vx = U.x + w.y * rz - w.z * ry, vy = U.y + w.z * rx - w.x * rz, vz = U.z + w.x * ry - w.y * rx; // this piece through its own air
      const nx = sf * ce, ny = cf * ce, nz = se, ax = sf * se, ay = cf * se, az = -ce, uc = vx * ax + vy * ay + vz * az, un = vx * nx + vy * ny + vz * nz, V = Math.hypot(uc, un) + 1e-4, a = Math.atan2(-un, uc), o = section(clamp(a, -1.5, 1.5), b, this.sec[i], this.sec[i].lost); o.a = a; o.v = V; o.lost = clamp(o.lost + (o.k > .5 && b > .5 ? 4 : b < .45 ? -2.2 : 0) * h, 0, 1);
      const Q = .5 * rho * V * S * SHARE[i], L = Q * o.cl * sz, D = Q * (o.cd * (1 + .5 * fold) + .05 * fold + (tip ? ears * .17 : 0)); const fx = L * (nx * uc - ax * un) - D * (ax * uc + nx * un), fy = L * (ny * uc - ay * un) - D * (ay * uc + ny * un), fz = L * (nz * uc - az * un) - D * (az * uc + nz * un);
      F.x += fx; F.y += fy; F.z += fz; M.x += ry * fz - rz * fy; M.y += rz * fx - rx * fz; M.z += rx * fy - ry * fx;
    }
    { const u = v.set(this.v.x - low[0], this.v.y - low[1], this.v.z - low[2]).applyQuaternion(iq), V = u.length(), d = .5 * rho * V * .32; F.x -= u.x * d; F.y -= u.y * d; F.z -= u.z * d; M.x += .45 * u.z * d; M.z -= .45 * u.x * d; // the pilot, a little below the middle of it all
      const m = LW[1], Vm = m.length(), q_ = .5 * rho * Vm * S * SPAN; const K = TUNE, half = clamp(Math.abs(this.sec[0].k + this.sec[1].k - this.sec[3].k - this.sec[4].k) / 1.5, 0, 1), free = 1 - K.spin * half, grip = sm(.18, .34, Math.min(c.l, c.r)) * sm(1, 1.25, Vm / (10.3 * PACE)) * (1 - sm(K.dive, K.dive + .2, -this.v.y / Math.max(5, Vm))) /* not in a dive, or it would feed itself */, ease = 1 - K.whirl * grip; /* fast, and both brakes pulled: the speed goes into the turn, it whips you round */ const hold = 1 + K.exit * (1 - .9 * grip) * Math.max(0, this.load - 1.5) ** 1.5; /* loaded hard, the arched wing wants out of the turn, unless both brakes hold it in */ M.y += -q_ * K.fin * m.x * free - q_ * free * hold * W0.calm * (K.yaw + ease * (K.yaw2 * Math.abs(w.y) + K.yaw4 * Math.abs(w.y) ** 3)) * w.y; { const up = tv1.set(0, 1, 0).applyQuaternion(iq), O = w.dot(up); M.y += q_ * grip * K.bite * up.x * sm(.1, .5, Math.abs(up.x)); /* banked and pulled, the wing bites and keeps going round */ M.x -= (w.x - O * up.x) * K.pitch * big * W0.stiff * Vm; M.z -= (w.z - O * up.z) * K.roll * big * Vm; } /* swings die out; going round steadily is not a swing */ this.air = Vm; }
    const m_ = .25 + .75 * big, Ix = TUNE.Ix * m_, Iy = 190 * m_, Iz = 610 * m_, wx = w.x, wy = w.y, wz = w.z; w.x += (M.x - (Iz - Iy) * wy * wz) / Ix * h; w.y += (M.y - (Ix - Iz) * wz * wx) / Iy * h; w.z += (M.z - (Iy - Ix) * wx * wy) / Iz * h; const wl = w.length(); if (wl > 3.1) w.multiplyScalar(3.1 / wl);
    this.load += (F.length() / (MASS * G) - this.load) * Math.min(1, h * 12); F.applyQuaternion(q); this.v.x += F.x / MASS * h; this.v.y += (F.y / MASS - G) * h; this.v.z += F.z / MASS * h; this.p.addScaledVector(this.v, h);
    tq2.set(w.x * h / 2, w.y * h / 2, w.z * h / 2, 0); tq.copy(q).multiply(tq2); q.set(q.x + tq.x, q.y + tq.y, q.z + tq.z, q.w + tq.w).normalize();
  }
  get yaw() { const f = tv1.set(0, 0, -1).applyQuaternion(this.q); return Math.atan2(-f.x, -f.z); }
  get bank() { const r = tv1.set(1, 0, 0).applyQuaternion(this.q); return -Math.asin(clamp(r.y, -1, 1)); } // right wing down = positive
  get pitch() { const f = tv1.set(0, 0, -1).applyQuaternion(this.q); return Math.asin(clamp(f.y, -1, 1)); }
}
const tv1 = new Vector3(), tv2 = new Vector3(), tv3 = new Vector3(), tv4 = new Vector3(), tq = new Quaternion(), tq2 = new Quaternion(), LW = [new Vector3(), new Vector3(), new Vector3()];
