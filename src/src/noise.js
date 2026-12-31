import * as THREE from 'three';
import { rng } from './leaves.js';
// tileable 512 px noise: R, G = independent fbm, B = soft cells, A = white
export function noiseTexture() {
  const N = 512, d = new Uint8Array(N * N * 4), r = rng(3), G = new Float32Array(65536); for (let i = 0; i < 65536; i++) G[i] = r() * 2 - 1;
  const fbm = (seed, p0, oct) => { const o = new Float32Array(N * N); let A = 1; for (let k = 0; k < oct; k++) { const p = p0 << k, s = p / N; for (let y = 0; y < N; y++) { const fy = y * s, j = fy | 0, v = fy - j, b = v * v * v * (v * (v * 6 - 15) + 10), j0 = (j * 157 + seed * 911 + k * 37) , j1 = (((j + 1) % p) * 157 + seed * 911 + k * 37); for (let x = 0; x < N; x++) { const fx = x * s, i = fx | 0, u = fx - i, a = u * u * u * (u * (u * 6 - 15) + 10), i1 = (i + 1) % p, g = (q, w, du, dv) => { const h = (q * 3461 + w * 7919) & 65535; return G[h] * du + G[(h + 32749) & 65535] * dv; }; const t = g(i, j0, u, v) * (1 - a) + g(i1, j0, u - 1, v) * a, z = g(i, j1, u, v - 1) * (1 - a) + g(i1, j1, u - 1, v - 1) * a; o[y * N + x] += (t * (1 - b) + z * b) * A; } } A *= .52; } return o; };
  const cells = p => { const o = new Float32Array(N * N), P = Array.from({ length: p * p }, () => [r(), r()]); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const X = x * p / N, Y = y * p / N, i = X | 0, j = Y | 0; let m = 9; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = P[((j + b + p) % p) * p + (i + a + p) % p], dx = i + a + q[0] - X, dy = j + b + q[1] - Y; m = Math.min(m, dx * dx + dy * dy); } o[y * N + x] = 1 - Math.sqrt(m); } return o; };
  const norm = o => { let m = 0, s = 0; for (const v of o) m += v; m /= o.length; for (const v of o) s += (v - m) ** 2; s = Math.sqrt(s / o.length); return o.map(v => Math.min(1, Math.max(0, .5 + (v - m) / s * .17))); };
  const c1 = cells(13), c2 = cells(29), a = norm(fbm(1, 5, 6)), b = norm(fbm(2, 6, 6)), c = norm(c1.map((v, i) => v + c2[i] * .5)); for (let i = 0; i < N * N; i++) { d[i * 4] = a[i] * 255; d[i * 4 + 1] = b[i] * 255; d[i * 4 + 2] = c[i] * 255; d[i * 4 + 3] = r() * 255; }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const P = new Uint8Array(512); { let s = 7; const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
export function vnoise(x, y) { // -1..1 smooth value noise
  const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), a = i & 255, b = j & 255;
  const h = (p, q) => P[P[p & 255] + (q & 255)];
  return ((h(a, b) * (1 - u) + h(a + 1, b) * u) * (1 - v) + (h(a, b + 1) * (1 - u) + h(a + 1, b + 1) * u) * v) / 127.5 - 1;
}
