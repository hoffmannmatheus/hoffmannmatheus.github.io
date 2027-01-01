// The air a glider flies in. The same wind the walk has, worked out properly: it climbs the hills, hurries over the tops, goes quiet and rough behind them, and warm ground sends up thermals.
// Flow over the hills: potential flow over shallow relief. Every wave of the landscape, of wave number k, lifts the wind by U·grad(h) at the ground and fades as exp(-k z) above it. One Fourier transform of the land, then one back per height.
// Thermals: size and strength by height after Allen, "Updraft Model for Development of Autonomous Soaring Uninhabited Air Vehicles" (AIAA 2006-1510).
import { Wind } from './wind.js';
const N = 256, CELL = 36, H = N * CELL / 2, LEVEL = [0, 25, 60, 110, 180, 280, 420, 620, 900, 1300], Q = LEVEL.length, TOP = 1000;
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, pause = () => new Promise(r => setTimeout(r));
function fft(re, im, o, st, inv) { // in place, length N, every st-th number from o
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const p = o + i * st, q = o + j * st; let t = re[p]; re[p] = re[q]; re[q] = t; t = im[p]; im[p] = im[q]; im[q] = t; } }
  for (let L = 2; L <= N; L <<= 1) { const a = (inv ? 2 : -2) * Math.PI / L, wr = Math.cos(a), wi = Math.sin(a), h = L >> 1; for (let i = 0; i < N; i += L) { let cr = 1, ci = 0; for (let k = 0; k < h; k++) { const p = o + (i + k) * st, q = p + h * st, xr = re[q] * cr - im[q] * ci, xi = re[q] * ci + im[q] * cr; re[q] = re[p] - xr; im[q] = im[p] - xi; re[p] += xr; im[p] += xi; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } } }
}
const fft2 = (re, im, inv) => { for (let i = 0; i < N; i++) fft(re, im, i * N, 1, inv); for (let i = 0; i < N; i++) fft(re, im, i, N, inv); };
export class Air extends Wind {
  constructor(land) { super(land); this.heat = 0; this.ready = this.on = false; this.home = [...this.dir]; this.quiet = this.speed; }
  // on: somebody is flying. Otherwise this is the plain wind of the walk, and the hour decides how strong it is
  set(v) { this.quiet = v; if (!this.on) this.speed = v; }
  fly(v) { this.on = v; if (!v) { this.speed = this.quiet; if (Math.hypot(this.dir[0] - this.home[0], this.dir[1] - this.home[1]) > .001) { this.dir[0] = this.home[0]; this.dir[1] = this.home[1]; this.ready = false; } } }
  // blow towards dir [x, z], a unit vector, at speed m/s (60 m above the ground)
  async build(dir, speed) {
    if (this.ready && Math.hypot(dir[0] - this.dir[0], dir[1] - this.dir[1]) < .001) { this.speed = speed; return; } this.dir[0] = dir[0]; this.dir[1] = dir[1]; const L = this.land, n = N * N;
    if (!this.hr) { const h = this.h = new Float32Array(n), re = this.hr = new Float64Array(n), im = this.hi = new Float64Array(n); let m = 0; for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) m += h[k] = L.heightAt((i + .5) * CELL - H, (j + .5) * CELL - H); m /= n; for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) re[k] = (h[k] - m) * (1 - sm(.80, .99, Math.max(Math.abs(i + .5 - N / 2), Math.abs(j + .5 - N / 2)) / (N / 2))); await pause(); fft2(re, im, false); this.sources(); await pause(); }
    const F = this.F = this.F || new Float32Array(n * Q * 3), d = 2 * Math.PI / (N * CELL), a = new Float64Array(n), b = new Float64Array(n), { hr, hi } = this;
    const back = async (A, oa, B, ob) => { // two real fields for the price of one: A + iB
      for (let j = 0, k = 0; j < N; j++) { const kz = (j < N / 2 ? j : j - N) * d; for (let i = 0; i < N; i++, k++) { const kx = (i < N / 2 ? i : i - N) * d, K = Math.hypot(kx, kz) || 1e-9, U = kx * dir[0] + kz * dir[1], s = Math.exp(-K * K * 900), p = A(kx, kz, K, U), q = B ? B(kx, kz, K, U) : [0, 0], edge = i === N / 2 || j === N / 2 ? 0 : s / n; const r1 = (hr[k] * p[0] - hi[k] * p[1]) * edge, i1 = (hr[k] * p[1] + hi[k] * p[0]) * edge, r2 = (hr[k] * q[0] - hi[k] * q[1]) * edge, i2 = (hr[k] * q[1] + hi[k] * q[0]) * edge; a[k] = r1 - i2; b[k] = i1 + r2; } }
      fft2(a, b, true); for (let k = 0; k < n; k++) { F[k * Q * 3 + oa] = a[k]; if (B) F[k * Q * 3 + ob] = b[k]; } await pause(); };
    for (let l = 0; l < Q; l++) { const z = LEVEL[l], e = K => .85 * Math.exp(-K * z); await back((kx, kz, K, U) => [U * kx / K * e(K), 0], l * 3, (kx, kz, K, U) => [U * kz / K * e(K), 0], l * 3 + 2); }
    for (let l = 0; l < Q; l += 2) { const up = z => (kx, kz, K, U) => [0, 1.15 * U * Math.exp(-K * z)]; await back(up(LEVEL[l]), l * 3 + 1, up(LEVEL[l + 1]), l * 3 + 4); }
    const S = this.lee = this.lee || new Float32Array(n), h = this.h; for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) { let t = 0; for (let q = 1; q < 26; q++) { const u = Math.round(i - dir[0] * q), v = Math.round(j - dir[1] * q); if (u < 0 || v < 0 || u >= N || v >= N) break; t = Math.max(t, h[v * N + u] - q * CELL * .17 - h[k]); } S[k] = t; } // how deep a place lies in the shelter of what is upwind of it
    this.speed = speed; this.ready = true;
  }
  // where warm air lets go: open ground, turned to the afternoon sun, a little higher than its surroundings
  sources() {
    const L = this.land, l = []; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5200; i++) { const x = (r() - .5) * 8600, z = (r() - .5) * 8600, c = L.coverAt(x, z), y = L.heightAt(x, z), n = L.normalAt(x, z, 30); let m = 0; for (let k = 0; k < 6; k++) m += L.heightAt(x + Math.cos(k * 1.047) * 180, z + Math.sin(k * 1.047) * 180) / 6; l.push({ x, z, y, v: (c[0] < 1 ? 1 : 0) + c[1] * .5 + Math.min(1, Math.max(-.5, (y - m) / 25)) * .8 + (1 - n[1]) * 1.5 + r() * .5 }); }
    l.sort((a, b) => b.v - a.v); const o = this.spots = []; for (const p of l) if (o.length < 44 && o.every(q => Math.hypot(q.x - p.x, q.z - p.z) > 850)) o.push(p);
    this.thermals = o.map(p => ({ ...p, r: 1, w: 0, p: .7 + .6 * r(), life: 420 + 480 * r(), t: r() * 900, rest: 100 + 200 * r() }));
  }
  update(dt) {
    super.update(dt); if (!this.on || !this.ready) return; this.tick = (this.tick || 0) - dt; if (this.tick > 0) return; this.tick = .25; const brk = 1 / (1 + (this.speed / 12) ** 2);
    for (const t of this.thermals) { t.t += .25; if (t.t > t.life + t.rest) { t.t = 0; const a = Math.random() * 6.283; const o = this.spots[this.thermals.indexOf(t)]; if (o) { t.x = o.x + Math.cos(a) * 90; t.z = o.z + Math.sin(a) * 90; } } t.w = this.heat * t.p * brk * sm(0, 70, t.t) * (1 - sm(t.life - 110, t.life, t.t)); }
  }
  // the axis of a thermal leans with the wind
  axis(t, agl) { const k = .10 * this.speed * agl; return [t.x + this.dir[0] * k, t.z + this.dir[1] * k]; }
  // strength and outer radius of a thermal at a height above where it starts
  core(t, h) { const q = Math.max(.02, h / TOP); return [t.w * 3.9 * Math.cbrt(q) * Math.max(0, 1 - 1.1 * q), Math.max(26, 112 * Math.cbrt(q) * (1 - .25 * q))]; }
  at(x, y, z, o = [0, 0, 0]) {
    if (!this.ready || !this.on) { const t = this.thermals; this.thermals = []; const w = super.at(x, y, z); this.thermals = t; return w; } const agl = Math.max(0, y - this.land.heightAt(x, z)), D = this.dir, S = this.speed, prof = agl < 60 ? .30 + .70 * Math.sqrt(Math.log(1 + agl * .55) / 3.526) : 1 + .15 * sm(60, 400, agl); let u = D[0], v = D[1], w = 0, lee = 0;
    const gx = (x + H) / CELL - .5, gz = (z + H) / CELL - .5; if (gx > 0 && gz > 0 && gx < N - 1.001 && gz < N - 1.001) {
      const i = gx | 0, j = gz | 0, f = gx - i, g = gz - j, F = this.F; let l = 0; while (l < Q - 2 && agl > LEVEL[l + 1]) l++; const e = Math.min(1, (agl - LEVEL[l]) / (LEVEL[l + 1] - LEVEL[l])), fade = agl > 1300 ? Math.max(0, 1 - (agl - 1300) / 900) : 1; let a = 0, b = 0, c = 0;
      for (let q = 0; q < 4; q++) { const k = ((j + (q >> 1)) * N + i + (q & 1)), W = ((q & 1) ? f : 1 - f) * ((q >> 1) ? g : 1 - g), p = k * Q * 3 + l * 3, W0 = W * (1 - e), W1 = W * e; a += F[p] * W0 + F[p + 3] * W1; b += F[p + 1] * W0 + F[p + 4] * W1; c += F[p + 2] * W0 + F[p + 5] * W1; lee += this.lee[k] * W; }
      u += a * fade; w += b * fade; v += c * fade; lee = lee > 1 ? sm(0, 1, (lee * 1.25 - agl) / (lee * .7)) : 0; }
    const k = S * prof, T = this.time, calm = 1 - .72 * lee; u *= k * calm; v *= k * calm; w *= k * (1 - .45 * lee); let rough = S * (.035 + .05 * Math.exp(-agl / 45)) + lee * S * .30;
    w -= .10 * this.heat; if (this.heat > .02) for (const t of this.thermals) { if (t.w < .02) continue; const h = Math.max(0, y - t.y), lx = .10 * S * h, X = x - t.x - D[0] * lx, Z = z - t.z - D[1] * lx; if (X * X + Z * Z > 52900) continue; const [W, R] = this.core(t, h), r = Math.hypot(X, Z), d = r / R; if (d > 2.1) continue; w += W * (Math.exp(-((1.3 * d) ** 4)) - .13 * Math.exp(-(((d - 1.35) / .35) ** 2))); rough += W * .16 * Math.exp(-(((d - .85) / .4) ** 2)); if (h < 170 && r > 1) { const q = W * .35 * d * Math.exp(-d * d) * (1 - h / 170) / r; u -= X * q; v -= Z * q; } }
    // eddies, carried along by the wind
    const X = x - D[0] * S * T, Z = z - D[1] * S * T; w += rough * (.9 * Math.sin(X / 23 + 1.7 * Math.sin(Z / 31 + T * .13) + y / 19) + .7 * Math.sin(Z / 13 - y / 11 + 1.3 * Math.sin(X / 17) + T * .4)); u += rough * (Math.sin(Z / 27 + y / 23 + 1.5 * Math.sin(X / 41 + T * .1)) + .5 * Math.sin(X / 11 + T * .5)); v += rough * (Math.sin(X / 29 - y / 21 + 1.5 * Math.sin(Z / 37)) + .5 * Math.sin(Z / 12 + y / 9 + T * .45)); w *= Math.min(1, .25 + agl / 12);
    o[0] = u; o[1] = w; o[2] = v; return o;
  }
}
