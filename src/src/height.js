// Terrain data: decoding, the detailed "near" bake and CPU-side sampling that matches the shaders.
import * as THREE from 'three';
import { carve, key } from './creeks.js';
export const N = 1024, NEAR = 1536, MID = 8192, FAR = 46080, BASE = 1181;
import { PONDS, POND, pondR, pondAt, FARMS, BENCHES, KITS, ROCK, CHALE, raise, terrace } from './plan.js'; import { vnoise } from './noise.js';
export { PONDS, POND, POND2, pondR, pondAt, FARMS, BENCHES, KITS, HOMES, ROCK, CHALE, slope, edge, down } from './plan.js'; export { vnoise };
async function gunzip(url) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); }
async function unpack(url, q) {
  const buf = await gunzip(url);
  const n = N * N, out = new Float32Array(n), up = new Int32Array(N);
  for (let y = 0, k = 0; y < N; y++) { let left = 0; for (let x = 0; x < N; x++, k++) { const z = buf[k] | buf[k + n] << 8, d = (z >>> 1) ^ -(z & 1); up[x] += d; left += up[x]; out[k] = left * q - BASE; } }
  return out;
}
// the trees around the walk, one by one: where, which kind, how big, turned and leaning which way
async function woods(url) {
  const b = await gunzip(url), n = b[0] | b[1] << 8 | b[2] << 16, own = b[4] | b[5] << 8, c = k => 8 + k * n, l = []; let z = 0;
  for (let i = 0; i < n; i++) { z = z + (b[c(2) + i] | b[c(3) + i] << 8) & 65535; l.push({ x: (b[c(0) + i] | b[c(1) + i] << 8) / 40 - 800, z: z / 40 - 800, sp: b[c(4) + i], s: b[c(5) + i] / 100, a: b[c(6) + i] / 256 * 6.2832, lean: b[c(7) + i] + b[c(8) + i] / 256, own: i < own }); }
  return l;
}
async function bitmap(url) { const b = await (await fetch(url)).blob(); return createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); }
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const breathe = () => new Promise(r => setTimeout(r));
export class Land {
  async load(base, onProgress) {
    const step = p => v => (onProgress(p), v);
    const [mid, far, cover, canMid, sm, sf, ff, paths, creeks, trees] = await Promise.all([
      unpack(base + 'mid.bin', .2).then(step(.2)), unpack(base + 'far.bin', 1).then(step(.2)), bitmap(base + 'cover.webp').then(step(.05)), bitmap(base + 'canopy_mid.webp').then(step(.05)),
      bitmap(base + 'sat_mid.webp').then(step(.1)), bitmap(base + 'sat_far.webp').then(step(.1)), bitmap(base + 'forest_far.webp').then(step(.05)), fetch(base + 'paths.json').then(r => r.json()), fetch(base + 'creeks.json').then(r => r.json()), woods(base + 'trees.bin')]);
    Object.assign(this, { mid, far, paths, woods: trees });
    this.coverPx = this.pixels(cover); this.canMidPx = this.pixels(canMid); this.satPx = this.pixels(sm, 1024);
    for (let i = 0; i < N * N * 4; i += 4) if (this.coverPx[i] < 13) this.coverPx[i] = 0; /* no tree is that small: traces of image compression */ this.trail = this.steps(paths);
    await breathe(); await this.bakeNear(); this.creeks = carve(this, creeks); await breathe();
    const ht = d => { const t = new THREE.DataTexture(d, N, N, THREE.RedFormat, THREE.FloatType); t.needsUpdate = true; return t; };
    const it = (b, mip = true) => { const t = new THREE.Texture(b); t.flipY = false; t.generateMipmaps = mip; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.anisotropy = 8; t.needsUpdate = true; return t; };
    this.tex = { tNear: ht(this.near), tMid: ht(mid), tFar: ht(far), tCover: it(new ImageData(this.coverPx, N, N)), tSatMid: this.packed(sm, canMid), tSatFar: this.packed(sf, ff) }; await breathe();
    this.tex.tPath = this.pathMask(); this.tex.tNorN = this.normals(this.near, 3); await breathe(); this.tex.tNorM = this.normals(mid, 16); await breathe(); this.tex.tNorF = this.normals(far, 90);
  }
  steps(paths) { const S = new Set(); for (const k in paths) { const w = k === 'road' || k === 'track' ? 3 : k === 'drive' ? 2 : 1; paths[k].forEach(([x, z], i, l) => { const n = l[i + 1]; if (!n) return; const c = Math.ceil(Math.hypot(n[0] - x, n[1] - z)); for (let q = 0; q < c; q++) for (let a = -w; a <= w; a++) for (let b = -w; b <= w; b++) S.add((Math.floor(x + (n[0] - x) * q / c) + a) * 8192 + Math.floor(z + (n[1] - z) * q / c) + b); }); } return S; } // the 1 m cells every path covers
  pathMask() { // 0.4 m/px trails over the walkable square: two wheel ruts for the road, a cattle track for the footpaths
    const n = 2560, s = n / 1024, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, n, n); x.setTransform(s, 0, 0, s, n / 2, n / 2); x.lineCap = x.lineJoin = 'round';
    const off = (l, d) => l.map(([a, b], i) => { const p = l[Math.max(0, i - 1)], q = l[Math.min(l.length - 1, i + 1)], h = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [a - (q[1] - p[1]) / h * d, b + (q[0] - p[0]) / h * d]; });
    const line = (l, w, a) => { x.strokeStyle = `rgba(255,0,0,${a})`; x.lineWidth = w; x.beginPath(); l.forEach(([u, v], i) => { const k = l[i + 1]; if (!i) x.moveTo(u, v); else if (k) x.quadraticCurveTo(u, v, (u + k[0]) / 2, (v + k[1]) / 2); else x.lineTo(u, v); }); x.stroke(); };
    const blot = (X, Z, r, a) => { const g = x.createRadialGradient(X, Z, r * .35, X, Z, r); g.addColorStop(0, `rgba(255,0,0,${a})`); g.addColorStop(1, 'rgba(255,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(X, Z, r, 0, 7); x.fill(); };
    for (const POND of PONDS) { const shore = k => { x.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * 6.2832; let lo = .2, hi = 3; for (let q = 0; q < 12; q++) { const m = (lo + hi) / 2; pondR(POND.x + Math.cos(a) * m * 9, POND.z + Math.sin(a) * m * 9) < k ? lo = m : hi = m; } x.lineTo(POND.x + Math.cos(a) * lo * 9, POND.z + Math.sin(a) * lo * 9); } x.fill(); }; // trampled mud
    for (const [k, a] of [[1.32, .16], [1.24, .22], [1.16, .35], [1.09, .6], [1.03, 1]]) { x.fillStyle = `rgba(255,0,0,${a})`; shore(k); } for (const [a, b, r] of [[8.3, 3.6, 3.4], [5.4, 7.9, 3], [7.3, -2.3, 2.6]]) blot(POND.x + a, POND.z + b, r, .7); }
    blot(290.5, -68.2, 8, .5); blot(282.9, -81.4, 8, .6); blot(7.6, 250.6, 6, .55); blot(5.1, 256.8, 4, .3); blot(-348.57, 230.65, 3, .5);
    for (const l of this.creeks) for (const [d, a] of [[1.5, .2], [.8, .4], [.3, .8]]) for (let i = 0; i + 1 < l.length; i++) { const p = l[i], q = l[i + 1]; if (Math.max(Math.abs(p.x), Math.abs(p.z)) > 520) continue; x.lineCap = 'butt'; x.strokeStyle = `rgba(255,0,0,${a})`; x.lineWidth = 2 * p.w + d; x.beginPath(); x.moveTo(p.x, p.z); x.lineTo(q.x, q.z); x.stroke(); if (d < 2) { x.globalCompositeOperation = 'lighter'; x.strokeStyle = `rgba(0,255,0,${d})`; x.lineWidth = 2 * p.w + d * 1.4; x.stroke(); x.globalCompositeOperation = 'source-over'; } } x.lineCap = 'round'; // green = wet
    for (const [a, b] of BENCHES) blot(a, b, 1.8, .55); for (const k of KITS) blot(k.x, k.z, 1.7, .6); // worn grass around the seats
    const { road, track, drive, foot, foot2, foot3, foot5, yard } = this.paths; for (const l of [road, track]) { line(l, 4.6, .16); line(l, 3.4, .24); for (const d of [-.82, .82]) { line(off(l, d), 1.15, .4); line(off(l, d), .6, .7); } } line(drive, 3.6, .14); for (const d of [-.74, .74]) { line(off(drive, d), .95, .35); line(off(drive, d), .5, .55); } for (const l of [foot, foot2, foot3, foot5, yard]) { line(l, 1.1, .20); line(l, .62, .32); line(l, .34, .5); }
    const t = new THREE.CanvasTexture(c); t.flipY = false; t.anisotropy = 8; return t;
  }
  packed(rgb, mask) { // colour + forest mask in one texture: WebGL only promises 16 units
    const n = 2048, a = this.pixels(rgb, n), m = this.pixels(mask, n), d = new Uint8Array(a.buffer); for (let i = 0; i < n * n; i++) d[i * 4 + 3] = m[i * 4];
    const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
  }
  pixels(b, size) { const c = document.createElement('canvas'); c.width = c.height = size || b.width; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0, c.width, c.height); return x.getImageData(0, 0, c.width, c.height).data; }
  normals(h, px) {
    const o = new Uint16Array(N * N * 4), F = THREE.DataUtils.toHalfFloat, one = F(1);
    for (let y = 0, k = 0; y < N; y++) for (let x = 0; x < N; x++, k++) {
      const l = h[x ? k - 1 : k], r = h[x < N - 1 ? k + 1 : k], u = h[y ? k - N : k], d = h[y < N - 1 ? k + N : k];
      const nx = (l - r) / (2 * px), nz = (u - d) / (2 * px), s = 1 / Math.sqrt(nx * nx + nz * nz + 1);
      o[k * 4] = F(nx * s); o[k * 4 + 1] = F(s); o[k * 4 + 2] = F(nz * s); o[k * 4 + 3] = one;
    }
    const t = new THREE.DataTexture(o, N, N, THREE.RGBAFormat, THREE.HalfFloatType); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
  }
  async bakeNear() {
    const o = this.near = new Float32Array(N * N), c = this.coverPx, m = this.mid;
    const W = f => { const f2 = f * f, f3 = f2 * f; return [(1 - 3 * f + 3 * f2 - f3) / 6, (4 - 6 * f2 + 3 * f3) / 6, (1 + 3 * f + 3 * f2 - 3 * f3) / 6, f3 / 6]; };
    const ax = []; for (let i = 0; i < N; i++) { const g = ((i + .5) * 3 - NEAR + MID) / 16 - .5, k = Math.floor(g); ax.push([k, W(g - k)]); }
    for (let y = 0, k = 0; y < N; y++) {
      const [j, wy] = ax[y], z = (y + .5) * 3 - NEAR;
      for (let x = 0; x < N; x++, k++) {
        const [i, wx] = ax[x], X = (x + .5) * 3 - NEAR; let h = 0;
        for (let b = 0; b < 4; b++) { const q = (j - 1 + b) * N + i - 1; h += wy[b] * (wx[0] * m[q] + wx[1] * m[q + 1] + wx[2] * m[q + 2] + wx[3] * m[q + 3]); }
        // the baked heights are coarse; add the rumple of cattle-trodden hillside below that
        const e = 1 - smooth(1150, 1300, Math.max(Math.abs(X), Math.abs(z))), road = c[k * 4 + 2] / 255;
        h += e * (1 - road) * (vnoise(X / 47 + 9, z / 47) * 1.1 + vnoise(X / 19, z / 19 + 5) * .42 + vnoise(X / 8, z / 8) * .12);
        o[k] = raise(X, z, h);
      }
      if (y % 128 === 127) await breathe();
    }
    // bench the road into the slope: flatten across it
    const s = o.slice(); for (let y = 6; y < N - 6; y++) for (let x = 6; x < N - 6; x++) { const k = y * N + x, r = c[k * 4 + 2] / 255; if (r < .02) continue; let a = 0, w = 0; for (let v = -4; v <= 4; v++) for (let u = -4; u <= 4; u++) { const q = k + v * N + u, g = .02 + (c[q * 4 + 2] / 255) ** 4; a += s[q] * g; w += g; } o[k] = s[k] * (1 - r) + (a / w - .12) * r; }
    for (let j = 0; j < N; j++) { const z = (j + .5) * 3 - NEAR; if (Math.abs(z - CHALE.z) < 20) for (let i = 0; i < N; i++) { const x = (i + .5) * 3 - NEAR; if (Math.abs(x - CHALE.x) < 20) o[j * N + i] = terrace(x, z, o[j * N + i]); } }
    // dig the açudes: a bowl, a flat lip, and an earth dam wherever the hillside falls below the lip
    for (const POND of PONDS) for (let j = 0; j < N; j++) { const z = (j + .5) * 3 - NEAR; if (Math.abs(z - POND.z) > 30) continue; for (let i = 0; i < N; i++) { const x = (i + .5) * 3 - NEAR; if (Math.abs(x - POND.x) > 30) continue; const q = pondR(x, z), k = j * N + i, lip = q < 1 ? POND.y - 1.5 * (1 - q * q) : POND.y + .5 * smooth(1, 1.35, q); o[k] += (lip - o[k]) * (1 - smooth(1.35, 2.3, q)); } }
  }
  bil(d, x, z, H) { const g = Math.min(1022.999, Math.max(0, (x + H) / (2 * H) * N - .5)), h = Math.min(1022.999, Math.max(0, (z + H) / (2 * H) * N - .5)), i = g | 0, j = h | 0, f = g - i, e = h - j, k = j * N + i; return (d[k] * (1 - f) + d[k + 1] * f) * (1 - e) + (d[k + N] * (1 - f) + d[k + N + 1] * f) * e; }
  nearH(x, z) {
    const g = Math.min(1022.999, Math.max(1, (x + NEAR) / 3)), h = Math.min(1022.999, Math.max(1, (z + NEAR) / 3)), i = g | 0, j = h | 0, f = g - i - .5, e = h - j - .5, d = this.near, k = j * N + i;
    const a = .5 * (.5 - f) ** 2, b = .75 - f * f, c = .5 * (.5 + f) ** 2, r = q => d[q - 1] * a + d[q] * b + d[q + 1] * c;
    return r(k - N) * .5 * (.5 - e) ** 2 + r(k) * (.75 - e * e) + r(k + N) * .5 * (.5 + e) ** 2;
  }
  heightAt(x, z) {
    const e = Math.max(Math.abs(x), Math.abs(z));
    if (e < 1300) return this.nearH(x, z);
    const m = e < 8100 ? this.bil(this.mid, x, z, MID) : 0; if (e < 1500) { const w = 1 - smooth(1300, 1500, e); return m * (1 - w) + this.nearH(x, z) * w; }
    if (e < 7200) return m; const f = this.bil(this.far, x, z, FAR); if (e >= 8100) return f; const w = 1 - smooth(7200, 8100, e); return f * (1 - w) + m * w;
  }
  normalAt(x, z, s = 1.5) { const a = this.heightAt(x - s, z) - this.heightAt(x + s, z), b = this.heightAt(x, z - s) - this.heightAt(x, z + s), l = Math.hypot(a, b, 2 * s); return [a / l, 2 * s / l, b / l]; }
  onPath(x, z) { return this.trail.has(Math.floor(x) * 8192 + Math.floor(z)); }
  wetAt(x, z) { return this.wet.get(key(x, z)); }
  deckAt(x, z) { for (const d of this.decks) { const u = x - d.x, v = z - d.z, s = u * d.ux + v * d.uz; if (Math.abs(s) < d.half && Math.abs(u * d.uz - v * d.ux) < d.w + .15) return d.a + (d.b - d.a) * (s / d.half * .5 + .5); } } // height of a footbridge, if there is one here
  taken(x, z) { return this.wetAt(x, z) || BENCHES.some(b => Math.abs(b[0] - x) < 3 && Math.abs(b[1] - z) < 3) || PONDS.some(P => Math.abs(x - P.x) < 22 && Math.abs(z - P.z) < 20) && pondR(x, z) < 1.7 || Math.hypot(x - ROCK.x, z - ROCK.z) < 5 || FARMS.some(f => Math.abs(f[0] - x) < 15 && Math.abs(f[1] - z) < 15); } // no tree, cow or bird's nest here
  coverAt(x, z) { // canopy height (m), soil 0..1
    const i = Math.floor((x + NEAR) / 3), j = Math.floor((z + NEAR) / 3);
    if (i < 0 || j < 0 || i >= N || j >= N) { const a = Math.floor((x + MID) / 16), b = Math.floor((z + MID) / 16); return a < 0 || b < 0 || a >= N || b >= N ? [0, 0] : [this.canMidPx[(b * N + a) * 4] / 8, 0]; }
    const k = (j * N + i) * 4; return [this.coverPx[k] / 8, this.coverPx[k + 1] / 255];
  }
  satAt(x, z) { const a = Math.floor((x + MID) / 16), b = Math.floor((z + MID) / 16), k = (b * N + a) * 4, p = this.satPx; return [p[k] / 255, p[k + 1] / 255, p[k + 2] / 255]; }
}
