// Foliage atlas, painted at load time. 4 x 3 tiles.
import * as THREE from 'three';
export const T = 512;
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function leafAtlas() {
  const c = document.createElement('canvas'); c.width = T * 4; c.height = T * 3; const x = c.getContext('2d', { willReadFrequently: true }), r = rng(5), R = (a, b) => a + (b - a) * r();
  const col = (h, s, l) => `hsl(${h},${s}%,${l}%)`;
  const tile = (i, f) => { x.save(); x.beginPath(); x.rect((i % 4) * T, (i >> 2) * T, T, T); x.clip(); x.translate((i % 4) * T + T / 2, (i >> 2) * T + T / 2); f(); x.restore(); };
  x.lineCap = 'round';
  // araucaria: rope-like branchlets clad in stiff, overlapping scales
  const rope = (px, py, an, bend, L, w0, l) => { const n = Math.max(8, L / 7 | 0), st = L / n; for (let i = 0; i < n; i++) { const t = i / n, w = w0 * (1 - .45 * t * t), h = R(68, 92), lt = l * (.62 + .75 * t) + R(-1.6, 1.6); an += bend / n; const qx = px + Math.cos(an) * st, qy = py + Math.sin(an) * st; x.strokeStyle = col(h, 23, lt * .72); x.lineWidth = w * .8; x.beginPath(); x.moveTo(px, py); x.lineTo(qx, qy); x.stroke(); x.lineWidth = Math.max(1.6, w * .26); for (const s of [-1, 1]) { x.strokeStyle = col(h, 24, lt * (s > 0 ? 1.15 : .92)); x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(an + s * .62) * w * 1.25, py + Math.sin(an + s * .62) * w * 1.25); x.stroke(); } px = qx; py = qy; } };
  // 0 a brush seen from above
  tile(0, () => { for (let k = 0; k < 92; k++) { const t = k / 92, a = k * 2.39996 + R(-.2, .2), q = R(0, 30); rope(Math.cos(a) * q, Math.sin(a) * q, a, R(-.35, .35), R(185, 226) * (1 - .62 * t), 13, 9 + 13 * t); } });
  // 7 a brush seen from the side: ropes leave the branch tip and all turn up to the light
  tile(7, () => { for (let k = 0; k < 84; k++) { const t = k / 84, u = R(-1, 1), th = u * (1.62 - .35 * t), L = (330 + 85 * Math.cos(th)) * R(.74, 1) * (1 - .28 * t) * (1 - .22 * Math.abs(u)); rope(R(-16, 16), 236 - R(0, 40), -1.5708 + th, -th * R(.42, .8), L, 13, 8 + 12 * t); } });
  // 8 four single ropes, for close-up brushes
  tile(8, () => { for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) rope(-192 + k * 128 + (j - 1) * 7, 254, -1.5708 + (j - 1) * .03, 0, 486 - Math.abs(j - 1) * 26, 34, [12, 12, 17][j]); });
  // 1 pine: long soft needles
  tile(1, () => { for (let k = 0; k < 700; k++) { const g = k % 9, ga = g * .698 + .3, gx = Math.cos(ga) * (g ? 78 : 0), gy = Math.sin(ga) * (g ? 78 : 0), a = R(0, 6.283), L = R(70, 150); x.strokeStyle = col(R(80, 104), R(20, 34), 7 + 17 * (k / 700) + R(0, 5)); x.lineWidth = R(2, 3.4); x.beginPath(); x.moveTo(gx, gy); x.quadraticCurveTo(gx + Math.cos(a) * L * .6, gy + Math.sin(a) * L * .6, gx + Math.cos(a + .18) * L, gy + Math.sin(a + .18) * L); x.stroke(); } });
  const leaf = (px, py, a, L, w, c1, c2) => { x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = c1; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * .45, -w, L, 0); x.quadraticCurveTo(L * .45, w, 0, 0); x.fill(); x.fillStyle = c2; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * .45, -w, L, 0); x.closePath(); x.fill(); x.restore(); };
  // a spray of foliage: twigs first, then leaves from the shaded back of the clump to the lit front
  const spray = (n, tw, L, w, hue, sat, l0, l1, rad = 218, o2) => {
    const ph = [R(0, 6), R(0, 6), R(0, 6)], lobe = a => .80 + .13 * Math.sin(3 * a + ph[0]) + .10 * Math.sin(5 * a + ph[1]) + .06 * Math.sin(9 * a + ph[2]);
    for (let k = 0; k < tw; k++) { const a = R(0, 6.283), q = R(10, 90), sx = Math.cos(a) * q, sy = Math.sin(a) * q, b = a + R(-.7, .7), e = rad * lobe(b) * R(.6, .98), ex = Math.cos(b) * e, ey = Math.sin(b) * e; x.strokeStyle = col(28, 18, R(10, 20)); x.lineWidth = R(1.5, 4); x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo((sx + ex) / 2 + R(-26, 26), (sy + ey) / 2 + R(-26, 26), ex, ey); x.stroke(); }
    for (let k = 0; k < n; k++) { const a = R(0, 6.283), q = rad * lobe(a) * Math.pow(r(), .58) - L * .55, px = Math.cos(a) * q, py = Math.sin(a) * q, t = k / n, f = o2 && r() < o2[0]; const lt = f ? R(o2[3], o2[4]) : l0 + (l1 - l0) * t * R(.65, 1.15), h = f ? R(o2[1], o2[2]) : R(hue[0], hue[1]), st = f ? o2[5] : sat; leaf(px, py, a + R(-1.5, 1.5), L * R(.7, 1.2), w * R(.7, 1.2), col(h, st, lt), col(h, st, lt + 3.5)); } };
  tile(2, () => spray(760, 26, 40, 12, [70, 98], 32, 5, 23));        // broad glossy leaves (canelas)
  tile(3, () => spray(1700, 34, 22, 6.5, [60, 88], 30, 6, 26));      // fine leaves (bracatinga, guamirins)
  tile(4, () => spray(900, 26, 24, 10, [72, 92], 26, 8, 23, 218, [.46, 268, 288, 38, 62, 30])); // violet bloom
  tile(5, () => spray(300, 44, 27, 9, [46, 72], 40, 15, 38));        // sparse, turning yellow
  // 6 tree-fern frond, stem along +x
  tile(6, () => { x.strokeStyle = col(60, 25, 18); x.lineWidth = 7; x.beginPath(); x.moveTo(-T / 2, 0); x.lineTo(T / 2 - 6, 0); x.stroke(); const M = 30; for (let i = 0; i < M; i++) { const t = i / M, L = 232 * Math.sin(Math.PI * Math.min(1, t * .90 + .13)) ** .75, px = -T / 2 + 26 + t * (T - 42); for (const s of [-1, 1]) { const l = R(12, 21); x.strokeStyle = col(75, 30, l); x.lineWidth = 2.5; x.beginPath(); x.moveTo(px, 0); x.lineTo(px + L * .30, s * L); x.stroke(); const m = Math.max(4, L / 9 | 0); for (let q = 1; q < m; q++) { const u = q / m, z = 11.5 * (1 - u * .65); for (const e of [-1, 1]) leaf(px + u * L * .30, s * u * L, e > 0 ? s * .35 : 3.1416 - s * .15, z, 3.4, col(R(74, 94), 38, l + R(-2, 5)), col(82, 36, l + 5)); } } } });
  const im = x.getImageData(0, 0, c.width, c.height), d = im.data, W = c.width;
  for (let i = 0; i < 9; i++) { const ox = (i % 4) * T, oy = (i >> 2) * T; let s = [0, 0, 0], n = 0; for (let v = 0; v < T; v += 2) for (let u = 0; u < T; u += 2) { const k = ((oy + v) * W + ox + u) * 4; if (d[k + 3] > 200) { s[0] += d[k]; s[1] += d[k + 1]; s[2] += d[k + 2]; n++; } } s = s.map(v => v / n); for (let v = 0; v < T; v++) for (let u = 0; u < T; u++) { const k = ((oy + v) * W + ox + u) * 4, a = d[k + 3] / 255; for (let q = 0; q < 3; q++) d[k + q] = d[k + q] * a + s[q] * (1 - a); if (i !== 6 && (u < 3 || v < 3 || u > T - 4 || (v > T - 4 && i < 7))) d[k + 3] = 0; } }
  const t = new THREE.DataTexture(new Uint8Array(d.buffer), W, c.height, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
